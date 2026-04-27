'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export const enrollStudentAction = async (formData: FormData) => {
  const studentId = formData.get('studentId') as string
  const classroomId = formData.get('classroomId') as string

  try {
    const { error } = await supabaseAdmin
      .from('profiles_classroom')
      .insert([
        { profile_id: studentId, classroom_id: classroomId }
      ])

    if (error) {
      // Si el error es por el UNIQUE constraint, damos un mensaje más amigable
      if (error.code === '23505') {
        throw new Error('El estudiante ya está en esta clase.')
      }
      throw new Error(error.message)
    }

    revalidatePath(`/admin/clases-grupales/${classroomId}`)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}