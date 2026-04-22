import { createClient } from '@supabase/supabase-js'

// Usiamo la service_role key. Questo client salta le RLS ed è onnipotente.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)