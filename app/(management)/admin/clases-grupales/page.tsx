import ClassroomHeader from "@/components/admin/headers/ClassroomHeader"
import ClassroomsTable from "@/components/admin/tables/ClassroomsTable"
import { Suspense } from "react"

const GroupClassesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">
        <ClassroomHeader />

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Clase / Grupo</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Estudiantes</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Acción</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
            <Suspense fallback={
              <tr>
                <td colSpan={3} className="px-6 py-10 text-center text-gray-400 animate-pulse">
                  Cargando clases...
                </td>
              </tr>
            }>
              <ClassroomsTable />
            </Suspense>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default GroupClassesPage