'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { assertAdmin } from '@/lib/auth-guard'

export const addMaterialAction = async (formData: FormData) => {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const url = formData.get('url') as string
  const category = formData.get('category') as string
  const level = formData.get('level') as string

  try {
    await assertAdmin()
    const { error } = await supabaseAdmin
      .from('material')
      .insert([{ title, description, url, level, category }])

    if (error) throw new Error(error.message)

    revalidatePath('/admin/material-didactico')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const archiveMaterialAction = async (materialId: string) => {
  try {
    await assertAdmin()
    const { error } = await supabaseAdmin
      .from('material')
      .update({ is_active: false })
      .eq('id', materialId)

    if (error) throw new Error(error.message)

    revalidatePath('/admin/material-didactico')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export const editMaterialAction = async (materialId: string, formData: FormData) => {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const url = formData.get('url') as string
  const category = formData.get('category') as string
  const level = formData.get('level') as string

  try {
    await assertAdmin()
    const { error } = await supabaseAdmin
      .from('material')
      .update({ title, description, url, level, category })
      .eq('id', materialId)

    if (error) throw new Error(error.message)

    revalidatePath('/admin/material-didactico')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}