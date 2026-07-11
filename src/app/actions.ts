"use server";

import { publicClient } from "@/lib/supabase/public";

// Newsletter capture — the one public write on the site. RLS allows anon
// INSERT only on subscribers; everything else stays owner-gated.
export async function subscribe(email: string): Promise<{ ok: boolean }> {
  const trimmed = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return { ok: false };
  const db = publicClient();
  if (!db) return { ok: false };
  const { error } = await db.from("subscribers").insert({ email: trimmed });
  // duplicate email = already subscribed = fine
  if (error && !error.message.includes("duplicate")) return { ok: false };
  return { ok: true };
}
