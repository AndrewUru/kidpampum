'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export const assignLessonAction = async (formData: FormData) => {
  const profileId = formData.get('profileId') as string
  const lessonId = formData.get('lessonId') as string

  try {
    // 1. Check if the lesson is already assigned to this student
    const { data: existingLesson, error: checkError } = await supabaseAdmin
      .from('lesson_profiles')
      .select('id')
      .eq('profile_id', profileId)
      .eq('lesson_id', lessonId)
      .maybeSingle() // Use maybeSingle to avoid throwing an error if 0 rows are found

    // 2. If it exists, throw an error to show in the UI
    if (existingLesson) {
      throw new Error('Esta lección ya ha sido registrada para este estudiante.')
    }

    if (checkError) {
      throw new Error(checkError.message)
    }

    // 3. If it does not exist, proceed with the insertion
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