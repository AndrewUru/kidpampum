import MaterialManagementHeader from "@/components/admin/headers/MaterialManagementHeader"
import MaterialsTable from "@/components/admin/tables/MaterialsTable"
import { Suspense } from "react"
import { createClient } from '@/lib/supabase/server'
import { Loader2 } from "lucide-react"

// 1. DATA FETCHER (Componente Asincrono)
const MaterialsDataLoader = async () => {
  const supabase = await createClient()

  const { data: materials } = await supabase
    .from('material')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  return <MaterialsTable initialMaterials={materials || []} />
}

// 2. PAGINA PRINCIPALE (Sincrona)
const Page = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">
        <MaterialManagementHeader />

        <Suspense fallback={
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 flex flex-col items-center justify-center mt-6">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse font-medium text-lg">Cargando recursos...</p>
          </div>
        }>
          <MaterialsDataLoader />
        </Suspense>

      </main>
    </div>
  )
}

export default Page