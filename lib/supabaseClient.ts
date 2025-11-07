import { createClient } from "@supabase/supabase-js"

// Environment variables (store safely in .env.local)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create a single shared instance of Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
