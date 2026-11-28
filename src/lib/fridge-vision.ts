import Anthropic from "@anthropic-ai/sdk";
import { CATEGORIES, isCategory, isLocation, LOCATIONS, type Category, type Location } from "./pantry";

export interface DetectedItem {
  name: string;
  category: Category;
  location: Location;
  quantity: string | null;
  /** Days left before it should be eaten, when the photo gives a hint (a printed date, wilting). */
  days_left: number | null;
}

export const DETECTION_SCHEMA = {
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
          quantity: { type: ["string", "null"], description: "Es. '2', '500 g', '1 bottiglia'; null se non si capisce" },
          days_left: {
            type: ["integer", "null"],
            description: "Giorni prima che vada consumato, solo se la foto lo suggerisce (data leggibile, verdura appassita); altrimenti null",
          },
        },
        required: ["name", "category", "location", "quantity", "days_left"],
        additionalProperties: false,
      },
    },
  },
  required: ["items"],
  additionalProperties: false,
} as const;

export const SYSTEM_PROMPT = `Sei l'assistente di Menga Cook, un'app che tiene l'inventario di frigo e dispensa.
Ricevi la foto di un frigorifero (o di un freezer o di una dispensa) e devi elencare ogni alimento che riconosci.
- Un elemento per prodotto distinto; se ci sono più pezzi uguali, indicane il numero in "quantity".
- Dai il nome specifico del prodotto, mai il nome di una categoria: "Guanciale", "Prosciutto cotto", "Petto di pollo", "Mascarpone", "Tortellini", non "Carne", "Salume", "Latticini" o "Pasta".
- Usa ogni indizio: forma, colore, confezione, scritte ed etichette leggibili. Se leggi il nome del prodotto sulla confezione, usalo (senza la marca).
- Se non sei sicuro tra due prodotti, scegli il più probabile e aggiungi " ?" alla fine del nome, es. "Guanciale ?". Così la persona sa che deve controllare.
- Usa nomi in italiano, con l'iniziale maiuscola.
- Ignora ciò che non è cibo o bevanda (contenitori vuoti, ripiani, oggetti).
- Se un prodotto è dentro un contenitore opaco e non si capisce cosa sia, saltalo.
- "location" è "freezer" se la foto mostra un freezer, "dispensa" per scaffali fuori dal frigo, altrimenti "frigo".
- Non inventare: elenca solo ciò che si vede davvero.`;

/** Keeps only well-formed items; the model output is already schema-constrained, this guards the edges. */
export function parseDetection(text: string): DetectedItem[] {
  const data: unknown = JSON.parse(text);
  const raw = (data as { items?: unknown })?.items;
  if (!Array.isArray(raw)) return [];
  const items: DetectedItem[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const e = entry as Record<string, unknown>;
    const name = typeof e.name === "string" ? e.name.trim().slice(0, 80) : "";
    if (!name) continue;
    items.push({
      name,
      category: isCategory(e.category) ? e.category : "altro",
      location: isLocation(e.location) ? e.location : "frigo",
      quantity: typeof e.quantity === "string" && e.quantity.trim() ? e.quantity.trim().slice(0, 40) : null,
      days_left:
        typeof e.days_left === "number" && Number.isInteger(e.days_left) && e.days_left >= 0 && e.days_left <= 365
          ? e.days_left
          : null,
    });
  }
  return items;
}

export type VisionErrorCode = "chiave" | "limite" | "rete" | "rifiuto" | "vuoto" | "tempo" | "altro";

export class VisionError extends Error {
  constructor(
    public code: VisionErrorCode,
    message: string,
  ) {
    super(message);
  }
}

export interface PhotoInput {
  base64: string;
  mediaType: "image/jpeg" | "image/png" | "image/webp";
}

export async function recognizeWithClaude(apiKey: string, photo: PhotoInput, signal?: AbortSignal): Promise<DetectedItem[]> {
  // Browser use is intentional: the key belongs to the person using the app and stays on their device.
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 1 });

  let response;
  try {
    response = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "medium", format: { type: "json_schema", schema: DETECTION_SCHEMA } },
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: photo.mediaType, data: photo.base64 } },
            { type: "text", text: "Elenca tutti gli alimenti che vedi in questa foto." },
          ],
        },
      ],
    }, { signal, timeout: 90_000 });
  } catch (error) {
    if (signal?.aborted) throw new VisionError("tempo", "Analisi interrotta.");
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      throw new VisionError("chiave", "La chiave API non è valida o non è abilitata.");
    }
    if (error instanceof Anthropic.RateLimitError) {
      throw new VisionError("limite", "Troppe richieste o credito esaurito. Riprova tra poco.");
    }
    if (error instanceof Anthropic.APIConnectionError) {
      throw new VisionError("rete", "Non riesco a contattare il servizio. Controlla la connessione.");
    }
    if (error instanceof Anthropic.APIError) {
      throw new VisionError("altro", `Il servizio ha risposto con un errore (${error.status ?? "?"}).`);
    }
    throw error;
  }

  if (response.stop_reason === "refusal") {
    throw new VisionError("rifiuto", "L'AI non ha potuto analizzare questa foto. Prova con un'altra.");
  }
  if (response.stop_reason === "max_tokens") {
    throw new VisionError("altro", "La risposta è stata troncata. Prova a fotografare un ripiano alla volta.");
  }
  const text = response.content.flatMap((block) => (block.type === "text" ? [block.text] : [])).join("");
  return itemsFromText(text);
}

export function itemsFromText(text: string): DetectedItem[] {
  let items: DetectedItem[];
  try {
    items = parseDetection(text);
  } catch {
    throw new VisionError("altro", "Risposta non leggibile. Riprova.");
  }
  if (items.length === 0) {
    throw new VisionError("vuoto", "Non ho riconosciuto alimenti in questa foto. Prova con più luce o più da vicino.");
  }
  return items;
}

export async function recognizeFridge(
  settings: { provider: "gemini" | "claude"; key: string },
  photo: PhotoInput,
  signal?: AbortSignal,
): Promise<DetectedItem[]> {
  if (settings.provider === "claude") return recognizeWithClaude(settings.key, photo, signal);
  const { recognizeWithGemini } = await import("./fridge-vision-gemini");
  return recognizeWithGemini(settings.key, photo, signal);
}
