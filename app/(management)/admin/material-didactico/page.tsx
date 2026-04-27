import MaterialManagementHeader from "@/components/admin/headers/MaterialManagementHeader"
import MaterialsTable from "@/components/admin/tables/MaterialsTable"
import { Suspense } from "react"

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      <main className="max-w-7xl mx-auto px-6 py-10">
        <MaterialManagementHeader />

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase w-1/2">Material</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Enlace</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Acciones</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
            <Suspense fallback={
              <tr>
                <td colSpan={3} className="px-6 py-10 text-center text-gray-400 animate-pulse">
                  Cargando recursos...
                </td>
              </tr>
            }>
              <MaterialsTable />
            </Suspense>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default Page