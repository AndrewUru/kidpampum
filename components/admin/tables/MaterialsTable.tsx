// File: components/admin/MaterialsTable.tsx
import { createClient } from '@/lib/supabase/server'
import MaterialActions from '../actions/MaterialActions'

// Mappatura colori per i livelli
const getLevelBadgeStyles = (level: string) => {
  switch (level) {
    case 'Nota Curiosa': return 'bg-green-100 text-green-700 border-green-200'
    case 'Ritmo Saltarín': return 'bg-blue-100 text-blue-700 border-blue-200'
    case 'Aventurero Musical': return 'bg-purple-100 text-purple-700 border-purple-200'
    case 'Mago del Sonido': return 'bg-red-100 text-red-700 border-red-200'
    case 'Leyenda KidPampum': return 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 text-yellow-950 shadow-sm border-none'
    default: return 'bg-gray-100 text-gray-600 border-gray-200'
  }
}

// Mappatura testi puliti per le categorie
const getCategoryLabel = (category: string) => {
  if (category === 'cartas_ideas') return 'Ideas Cartas'
  return category
}

const MaterialsTable = async () => {
  const supabase = await createClient()

  // Assicurati che recuperi solo i materiali attivi
  const { data: materials } = await supabase
    .from('material')
    .select('*')
    .eq('is_active', true)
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
            <div className="flex items-center gap-3 mb-1">
              <div className="font-bold text-gray-800">{material.title}</div>

              {/* Visualizzazione delle Badge (Categoria e Livello) */}
              <div className="flex items-center gap-2">
                {material.category && (
                  <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200 whitespace-nowrap">
                    {getCategoryLabel(material.category)}
                  </span>
                )}
                {material.level && (
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border whitespace-nowrap ${getLevelBadgeStyles(material.level)}`}>
                    {material.level}
                  </span>
                )}
              </div>
            </div>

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
            <MaterialActions material={material} />
          </td>
        </tr>
      ))}
    </>
  )
}

export default MaterialsTable