'use client'

import { useState, useMemo } from 'react';
import Link from "next/link";
import StudentActions from "@/components/admin/actions/StudentActions";
import { AlertCircle, Calendar, Clock, Search } from "lucide-react";

interface Student {
  id: string;
  name: string;
  surname: string;
  email: string;
  birth_date: string | null;
  created_at: string;
  must_change_password: boolean;
}

// Funzioni helper
function getTimeAgo(dateString: string) {
  const now = new Date();
  const past = new Date(dateString);
  const diffMonths = (now.getFullYear() - past.getFullYear()) * 12 + now.getMonth() - past.getMonth();

  if (diffMonths === 0) return "Nuevo estudiante";
  if (diffMonths === 1) return "1 mes";
  return `${diffMonths} meses`;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export default function StudentsTable({ initialStudents }: { initialStudents: Student[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtro in tempo reale come nei modal
  const filteredStudents = useMemo(() => {
    return initialStudents.filter(student => {
      const fullName = `${student.name} ${student.surname}`.toLowerCase();
      return fullName.includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, initialStudents]);

  return (
    <div className="space-y-6">
      {/* Barra di Ricerca Integrata */}
      <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar alumno por nombre o apellido..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm transition-all"
        />
      </div>

      {/* Tabella Dati */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Estudiante</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Info</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Acciones</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">

          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
                {searchTerm ? `No se encontraron resultados para "${searchTerm}".` : "No hay estudiantes registrados todavía."}
              </td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors">

                {/* Colonna 1: Nome, Badge e Email */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/estudiantes/${student.id}`} className="font-bold text-gray-900 hover:text-indigo-600 transition-colors">
                      {student.name} {student.surname}
                    </Link>

                    {/* Badge in rosso se deve cambiare password */}
                    {student.must_change_password && (
                      <span title="Falta establecer contraseña" className="flex items-center gap-1 bg-red-50 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold border border-red-100 uppercase tracking-wider">
                          <AlertCircle className="w-3 h-3" />
                          Sin Clave
                        </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{student.email}</div>
                </td>

                {/* Colonna 2: Date */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5">
                      <span className="flex items-center gap-1.5 text-sm text-gray-700">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {student.birth_date ? formatDate(student.birth_date) : 'N/D'}
                      </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        Hace {student.created_at ? getTimeAgo(student.created_at) : 'N/D'}
                      </span>
                  </div>
                </td>

                {/* Colonna 3: Azioni */}
                <td className="px-6 py-4 text-right">
                  <StudentActions
                    id={student.id}
                    name={student.name}
                    surname={student.surname}
                  />
                </td>

              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
    </div>
  );
}