/* ============================================================
 *  Supabase connection details
 *  ------------------------------------------------------------
 *  These two values tell the app which database to talk to.
 *  They are SAFE to have in public code: the "publishable" key
 *  can only do what the database's security rules allow, and
 *  those rules only ever let a signed-in person see their own
 *  meals and plans.
 * ============================================================ */

window.SUPABASE_URL = "https://etfauqjsvlqqymqsoqbe.supabase.co";
window.SUPABASE_KEY = "sb_publishable_aBLUSkSGJ3RLfgs9768tYg_smky2vgE";

/* Do Edinburgh / Do Glasgow's public list of places, for eating out. Read
 * only: this is the same address and public key doedinburgh.com itself uses. */
window.PLACES_URL = "https://ytwzuedisycnnxesgpjr.supabase.co";
window.PLACES_KEY = "sb_publishable_K2W9Rv9W5k4LIz7LvRJJBw_tpmdiNqO";
