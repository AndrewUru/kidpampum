'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'

// Definiamo il tipo per la classe
interface Classroom {
  id: string
  name: string
  description: string
}

interface ClassroomsTableProps {
  initialClassrooms: Classroom[]
}

export default function ClassroomsTable({ initialClassrooms }: ClassroomsTableProps) {
  const [searchTerm, setSearchTerm] = useState('')

  // Filtriamo in tempo reale per nome o descrizione
  const filteredClassrooms = useMemo(() => {
    return initialClassrooms.filter((group) => {
      const searchLower = searchTerm.toLowerCase()
      return (
        group.name?.toLowerCase().includes(searchLower) ||
        group.description?.toLowerCase().includes(searchLower)
      )
    })
  }, [searchTerm, initialClassrooms])

  return (
    <div className="space-y-6 mt-6">

      {/* Barra di Ricerca */}
      <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar clase o grupo..."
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
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Clase / Grupo</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Estudiantes</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Acción</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
          {filteredClassrooms.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
                {searchTerm
                  ? `No se encontraron resultados para "${searchTerm}".`
                  : "No hay clases grupales todavía. ¡Crea el primer grupo!"}
              </td>
            </tr>
          ) : (
            filteredClassrooms.map((group) => (
              <tr key={group.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-800 text-lg">{group.name}</div>
                  <div className="text-sm text-gray-500 mt-1">{group.description}</div>
                </td>
                <td className="px-6 py-4 text-center">
                  {/* Più avanti qui potremmo aggiungere il conteggio degli studenti */}
                  <span className="text-sm font-medium text-gray-400">-- alumnos</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    href={`/admin/clases-grupales/${group.id}`}
                    className="inline-block bg-teal-50 text-teal-700 font-semibold px-4 py-2 rounded-lg hover:bg-teal-100 transition-colors border border-teal-100"
                  >
                    Entrar al Aula ➔
                  </Link>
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