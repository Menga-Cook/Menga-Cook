import { ApiError, GoogleGenAI } from "@google/genai";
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

export async function recognizeWithGemini(apiKey: string, photo: PhotoInput): Promise<DetectedItem[]> {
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
      },
    });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 429) {
        throw new VisionError("limite", "Hai finito le foto gratuite per ora. Riprova più tardi o domani.");
      }
      if (error.status === 400 || error.status === 401 || error.status === 403) {
        throw new VisionError("chiave", "La chiave Gemini non è valida. Controlla di averla copiata tutta.");
      }
      throw new VisionError("altro", `Il servizio ha risposto con un errore (${error.status}).`);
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
