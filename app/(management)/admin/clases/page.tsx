import LessonManagementHeader from "@/components/admin/headers/LessonManagementHeader"
import LessonsTable from "@/components/admin/tables/LessonsTable"
import { Suspense } from "react"
import { createClient } from '@/lib/supabase/server'
import { Loader2 } from "lucide-react"

// 1. DATA FETCHER MATERIALI (Header)
const HeaderWithMaterialsFetcher = async () => {
  const supabase = await createClient()
  const { data: materials } = await supabase
    .from('material')
    .select('id, title, category')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  return <LessonManagementHeader availableMaterials={materials || []} />
}

// 2. DATA FETCHER LEZIONI (Tabella)
const LessonsDataLoader = async () => {
  const supabase = await createClient()

  // Recupero lezioni con i materiali associati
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
    .order('created_at', { ascending: false })

  // Recupero tutti i materiali attivi per il modale di Edit
  const { data: availableMaterials } = await supabase
    .from('material')
    .select('id, title, category')
    .eq('is_active', true)

  return <LessonsTable initialLessons={lessons || []} availableMaterials={availableMaterials || []} />
}

// 3. PAGINA PRINCIPALE (Sincrona)
const ClasesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">

        <Suspense fallback={
          <div className="flex justify-between items-center mb-8 animate-pulse">
            <div>
              <div className="h-8 w-64 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-96 bg-gray-200 rounded"></div>
            </div>
            <div className="h-12 w-40 bg-gray-200 rounded-xl"></div>
          </div>
        }>
          <HeaderWithMaterialsFetcher />
        </Suspense>

        {/* Suspense per la tabella: mostra un bel loader rotante mentre Supabase risponde */}
        <Suspense fallback={
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 flex flex-col items-center justify-center mt-6">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse font-medium text-lg">Cargando lecciones...</p>
          </div>
        }>
          <LessonsDataLoader />
        </Suspense>

      </main>
    </div>
  )
}

export default ClasesPage