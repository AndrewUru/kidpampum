import { Suspense } from "react";
import StudentsTable from "@/components/admin/tables/StudentsTable";
import StudentManagementHeader from "@/components/admin/headers/StudentManagementHeader";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
       <main className="max-w-7xl mx-auto px-6 py-10">
        <StudentManagementHeader />

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Nombre</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">PIN</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Acciones</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
            <Suspense fallback={
              <tr>
                <td colSpan={3} className="px-6 py-10 text-center text-gray-400 animate-pulse">
                  Cargando lista...
                </td>
              </tr>
            }>
              <StudentsTable />
            </Suspense>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}