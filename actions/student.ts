// File: app/actions/student.ts
'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { assertAdmin } from '@/lib/auth-guard'
import { LEGAL_INFORMATION } from '@/constants/legal'

function calculateAge(birthDate: Date) {
  const today = new Date()
  let age = today.getUTCFullYear() - birthDate.getUTCFullYear()
  const hasNotHadBirthday =
    today.getUTCMonth() < birthDate.getUTCMonth() ||
    (today.getUTCMonth() === birthDate.getUTCMonth() &&
      today.getUTCDate() < birthDate.getUTCDate())

  if (hasNotHadBirthday) age -= 1
  return age
}

function getErrorMessage(error: unknown, fallback = 'Se ha producido un error') {
  return error instanceof Error ? error.message : fallback
}

export async function addStudentAction(formData: FormData) {
  const firstName = String(formData.get('firstName') ?? '').trim()
  const lastName = String(formData.get('lastName') ?? '').trim()
  const birthDate = String(formData.get('birthDate') ?? '')
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const guardianName = String(formData.get('guardianName') ?? '').trim()
  const guardianEmail = String(formData.get('guardianEmail') ?? '').trim().toLowerCase()
  const privacyNoticeConfirmed = formData.get('privacyNoticeConfirmed') === 'yes'
  let createdUserId: string | null = null

  try {
    const adminUser = await assertAdmin()
    const parsedBirthDate = new Date(`${birthDate}T00:00:00Z`)

    if (!firstName || !lastName || !email || !password || Number.isNaN(parsedBirthDate.getTime())) {
      throw new Error('Completa correctamente todos los datos obligatorios')
    }
    if (parsedBirthDate > new Date()) {
      throw new Error('La fecha de nacimiento no puede ser futura')
    }
    if (!privacyNoticeConfirmed) {
      throw new Error('Debes confirmar la entrega de la información de privacidad')
    }

    const isMinor = calculateAge(parsedBirthDate) < 18
    if (isMinor && (!guardianName || !guardianEmail)) {
      throw new Error('Los datos de la persona responsable son obligatorios para menores')
    }

    const authorizationRecordedAt = new Date().toISOString()

    // 1. Creiamo l'utente usando l'API Admin (questo NON disconnette il maestro)
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true, // Auto-confermiamo l'email
      app_metadata: {
        privacy_notice_version: LEGAL_INFORMATION.privacyVersionId,
        privacy_notice_delivered_at: authorizationRecordedAt,
        authorization_recorded_by: adminUser.id,
        ...(isMinor
          ? {
              minor_guardian_authorization_confirmed_at: authorizationRecordedAt,
              guardian_name: guardianName,
              guardian_email: guardianEmail,
            }
          : {}),
      },
    })

    if (authError) throw new Error(authError.message)

    const userId = authData.user.id
    createdUserId = userId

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

    createdUserId = null

    revalidatePath('/admin/estudiantes')

    return { success: true }
  } catch (error: unknown) {
    if (createdUserId) {
      await supabaseAdmin.auth.admin.deleteUser(createdUserId)
    }
    return {
      success: false,
      error: error instanceof Error ? error.message : 'No se pudo crear el estudiante',
    }
  }
}

export const deleteStudentAction = async (studentId: string) => {
  try {
    await assertAdmin()
    await supabaseAdmin.auth.admin.deleteUser(studentId)

    // Aggiorna la pagina per riflettere l'eliminazione
    revalidatePath('/admin/estudiantes')

    return { success: true }
  } catch (error: unknown) {
    return { success: false, error: getErrorMessage(error) }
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
  } catch (error: unknown) {
    return { success: false, error: getErrorMessage(error) }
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
  } catch (error: unknown) {
    return { success: false, error: getErrorMessage(error) }
  }
}
