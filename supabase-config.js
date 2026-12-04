
/* =====================================================
   VANTAGE X GROUP LTD
   CLIENT PORTAL — SUPABASE CONFIGURATION
   ===================================================== */

const VX_SUPABASE_URL =
  "https://hwpxxbscoscumkmoqjgs.supabase.co";

const VX_SUPABASE_KEY =
  "sb_publishable_AO9n1jSq-xCpG21VhpzWkQ_n4zNpMuv";

// Initialise Supabase
if (!window.supabase) {
  throw new Error("Supabase library has not loaded.");
}

window.vxSupabase = window.supabase.createClient(
  VX_SUPABASE_URL,
  VX_SUPABASE_KEY
);
