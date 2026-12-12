import Anthropic from "@anthropic-ai/sdk";
import type { AiSettings } from "./ai-key";

export interface AiIdea {
  title: string;
  intro: string;
  minutes: number | null;
  ingredients: string[];
  steps: string[];
}

export const IDEAS_SCHEMA = {
  type: "object",
  properties: {
    ideas: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string", description: "Nome del piatto in italiano" },
          intro: { type: "string", description: "Una frase che descrive il piatto" },
          minutes: { type: "integer", description: "Tempo totale in minuti" },
          ingredients: { type: "array", items: { type: "string" }, description: "Ingredienti con dosi per 2 persone, es. '200 g di spaghetti'" },
          steps: { type: "array", items: { type: "string" }, description: "Passaggi brevi e chiari" },
        },
        required: ["title", "intro", "minutes", "ingredients", "steps"],
        additionalProperties: false,
      },
    },
  },
  required: ["ideas"],
  additionalProperties: false,
} as const;

export const IDEAS_SYSTEM = `Sei il cuoco di Menga Cook, un'app di cucina italiana per chi cucina a casa.
La persona ti dà un ingrediente e vuole idee per usarlo. Proponi 3 ricette diverse tra loro (per esempio un primo, un secondo, un contorno o un piatto veloce).
- L'ingrediente scelto deve essere protagonista.
- Preferisci gli altri ingredienti che la persona ha già in casa, se te li elenca; il resto deve essere facile da trovare.
- Dosi per 2 persone, passaggi brevi (al massimo 7), linguaggio semplice.
- Scrivi in italiano. Ricette vere e collaudate, niente abbinamenti strani.`;

export function ideasPrompt(ingredient: string, pantry: string[], haveIt = true): string {
  const buy = haveIt ? "" : " (non ce l'ho ancora: lo compro apposta)";
  const have = pantry.length ? `\nIn casa ho ${haveIt ? "anche" : "già"}: ${pantry.slice(0, 40).join(", ")}.` : "";
  return `Ingrediente: ${ingredient.trim().slice(0, 80)}${buy}.${have}\nProponimi 3 ricette.`;
}

export class IdeasError extends Error {}

/** Keeps only well-formed ideas; the output is schema-constrained, this guards the edges. */
export function parseIdeas(text: string): AiIdea[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new IdeasError("Risposta non leggibile. Riprova.");
  }
  const raw = (data as { ideas?: unknown })?.ideas;
  if (!Array.isArray(raw)) return [];
  const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "").map((x) => x.trim()) : []);
  const ideas: AiIdea[] = [];
  for (const entry of raw.slice(0, 5)) {
    if (!entry || typeof entry !== "object") continue;
    const e = entry as Record<string, unknown>;
    const title = typeof e.title === "string" ? e.title.trim() : "";
    if (!title) continue;
    ideas.push({
      title: title.slice(0, 100),
      intro: typeof e.intro === "string" ? e.intro.trim().slice(0, 300) : "",
      minutes: typeof e.minutes === "number" && e.minutes > 0 && e.minutes < 24 * 60 ? Math.round(e.minutes) : null,
      ingredients: strings(e.ingredients).slice(0, 25),
      steps: strings(e.steps).slice(0, 12),
    });
  }
  return ideas;
}

export async function askRecipeIdeas(
  settings: AiSettings,
  ingredient: string,
  pantry: string[],
  haveIt: boolean,
  signal?: AbortSignal,
): Promise<AiIdea[]> {
  const prompt = ideasPrompt(ingredient, pantry, haveIt);
  const text = settings.provider === "claude" ? await askClaude(settings.key, prompt, signal) : await askGemini(settings.key, prompt, signal);
  const ideas = parseIdeas(text);
  if (ideas.length === 0) throw new IdeasError("L'AI non ha proposto ricette. Prova con un altro ingrediente.");
  return ideas;
}

async function askClaude(apiKey: string, prompt: string, signal?: AbortSignal): Promise<string> {
  // Browser use is intentional: the key belongs to the person using the app and stays on their device.
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 1 });
  let response;
  try {
    response = await client.messages.create(
      {
        model: "claude-opus-5-5",
        max_tokens: 8000,
        output_config: { effort: "low", format: { type: "json_schema", schema: IDEAS_SCHEMA } },
        system: IDEAS_SYSTEM,
        messages: [{ role: "user", content: prompt }],
      },
      { signal, timeout: 90_000 },
    );
  } catch (error) {
    if (signal?.aborted) throw new IdeasError("Richiesta interrotta.");
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      throw new IdeasError("La chiave API non è valida o non è abilitata.");
    }
    if (error instanceof Anthropic.RateLimitError) throw new IdeasError("Troppe richieste o credito esaurito. Riprova tra poco.");
    if (error instanceof Anthropic.APIConnectionError) throw new IdeasError("Non riesco a contattare il servizio. Controlla la connessione.");
    if (error instanceof Anthropic.APIError) throw new IdeasError(`Il servizio ha risposto con un errore (${error.status ?? "?"}).`);
    throw error;
  }
  if (response.stop_reason === "refusal") throw new IdeasError("L'AI non ha potuto rispondere. Prova con un altro ingrediente.");
  return response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}

async function askGemini(apiKey: string, prompt: string, signal?: AbortSignal): Promise<string> {
  const [{ ApiError, GoogleGenAI }, { GEMINI_MODELS, googleMessage, shouldFallBack }] = await Promise.all([
    import("@google/genai"),
    import("./fridge-vision-gemini"),
  ]);
  const ai = new GoogleGenAI({ apiKey });
  let lastError: unknown;
  for (const [index, choice] of GEMINI_MODELS.entries()) {
    try {
      const response = await ai.models.generateContent({
        model: choice.model,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          systemInstruction: IDEAS_SYSTEM,
          responseMimeType: "application/json",
          responseJsonSchema: IDEAS_SCHEMA,
          httpOptions: { timeout: 40_000, retryOptions: { attempts: 1 } },
          abortSignal: signal,
        },
      });
      if (response.promptFeedback?.blockReason) throw new IdeasError("L'AI non ha potuto rispondere. Prova con un altro ingrediente.");
      return response.text ?? "";
    } catch (error) {
      lastError = error;
      if (signal?.aborted || index === GEMINI_MODELS.length - 1 || !shouldFallBack(error)) break;
    }
  }
  if (signal?.aborted) throw new IdeasError("Richiesta interrotta.");
  if (lastError instanceof IdeasError) throw lastError;
  if (lastError instanceof ApiError) {
    const detail = googleMessage(lastError.message);
    if (lastError.status === 429) throw new IdeasError(`Hai finito le richieste gratuite per ora. Riprova più tardi. (${detail})`);
    if ([400, 401, 403].includes(lastError.status)) throw new IdeasError(`Google non accetta la chiave o la richiesta. (${detail})`);
    throw new IdeasError(`Il servizio ha risposto con un errore ${lastError.status}. (${detail})`);
  }
  if (lastError instanceof TypeError) throw new IdeasError("Non riesco a contattare il servizio. Controlla la connessione.");
  throw lastError;
}
