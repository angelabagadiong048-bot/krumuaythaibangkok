import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-side only: uses the service role key. Never import this in a client component.
let client: SupabaseClient | null = null;
export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env vars are not set");
  client ??= createClient(url, key, { auth: { persistSession: false } });
  return client;
}
