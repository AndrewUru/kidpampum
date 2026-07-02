'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { assertAdmin } from '@/lib/auth-guard'

export const assignGroupLessonAction = async (formData: FormData) => {
  const classroomId = formData.get('classroomId') as string
  const lessonId = formData.get('lessonId') as string

  try {
    await assertAdmin()
    // 1. Otteniamo tutti gli alunni della classe
    const { data: enrolled, error: fetchError } = await supabaseAdmin
      .from('profiles_classroom')
      .select('profile_id')
      .eq('classroom_id', classroomId)

    if (fetchError) throw new Error(fetchError.message)
    if (!enrolled || enrolled.length === 0) {
      throw new Error('No hay alumnos en esta clase para asignarles la lección.')
    }

    // 2. Prepariamo i dati per l'inserimento multiplo per TUTTI gli alunni (senza filtrare)
    const payload = enrolled.map(e => ({
      profile_id: e.profile_id,
      lesson_id: lessonId
    }))

    // 3. Inseriamo la lezione per tutto il gruppo
    const { error: insertError } = await supabaseAdmin
      .from('lesson_profiles')
      .insert(payload)

    if (insertError) throw new Error(insertError.message)

    revalidatePath(`/admin/clases-grupales/${classroomId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}