import "server-only";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { PantryItem } from "@/lib/pantry";

export async function getPantryItems(): Promise<PantryItem[]> {
  // Pantry pages are per user and depend on today's date: always render at request time.
  await connection();
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pantry_items")
    .select("id, name, category, location, quantity, expires_on, expiry_estimated, created_at")
    .order("expires_on", { ascending: true });
  if (error) throw new Error(`Impossibile leggere la dispensa: ${error.message}`);
  return (data ?? []) as PantryItem[];
}

export async function getUserEmail(): Promise<string | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return (data?.claims?.email as string | undefined) ?? null;
}
