'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export const addLessonAction = async (formData: FormData) => {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const points = parseInt(formData.get('points') as string)
  const level = formData.get('level') as string

  // Recuperiamo tutti gli ID dei materiali selezionati (le checkbox avranno tutte name="materials")
  const materialIds = formData.getAll('materials') as string[]

  try {
    // 1. Inseriamo la lezione E CHIEDIAMO L'ID INDIETRO (.select('id').single())
    const { data: newLesson, error: lessonError } = await supabaseAdmin
      .from('lesson')
      .insert([
        {
          title,
          description,
          points,
          level,
        },
      ])
      .select('id')
      .single()

    if (lessonError) throw new Error(lessonError.message)

    // 2. Se Fredy ha selezionato dei materiali, li colleghiamo!
    if (materialIds.length > 0) {
      const materialPayload = materialIds.map(matId => ({
        lesson_id: newLesson.id,
        material_id: parseInt(matId) // Convertiamo l'ID in numero visto che usiamo BIGINT
      }))

      const { error: materialError } = await supabaseAdmin
        .from('lesson_material')
        .insert(materialPayload)

      if (materialError) throw new Error(materialError.message)
    }

    revalidatePath('/admin/clases')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const archiveLessonAction = async (lessonId: string) => {
  try {
    const { error } = await supabaseAdmin
      .from('lesson')
      .update({ is_active: false })
      .eq('id', lessonId)

    if (error) throw new Error(error.message)

    revalidatePath('/admin/clases')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}