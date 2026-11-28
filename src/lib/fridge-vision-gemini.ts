import { ApiError, GoogleGenAI, ThinkingLevel } from "@google/genai";
import { CATEGORIES, LOCATIONS } from "./pantry";
import { itemsFromText, SYSTEM_PROMPT, VisionError, type DetectedItem, type PhotoInput } from "./fridge-vision";

export const GEMINI_MODEL = "gemini-3.8-flash";

// Same shape as the Claude schema, without nullable types: missing fields become null in parseDetection.
export const GEMINI_SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "Nome breve in italiano, es. 'Mozzarella', 'Zucchine'" },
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

export async function recognizeWithGemini(apiKey: string, photo: PhotoInput, signal?: AbortSignal): Promise<DetectedItem[]> {
  const ai = new GoogleGenAI({ apiKey });
  let response;
  try {
    response = await ai.models.generateContent({
      model: GEMINI_MODEL,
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
        // Listing foods needs little reasoning; low thinking keeps the wait short.
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        // The SDK's default is 5 attempts with up to 60 s backoff, which on a free-tier 429
        // leaves the phone waiting for minutes. One retry, then tell the person.
        httpOptions: { timeout: 60_000, retryOptions: { attempts: 2 } },
        abortSignal: signal,
      },
    });
  } catch (error) {
    if (signal?.aborted) throw new VisionError("tempo", "Analisi interrotta.");
    if (error instanceof ApiError) {
      const detail = googleMessage(error.message);
      if (error.status === 429) {
        throw new VisionError(
          "limite",
          /limit: ?0\b/.test(error.message)
            ? `Questo modello non è incluso nella versione gratuita del tuo account. (${detail})`
            : `Hai finito le foto gratuite per ora. Riprova più tardi o domani. (${detail})`,
        );
      }
      if (error.status === 400 || error.status === 401 || error.status === 403) {
        throw new VisionError("chiave", `Google non accetta la chiave o la richiesta. (${detail})`);
      }
      throw new VisionError("altro", `Il servizio ha risposto con un errore ${error.status}. (${detail})`);
    }
    if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) {
      throw new VisionError("tempo", "L'AI ci sta mettendo troppo. Riprova, magari con una foto di un ripiano alla volta.");
    }
    if (error instanceof TypeError) {
      throw new VisionError("rete", "Non riesco a contattare il servizio. Controlla la connessione.");
    }
    throw error;
  }

  const finish = response.candidates?.[0]?.finishReason;
  if (response.promptFeedback?.blockReason || finish === "SAFETY" || finish === "PROHIBITED_CONTENT") {
    throw new VisionError("rifiuto", "L'AI non ha potuto analizzare questa foto. Prova con un'altra.");
  }
  if (finish === "MAX_TOKENS") {
    throw new VisionError("altro", "La risposta è stata troncata. Prova a fotografare un ripiano alla volta.");
  }
  return itemsFromText(response.text ?? "");
}

/** Google's error text is a JSON blob; keep its human message, short. */
export function googleMessage(raw: string): string {
  const match = raw.match(/"message":\s*"((?:[^"\\]|\\.)*)"/);
  const text = (match ? match[1] : raw).replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
  return text.length > 160 ? `${text.slice(0, 157)}…` : text;
}
