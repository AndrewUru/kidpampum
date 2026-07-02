'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { assertAdmin } from '@/lib/auth-guard'

export const enrollStudentAction = async (formData: FormData) => {
  // Ora riceviamo la stringa JSON dal frontend
  const studentIdsString = formData.get('studentIds') as string
  const classroomId = formData.get('classroomId') as string

  if (!studentIdsString || !classroomId) {
    return { success: false, error: 'Datos incompletos.' }
  }

  try {
    await assertAdmin()
    // Decodifichiamo l'array di ID
    const studentIds: string[] = JSON.parse(studentIdsString)

    if (studentIds.length === 0) {
      return { success: false, error: 'No se seleccionaron estudiantes.' }
    }

    // Prepariamo l'array di oggetti per Supabase (Bulk Insert)
    const insertData = studentIds.map(id => ({
      profile_id: id,
      classroom_id: classroomId
    }))

    const { error } = await supabaseAdmin
      .from('profiles_classroom')
      .insert(insertData)

    if (error) {
      // Se l'errore è per il constraint UNIQUE, lo rendiamo plurale
      if (error.code === '23505') {
        throw new Error('Uno o más estudiantes ya están en esta clase.')
      }
      throw new Error(error.message)
    }

    revalidatePath(`/admin/clases-grupales/${classroomId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}