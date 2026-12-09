import { ApiError, GoogleGenAI, ThinkingLevel } from "@google/genai";
import { CATEGORIES, LOCATIONS } from "./pantry";
import { itemsFromText, SYSTEM_PROMPT, VisionError, type DetectedItem, type PhotoInput } from "./fridge-vision";

// Same shape as the Claude schema, without nullable types: missing fields become null in parseDetection.
export const GEMINI_SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "Nome specifico in italiano, es. 'Guanciale', 'Mozzarella', 'Zucchine'; mai una categoria generica come 'Carne'" },
          category: { type: "string", enum: [...CATEGORIES] },
          location: { type: "string", enum: [...LOCATIONS] },
          quantity: { type: "string", description: "Es. '2', '500 g', '1 bottiglia'; ometti se non si capisce" },
          days_left: {
            type: "integer",
            minimum: 0,
            description: "Giorni prima che vada consumato, solo se la foto lo suggerisce (data leggibile, verdura appassita); altrimenti ometti",
          },
        },
        required: ["name", "category", "location"],
      },
    },
  },
  required: ["items"],
} as const;

// Tried in order. flash-lite answers in seconds; gemini-3.8-flash took over 60 s on a real
// fridge photo, so it is only the fallback when the first one times out (504), is overloaded
// (5xx), is missing (404) or is not in the free tier.
export const GEMINI_MODELS = [
  { model: "gemini-3.5-flash-lite", thinking: false },
  { model: "gemini-3.8-flash", thinking: true },
] as const;

const FALLBACK_STATUSES = new Set([404, 500, 502, 503, 504]);

export function shouldFallBack(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;
  return FALLBACK_STATUSES.has(error.status) || (error.status === 429 && /limit: ?0\b/.test(error.message));
}

export async function recognizeWithGemini(apiKey: string, photo: PhotoInput, signal?: AbortSignal): Promise<DetectedItem[]> {
  const ai = new GoogleGenAI({ apiKey });
  let lastError: unknown;
  for (const [index, choice] of GEMINI_MODELS.entries()) {
    try {
      return await askGemini(ai, choice, photo, signal);
    } catch (error) {
      lastError = error;
      if (signal?.aborted || index === GEMINI_MODELS.length - 1 || !shouldFallBack(error)) break;
    }
  }
  throw toVisionError(lastError, signal);
}

async function askGemini(
  ai: GoogleGenAI,
  choice: (typeof GEMINI_MODELS)[number],
  photo: PhotoInput,
  signal?: AbortSignal,
): Promise<DetectedItem[]> {
  const response = await ai.models.generateContent({
    model: choice.model,
    contents: [
      {
        role: "user",
        parts: [
          { inlineData: { mimeType: photo.mediaType, data: photo.base64 } },
          { text: "Elenca tutti gli alimenti che vedi in questa foto." },
        ],
      },
    ],
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseJsonSchema: GEMINI_SCHEMA,
      // Listing foods needs almost no reasoning; minimal thinking keeps the wait short.
      ...(choice.thinking ? { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } } : {}),
      // The timeout is also sent to Google as the server deadline (504 when exceeded).
      // No SDK retries: the SDK default is 5 attempts with up to 60 s backoff.
      httpOptions: { timeout: 40_000, retryOptions: { attempts: 1 } },
      abortSignal: signal,
    },
  });

  const finish = response.candidates?.[0]?.finishReason;
  if (response.promptFeedback?.blockReason || finish === "SAFETY" || finish === "PROHIBITED_CONTENT") {
    throw new VisionError("rifiuto", "L'AI non ha potuto analizzare questa foto. Prova con un'altra.");
  }
  if (finish === "MAX_TOKENS") {
    throw new VisionError("altro", "La risposta è stata troncata. Prova a fotografare un ripiano alla volta.");
  }
  return itemsFromText(response.text ?? "");
}

function toVisionError(error: unknown, signal?: AbortSignal): unknown {
  if (signal?.aborted) return new VisionError("tempo", "Analisi interrotta.");
  if (error instanceof VisionError) return error;
  if (error instanceof ApiError) {
    const detail = googleMessage(error.message);
    if (error.status === 429) {
      return new VisionError(
        "limite",
        /limit: ?0\b/.test(error.message)
          ? `I modelli Gemini non sono inclusi nella versione gratuita del tuo account. (${detail})`
          : `Hai finito le foto gratuite per ora. Riprova più tardi o domani. (${detail})`,
      );
    }
    if (error.status === 400 || error.status === 401 || error.status === 403) {
      return new VisionError("chiave", `Google non accetta la chiave o la richiesta. (${detail})`);
    }
    if (error.status === 504) {
      return new VisionError("tempo", "Google è troppo lento in questo momento. Riprova tra poco, magari con un ripiano alla volta.");
    }
    return new VisionError("altro", `Il servizio ha risposto con un errore ${error.status}. (${detail})`);
  }
  if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) {
    return new VisionError("tempo", "L'AI ci sta mettendo troppo. Riprova, magari con una foto di un ripiano alla volta.");
  }
  if (error instanceof TypeError) {
    return new VisionError("rete", "Non riesco a contattare il servizio. Controlla la connessione.");
  }
  return error;
}

/** Google's error text is a JSON blob; keep its human message, short. */
export function googleMessage(raw: string): string {
  const match = raw.match(/"message":\s*"((?:[^"\\]|\\.)*)"/);
  const text = (match ? match[1] : raw).replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
  return text.length > 160 ? `${text.slice(0, 157)}…` : text;
}
