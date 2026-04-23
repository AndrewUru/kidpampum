'use client'

import { useState } from 'react'
import { assignGroupLessonAction } from '@/app/actions/groupLesson'

interface Lesson {
  id: string
  title: string
  points: number
}

interface AssignGroupLessonModalProps {
  isOpen: boolean
  onClose: () => void
  classroomId: string
  availableLessons: Lesson[]
}

const AssignGroupLessonModal = ({ isOpen, onClose, classroomId, availableLessons }: AssignGroupLessonModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    formData.append('classroomId', classroomId)

    try {
      const result = await assignGroupLessonAction(formData)
      if (!result.success) throw new Error(result.error)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Error al asignar la lección al grupo')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Lección Grupal</h2>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-sm text-gray-600 mb-2">
            Esta lección se asignará automáticamente a <strong>todos</strong> los alumnos presentes en el aula.
          </p>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Seleccionar Lección</label>
            <select
              name="lessonId"
              required
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition-all bg-white text-black"
            >
              <option value="">-- Elige una lección --</option>
              {availableLessons.map((lesson) => (
                <option key={lesson.id} value={lesson.id}>
                  {lesson.title} (+{lesson.points} pts)
                </option>
              ))}
            </select>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors shadow-md disabled:opacity-50">
              {loading ? 'Asignando...' : 'Asignar a todos'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AssignGroupLessonModal