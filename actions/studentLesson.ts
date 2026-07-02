'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { assertAdmin } from '@/lib/auth-guard'

export const assignLessonAction = async (formData: FormData) => {
  const profileId = formData.get('profileId') as string
  const lessonId = formData.get('lessonId') as string

  try {
    await assertAdmin()
    const { error: insertError } = await supabaseAdmin
      .from('lesson_profiles')
      .insert([{
        profile_id: profileId,
        lesson_id: lessonId
      }])

    if (insertError) {
      throw new Error(insertError.message)
    }

    revalidatePath(`/admin/estudiantes/${profileId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}