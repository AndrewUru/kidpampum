import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()

  // Verifichiamo se c'è un utente loggato
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    // Distrugge la sessione e pulisce i cookie
    await supabase.auth.signOut()
  }

  // Reindirizziamo alla pagina di login (sostituisci '/login' se la tua si chiama diversamente, es. '/')
  return NextResponse.redirect(new URL('/auth/login', request.url), {
    status: 302,
  })
}