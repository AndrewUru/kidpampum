import ClassroomHeader from "@/components/admin/headers/ClassroomHeader"
import ClassroomsTable from "@/components/admin/tables/ClassroomsTable"
import { Suspense } from "react"
import { createClient } from '@/lib/supabase/server'
import { Loader2 } from "lucide-react"

// 1. DATA FETCHER (Server Component)
const ClassroomsDataLoader = async () => {
  const supabase = await createClient()

  const { data: classes } = await supabase
    .from('classroom')
    .select('*')
    .order('created_at', { ascending: false })

  // Passiamo i dati al Client Component
  return <ClassroomsTable initialClassrooms={classes || []} />
}

// 2. PAGINA PRINCIPALE (Sincrona)
const GroupClassesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">
        <ClassroomHeader />

        <Suspense fallback={
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 flex flex-col items-center justify-center mt-6">
            <Loader2 className="w-10 h-10 text-teal-500 animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse font-medium text-lg">Cargando clases...</p>
          </div>
        }>
          <ClassroomsDataLoader />
        </Suspense>

      </main>
    </div>
  )
}

export default GroupClassesPage