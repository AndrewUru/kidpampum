import { NextResponse } from 'next/server'
// Assicurati che il percorso del server client sia corretto in base alla tua struttura
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // Il parametro "next" è quello che abbiamo passato nel form
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    // Scambia il codice per una sessione e imposta i cookie
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Se qualcosa va storto, rimanda a una pagina di errore o login
  return NextResponse.redirect(`${origin}/auth/auth-error`)
}