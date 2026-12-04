
/* =====================================================
   VANTAGE X GROUP LTD
   CLIENT PORTAL — SUPABASE CONFIGURATION
   ===================================================== */

// Replace these two placeholders with your own
// Supabase Project URL and Publishable Key.

const VX_SUPABASE_URL = "https://hwpxxbscoscumkmoqjgs.supabase.co/rest/v1/";

const VX_SUPABASE_KEY = "sb_publishable_AO9n1jSq-xCpG21VhpzWkQ_n4zNpMuv";

// Create the Supabase client.
const vxSupabase = window.supabase.createClient(
  VX_SUPABASE_URL,
  VX_SUPABASE_KEY
);

// Make the client available to portal pages.
window.vxSupabase = vxSupabase;
