import { createClient } from "@/lib/supabase/client";

/**
 * Client-side Supabase client for authentication and database operations
 * Use this in client components and hooks
 */
export const supabaseClient = () => {
  return createClient();
};
