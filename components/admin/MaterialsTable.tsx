// File: components/admin/MaterialsTable.tsx
import { createClient } from '@/lib/supabase/server'

const MaterialsTable = async () => {
  const supabase = await createClient()

  const { data: materials } = await supabase
    .from('material')
    .select('*')
    .order('created_at', { ascending: false })

  if (!materials || materials.length === 0) {
    return (
      <tr>
        <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
          No hay materiales subidos aún. ¡Añade el primero!
        </td>
      </tr>
    )
  }

  return (
    <>
      {materials.map((material) => (
        <tr key={material.id} className="hover:bg-gray-50 transition-colors">
          <td className="px-6 py-4">
            <div className="font-bold text-gray-800">{material.title}</div>
            <div className="text-xs text-gray-500 line-clamp-2 mt-1">{material.description}</div>
          </td>
          <td className="px-6 py-4">
            <a
              href={material.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Ver Enlace
            </a>
          </td>
          <td className="px-6 py-4 text-center">
            <button className="text-gray-400 hover:text-indigo-600 px-2 font-medium transition-colors">
              Editar
            </button>
          </td>
        </tr>
      ))}
    </>
  )
}

export default MaterialsTable