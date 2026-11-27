// Add the Supabase JS CDN before script.js in index.html, then set these values.
// Never put the Supabase service-role key in this file or any frontend file.
const PLANTPAL_SUPABASE = {
  url: "YOUR_SUPABASE_PROJECT_URL",
  anonKey: "YOUR_SUPABASE_ANON_KEY"
};

const supabaseReady =
  typeof supabase !== "undefined" &&
  !PLANTPAL_SUPABASE.url.startsWith("YOUR_");

const plantPalSupabase = supabaseReady
  ? supabase.createClient(PLANTPAL_SUPABASE.url, PLANTPAL_SUPABASE.anonKey)
  : null;
