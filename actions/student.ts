// File: app/actions/student.ts
'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { assertAdmin } from '@/lib/auth-guard'

export async function addStudentAction(formData: FormData) {
  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const birthDate = formData.get('birthDate') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    await assertAdmin()
    // 1. Creiamo l'utente usando l'API Admin (questo NON disconnette il maestro)
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true, // Auto-confermiamo l'email
    })

    if (authError) throw new Error(authError.message)

    const userId = authData.user.id

    // 2. Creiamo il profilo (usiamo sempre l'admin client così salta le RLS)
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert([
        {
          id: userId,
          name: firstName,
          surname: lastName,
          birth_date: birthDate,
          email: email,
          role: 'student',
        },
      ])

    if (profileError) throw new Error(profileError.message)

    revalidatePath('/admin/estudiantes')

    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const deleteStudentAction = async (studentId: string) => {
  try {
    await assertAdmin()
    await supabaseAdmin.auth.admin.deleteUser(studentId)

    // Aggiorna la pagina per riflettere l'eliminazione
    revalidatePath('/admin/estudiantes')

    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const removeStudentLessonAction = async (lessonProfileId: string, studentId: string) => {
  try {
    await assertAdmin()
    const { error } = await supabaseAdmin
      .from('lesson_profiles')
      .delete()
      .eq('id', lessonProfileId)

    if (error) throw new Error(error.message)

    // Revalidiamo la pagina dello studente per aggiornare la tabella all'istante
    revalidatePath(`/admin/estudiantes/${studentId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export async function editStudentAction(id: string, formData: FormData) {
  const supabase = await createClient()

  const firstName = formData.get('firstName')
  const lastName = formData.get('lastName')
  const birthDate = formData.get('birthDate')

  try {
    await assertAdmin()
    const { error } = await supabase
      .from('profiles')
      .update({
        name: firstName,
        surname: lastName,
        birth_date: birthDate
      })
      .eq('id', id)

    if (error) throw new Error(error.message)

    revalidatePath('/admin') // Aggiorna la pagina per mostrare i nuovi dati
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}