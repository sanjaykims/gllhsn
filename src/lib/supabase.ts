import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True when this deployment has the Supabase keys (see .env.example). */
export const supabaseConfigured = Boolean(url && anonKey);

// createClient throws on an empty URL, which used to fail every build without
// the keys (Vercel Preview included). Placeholders let the module load; the
// scores page checks `supabaseConfigured` before making any request.
export const supabase = createClient(
  url || "https://not-configured.invalid",
  anonKey || "not-configured",
);

export const SCORES_BUCKET = "gllhsn-scores";
