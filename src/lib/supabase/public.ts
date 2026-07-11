import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";

// Cookie-free anon client for PUBLIC pages. Never touches auth, so public
// routes stay static/ISR-able (the cookie-based client in server.ts would
// force them dynamic). RLS restricts this client to published rows.
//
// Returns null when Supabase env isn't configured — callers degrade to
// empty states, which the design requires to look intentional anyway (§9).
let client: SupabaseClient | null | undefined;

export function publicClient(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  client =
    url && key
      ? createSupabaseClient(url, key, {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : null;
  return client;
}
