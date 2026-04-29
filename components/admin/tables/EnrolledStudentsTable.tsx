'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, User, Mail, UserMinus } from 'lucide-react'

interface Student {
  id: string
  name: string
  surname: string
  email?: string
}

interface EnrolledStudentsTableProps {
  initialStudents: Student[]
  classId: string
}

export default function EnrolledStudentsTable({ initialStudents, classId }: EnrolledStudentsTableProps) {
  const [searchTerm, setSearchTerm] = useState('')

  // Filtro in tempo reale
  const filteredStudents = useMemo(() => {
    return initialStudents.filter((student) => {
      const searchLower = searchTerm.toLowerCase()
      const fullName = `${student.name} ${student.surname}`.toLowerCase()
      return fullName.includes(searchLower) || (student.email && student.email.toLowerCase().includes(searchLower))
    })
  }, [searchTerm, initialStudents])

  return (
    <div className="space-y-6 mt-6">
      {/* Barra di ricerca */}
      <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar alumno en esta clase..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm text-sm transition-all"
        />
      </div>

      {/* Tabella Dati */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Alumno</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Acciones</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan={2} className="px-6 py-10 text-center text-gray-500 italic">
                {searchTerm
                  ? `No se encontraron alumnos llamados "${searchTerm}".`
                  : "El aula está vacía. Añade a los primeros alumnos desde el botón superior."}
              </td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {/* Avatar Placeholder decorativo */}
                    <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold border border-teal-100">
                      {student.name.charAt(0)}{student.surname.charAt(0)}
                    </div>

                    <div>
                      <Link
                        href={`/admin/estudiantes/${student.id}`}
                        className="font-bold text-gray-900 hover:text-teal-600 transition-colors flex items-center gap-2"
                      >
                        {student.name} {student.surname}
                      </Link>
                      {student.email && (
                        <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          <Mail className="w-3 h-3" />
                          {student.email}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-right">
                  <button
                    className="inline-flex items-center gap-1.5 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg font-medium transition-colors text-sm border border-transparent hover:border-red-200"
                    title="Quitar alumno de la clase"
                  >
                    <UserMinus className="w-4 h-4" />
                    <span>Quitar</span>
                  </button>
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
    </div>
  )
}