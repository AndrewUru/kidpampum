'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export const addLessonAction = async (formData: FormData) => {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const points = parseInt(formData.get('points') as string)
  const level = formData.get('level') as string

  try {
    const { error } = await supabaseAdmin
      .from('lesson')
      .insert([
        {
          title,
          description,
          points,
          level,
        },
      ])

    if (error) throw new Error(error.message)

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

    // Aggiorniamo la tabella delle lezioni
    revalidatePath('/admin/clases')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}