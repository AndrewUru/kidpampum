'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { assertAdmin } from '@/lib/auth-guard'

export const addClassroomAction = async (formData: FormData) => {
  const name = formData.get('name') as string
  const description = formData.get('description') as string

  try {
    await assertAdmin()
    const { error } = await supabaseAdmin
      .from('classroom')
      .insert([{ name, description }])

    if (error) throw new Error(error.message)

    revalidatePath('/admin/clases-grupales')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}