// File: app/(management)/admin/clases/page.tsx
import LessonManagementHeader from "@/components/admin/headers/LessonManagementHeader"
import LessonsTable from "@/components/admin/tables/LessonsTable"
import { Suspense } from "react"
import { createClient } from '@/lib/supabase/server'

// 1. QUESTO È IL COMPONENTE CHE FA IL FETCH DEI MATERIALI
// Essendo asincrono e usando createClient, deve stare qui fuori.
const HeaderWithMaterialsFetcher = async () => {
  const supabase = await createClient()
  const { data: materials } = await supabase
    .from('material')
    .select('id, title, category')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  return <LessonManagementHeader availableMaterials={materials || []} />
}

// 2. LA PAGINA PRINCIPALE
// Non è "async", non ha nessun "createClient" o "await" al suo interno.
// Delega tutto il lavoro sporco ai componenti wrappati in <Suspense>.
const ClasesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* L'header è avvolto nel Suspense: la pagina si carica istantaneamente,
            l'header appare non appena i materiali sono pronti */}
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

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-6">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Lección</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Nivel</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Materiales</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Recompensa</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Acciones</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">

            {/* Anche la tabella è al sicuro nel suo Suspense */}
            <Suspense fallback={
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-400 animate-pulse">
                  Cargando lecciones...
                </td>
              </tr>
            }>
              <LessonsTable />
            </Suspense>

            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default ClasesPage