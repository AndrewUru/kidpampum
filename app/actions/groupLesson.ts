'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export const assignGroupLessonAction = async (formData: FormData) => {
  const classroomId = formData.get('classroomId') as string
  const lessonId = formData.get('lessonId') as string

  try {
    // 1. Obtener todos los alumnos de la clase
    const { data: enrolled, error: fetchError } = await supabaseAdmin
      .from('profiles_classroom')
      .select('profile_id')
      .eq('classroom_id', classroomId)

    if (fetchError) throw new Error(fetchError.message)
    if (!enrolled || enrolled.length === 0) {
      throw new Error('No hay alumnos en esta clase para asignarles la lección.')
    }

    // 2. Obtener los alumnos que YA tienen esta lección para no duplicar
    const profileIds = enrolled.map(e => e.profile_id)
    const { data: existingLessons } = await supabaseAdmin
      .from('lesson_profiles')
      .select('profile_id')
      .eq('lesson_id', lessonId)
      .in('profile_id', profileIds)

    const existingProfileIds = existingLessons?.map(e => e.profile_id) || []

    // 3. Filtrar los que faltan por recibir la lección
    const studentsToAssign = profileIds.filter(id => !existingProfileIds.includes(id))

    if (studentsToAssign.length === 0) {
      throw new Error('Todos los alumnos de este grupo ya tienen registrada esta lección.')
    }

    // 4. Preparar los datos para el insert múltiple
    const payload = studentsToAssign.map(id => ({
      profile_id: id,
      lesson_id: lessonId
    }))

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