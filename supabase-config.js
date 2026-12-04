
/* =====================================================
   VANTAGE X GROUP LTD
   CLIENT PORTAL — SUPABASE CONFIGURATION
   ===================================================== */

const VX_SUPABASE_URL =
  "https://hwpxxbscoscumkmoqjgs.supabase.co";

const VX_SUPABASE_KEY =
  "YOUR_EXISTING_PUBLISHABLE_KEY";

// Initialise Supabase
if (!window.supabase) {
  throw new Error("Supabase library has not loaded.");
}

window.vxSupabase = window.supabase.createClient(
  VX_SUPABASE_URL,
  VX_SUPABASE_KEY
);
