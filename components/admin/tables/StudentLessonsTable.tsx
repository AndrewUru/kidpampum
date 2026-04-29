'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import RemoveStudentLessonButton from "@/components/admin/RemoveStudentLessonButton"

interface GroupedLesson {
  lessonProfileId: string;
  id: string;
  title: string;
  pointsPerLesson: number;
  totalPoints: number;
  count: number;
  lastCompletedAt: string;
}

export default function StudentLessonsTable({
                                              lessons,
                                              studentId,
                                              totalCompletedLessons
                                            }: {
  lessons: GroupedLesson[],
  studentId: string,
  totalCompletedLessons: number
}) {
  const [searchTerm, setSearchTerm] = useState('')

  // Filtra le lezioni in base a quello che scrivi nella barra di ricerca
  const filteredLessons = useMemo(() => {
    return lessons.filter(lesson =>
      lesson.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [lessons, searchTerm])

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-6">

      {/* HEADER TABELLA + BARRA DI RICERCA */}
      <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-gray-800">Historial de Lecciones</h2>
          <p className="text-sm text-gray-500 font-medium">
            Total completadas: <span className="font-bold text-indigo-600">{totalCompletedLessons}</span>
          </p>
        </div>

        {/* Input di Ricerca */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar lección..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* TABELLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Lección</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Puntos</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Fecha</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Acciones</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
          {filteredLessons.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-10 text-center text-gray-500 italic">
                {searchTerm
                  ? "No se encontraron lecciones con ese nombre."
                  : "Este estudiante aún no ha completado ninguna lección."}
              </td>
            </tr>
          ) : (
            filteredLessons.map((lesson) => (
              <tr key={lesson.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">{lesson.title}</span>
                    {lesson.count > 1 && (
                      <span className="bg-gray-100 text-gray-600 text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm border border-gray-200 uppercase">
                          x{lesson.count}
                        </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center">
                      <span className="bg-amber-100 text-amber-800 text-xs font-black px-2.5 py-1 rounded-md">
                        +{lesson.totalPoints}
                      </span>
                    {lesson.count > 1 && (
                      <span className="text-[10px] text-gray-400 mt-1 font-bold uppercase tracking-wider">
                          ({lesson.pointsPerLesson} pts/vez)
                        </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm text-gray-600 font-bold">
                    {lesson.lastCompletedAt
                      ? new Date(lesson.lastCompletedAt).toLocaleDateString('es-ES')
                      : 'N/A'}
                  </div>
                  {lesson.count > 1 && (
                    <div className="text-[10px] text-gray-400 mt-0.5 font-bold uppercase">
                      Última vez
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right w-24">
                  <RemoveStudentLessonButton
                    lessonProfileId={lesson.lessonProfileId}
                    studentId={studentId}
                  />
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