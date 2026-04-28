'use client'

import { useState, useMemo } from 'react'
import { assignGroupLessonAction } from '@/actions/groupLesson'
import { Search, X, Check, Users } from 'lucide-react'
import { LEVEL_COLORS } from '@/constants'

interface Lesson {
  id: string
  title: string
  points: number
  level: string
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
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedId, setSelectedId] = useState<string>('')

  const filteredLessons = useMemo(() => {
    return availableLessons.filter(lesson =>
      lesson.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm, availableLessons])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!selectedId) return setError("Por favor, selecciona una lección")

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('lessonId', selectedId)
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh]">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-teal-50 rounded-xl">
              <Users className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-xl font-black text-gray-800">Lección Grupal</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-400" /></button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="px-6 py-3 bg-teal-50/30 border-b border-teal-100">
            <p className="text-sm text-teal-800 font-medium">
              Esta lección se asignará a <strong>todos</strong> los alumnos presentes.
            </p>
          </div>

          <div className="px-6 py-3 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar lección para el grupo..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {filteredLessons.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`w-full p-3 rounded-2xl flex items-center justify-between transition-all border ${
                  selectedId === lesson.id ? 'bg-teal-50 border-teal-200 ring-1 ring-teal-200' : 'bg-white border-transparent hover:bg-gray-50'
                }`}
              >
                <div className="flex flex-col items-start gap-1">
                  <span className="font-bold text-gray-800">{lesson.title}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${LEVEL_COLORS[lesson.level] || LEVEL_COLORS['default']}`}>
                    {lesson.level}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black text-teal-600">+{lesson.points} pts</span>
                  {selectedId === lesson.id && <Check className="w-5 h-5 text-teal-600" />}
                </div>
              </button>
            ))}
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <button
              type="submit"
              disabled={loading || !selectedId}
              className="w-full py-3 bg-teal-600 text-white rounded-2xl font-black hover:bg-teal-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Asignando al grupo...' : 'Asignar a todos'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AssignGroupLessonModal