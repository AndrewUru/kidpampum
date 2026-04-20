import Link from "next/link";
import { Suspense } from "react";
import StudentsTable from "@/components/admin/StudentsTable";

export default function NinosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestión de Niños</h1>
            <p className="text-gray-600">Administra los perfiles, PINs e inscripciones.</p>
          </div>

          <Link
            href="/admin/ninos/nuevo"
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md flex items-center gap-2"
          >
            <span>+</span> Añadir Niño
          </Link>
        </div>

        {/* Struttura Tabella */}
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

            {/* Qui richiamiamo il componente importato, avvolto da Suspense */}
            <Suspense fallback={
              <tr>
                <td colSpan={3} className="px-6 py-10 text-center text-gray-400 animate-pulse">
                  Cargando la lista de niños...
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