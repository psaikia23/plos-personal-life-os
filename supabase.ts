// Optional browser client. Add database schema, auth and RLS before using real records.
import {createClient} from "@supabase/supabase-js";
const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const anonKey=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase=url&&anonKey?createClient(url,anonKey):null;
