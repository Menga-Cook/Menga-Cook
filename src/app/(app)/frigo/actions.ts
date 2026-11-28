"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { estimateExpiry, isCategory, isLocation, todayIso } from "@/lib/pantry";

export interface AddItemState {
  error?: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function addItem(_prev: AddItemState, formData: FormData): Promise<AddItemState> {
  const name = String(formData.get("name") ?? "").trim();
  const category = formData.get("category");
  const location = formData.get("location");
  const quantity = String(formData.get("quantity") ?? "").trim() || null;
  const expiresInput = String(formData.get("expires_on") ?? "").trim();

  if (!name) return { error: "Scrivi il nome del prodotto." };
  if (name.length > 80) return { error: "Il nome è troppo lungo (max 80 caratteri)." };
  if (quantity && quantity.length > 40) return { error: "La quantità è troppo lunga." };
  if (!isCategory(category) || !isLocation(location)) return { error: "Categoria o posizione non valida." };
  if (expiresInput && !ISO_DATE.test(expiresInput)) return { error: "Data di scadenza non valida." };

  const expiry_estimated = !expiresInput;
  const expires_on = expiresInput || estimateExpiry(category, location, todayIso());

  const supabase = await createClient();
  const { error } = await supabase.from("pantry_items").insert({
    name,
    category,
    location,
    quantity,
    expires_on,
    expiry_estimated,
  });
  if (error) return { error: `Salvataggio non riuscito: ${error.message}` };

  revalidatePath("/frigo");
  revalidatePath("/");
  redirect("/frigo");
}

export async function removeItem(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  // Row level security limits the delete to the signed-in user's own items.
  await supabase.from("pantry_items").delete().eq("id", id);
  revalidatePath("/frigo");
  revalidatePath("/");
}
