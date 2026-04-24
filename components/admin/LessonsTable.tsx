// File: components/admin/LessonsTable.tsx
import { createClient } from '@/lib/supabase/server'
import LessonActions from '@/components/admin/actions/LessonActions'
import LessonMaterialsBadge from '@/components/admin/LessonMaterialsBadge' // <-- Importiamo il nuovo componente

const getLevelBadgeStyles = (level: string) => {
  switch (level) {
    case 'Nota Curiosa': return 'bg-green-100 text-green-700 border border-green-200'
    case 'Ritmo Saltarín': return 'bg-blue-100 text-blue-700 border border-blue-200'
    case 'Aventurero Musical': return 'bg-purple-100 text-purple-700 border border-purple-200'
    case 'Mago del Sonido': return 'bg-red-100 text-red-700 border border-red-200'
    case 'Leyenda KidPampum': return 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 text-yellow-950 font-extrabold shadow-sm border-none'
    default: return 'bg-gray-100 text-gray-600 border border-gray-200'
  }
}

const LessonsTable = async () => {
  const supabase = await createClient()

  // AGGIORNAMENTO QUERY: Chiediamo a Supabase di restituirci anche i dettagli del "material" collegato
  const { data: lessons } = await supabase
    .from('lesson')
    .select(`
      *,
      lesson_material (
        material (
          id,
          title,
          category,
          url
        )
      )
    `)
    .eq('is_active', true)
    .order('title', { ascending: true })

  // 2. NUOVO: Recuperiamo tutti i materiali attivi per il modale di Edit
  const { data: availableMaterials } = await supabase
    .from('material')
    .select('id, title, category')
    .eq('is_active', true)

  if (!lessons || lessons.length === 0) {
    return (
      <tr>
        <td colSpan={5} className="px-6 py-10 text-center text-gray-500 italic">
          No se encontraron lecciones. ¡Empieza añadiendo una!
        </td>
      </tr>
    )
  }

  return (
    <>
      {lessons.map((lesson) => {
        // Estraiamo i materiali "puliti" dall'array di giunzione di Supabase
        // Supabase ci restituisce un array di { material: { id, title, category } }
        const materialsList = lesson.lesson_material
          ?.map((lm: any) => lm.material) // Estraiamo l'oggetto material interno
          .filter(Boolean) || []          // Filtriamo via eventuali null/undefined

        return (
          <tr key={lesson.id} className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4">
              <div className="font-bold text-gray-800">{lesson.title}</div>
              <div className="text-xs text-gray-500 line-clamp-1">{lesson.description}</div>
            </td>
            <td className="px-6 py-4">
              <span className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide ${getLevelBadgeStyles(lesson.level)}`}>
                {lesson.level}
              </span>
            </td>
            <td className="px-6 py-4">
              {/* QUI USIAMO IL NUOVO COMPONENTE PASSANDOGLI L'ARRAY DI MATERIALI */}
              <LessonMaterialsBadge materials={materialsList} />
            </td>
            <td className="px-6 py-4 font-mono font-bold text-blue-600">
              +{lesson.points} puntos
            </td>
            <td className="px-6 py-4 text-center">
              <LessonActions
                lesson={lesson}
                availableMaterials={availableMaterials || []}
              />
            </td>
          </tr>
        )
      })}
    </>
  )
}

export default LessonsTable