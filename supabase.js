const SUPABASE_URL =
"https://aprothzfhajohwlorhdw.supabase.co";

const SUPABASE_KEY =
"sb_publishable_PO9xlv2O2Qq7rXtZz_Vyhw_A43BqJJo";

window.db =
window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log(window.db);