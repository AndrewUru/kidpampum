import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'

/**
 * Returns the currently authenticated user only if they are the admin (role
 * 'teacher'), otherwise null. Identity is taken from the cookie-based client
 * (validated against Supabase), while the role is read with the admin client so
 * the check does not depend on RLS. Use in Server Components / layouts.
 */
export async function getAdminUser() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'teacher') return null

  return user
}

/**
 * Guard for admin Server Actions. Throws if the caller is not the admin, so the
 * surrounding try/catch returns { success: false, error }. Call it as the first
 * line of every privileged action that uses supabaseAdmin.
 */
export async function assertAdmin() {
  const user = await getAdminUser()
  if (!user) throw new Error('No autorizado')
  return user
}
