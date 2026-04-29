'use client'

import { useState, useMemo } from 'react'
import LessonActions from '@/components/admin/actions/LessonActions'
import LessonMaterialsBadge from '@/components/admin/LessonMaterialsBadge'
import { Search, Filter } from 'lucide-react'
import { LEVELS, LEVEL_COLORS } from '@/constants' // <- Usa le tue costanti!

interface LessonsTableProps {
  initialLessons: any[]
  availableMaterials: any[]
}

export default function LessonsTable({ initialLessons, availableMaterials }: LessonsTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')

  // Filtriamo in tempo reale per testo E per livello
  const filteredLessons = useMemo(() => {
    return initialLessons.filter(lesson => {
      // 1. Controllo ricerca testo (su titolo o descrizione)
      const matchesSearch =
        lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (lesson.description?.toLowerCase() || '').includes(searchTerm.toLowerCase());

      // 2. Controllo livello
      const matchesLevel = selectedLevel === '' || lesson.level === selectedLevel;

      return matchesSearch && matchesLevel;
    })
  }, [searchTerm, selectedLevel, initialLessons]);

  return (
    <div className="space-y-6 mt-6">

      {/* Barra di Ricerca e Filtro Livello */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Input Ricerca */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por título o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm transition-all"
          />
        </div>

        {/* Dropdown Livello */}
        <div className="relative w-full sm:w-64">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm transition-all appearance-none cursor-pointer"
          >
            <option value="">Todos los niveles</option>
            {LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabella Dati */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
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
          {filteredLessons.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-gray-500 italic">
                {searchTerm || selectedLevel
                  ? "No se encontraron lecciones con estos filtros."
                  : "No se encontraron lecciones. ¡Empieza añadiendo una!"}
              </td>
            </tr>
          ) : (
            filteredLessons.map((lesson) => {
              const materialsList = lesson.lesson_material
                ?.map((lm: any) => lm.material)
                .filter(Boolean) || []

              return (
                <tr key={lesson.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-800">{lesson.title}</div>
                    <div className="text-xs text-gray-500 line-clamp-1 mt-1">{lesson.description}</div>
                  </td>
                  <td className="px-6 py-4">
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide ${LEVEL_COLORS[lesson.level] || LEVEL_COLORS['default']}`}>
                        {lesson.level}
                      </span>
                  </td>
                  <td className="px-6 py-4">
                    <LessonMaterialsBadge materials={materialsList} />
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-blue-600">
                    +{lesson.points} pts
                  </td>
                  <td className="px-6 py-4 text-center">
                    <LessonActions
                      lesson={lesson}
                      availableMaterials={availableMaterials}
                    />
                  </td>
                </tr>
              )
            })
          )}
          </tbody>
        </table>
      </div>
    </div>
  )
}