'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export const assignLessonAction = async (formData: FormData) => {
  const profileId = formData.get('profileId') as string
  const lessonId = formData.get('lessonId') as string

  try {
    const { error } = await supabaseAdmin
      .from('lesson_profiles')
      .insert([{
        profile_id: profileId,
        lesson_id: lessonId
        // completed_at is automatically handled by DB if it has a default NOW(),
        // otherwise we should pass it explicitly. Assuming DB handles it.
      }])

    if (error) {
      if (error.code === '23505') {
        throw new Error('Esta lección ya ha sido registrada para este estudiante.')
      }
      throw new Error(error.message)
    }

    revalidatePath(`/admin/estudiantes/${profileId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}