'use client'

import { useState, useMemo } from 'react'
import { assignLessonAction } from '@/actions/studentLesson'
import { Search, X, Check } from 'lucide-react'
import { LEVEL_COLORS } from '@/constants'

interface Lesson {
  id: string
  title: string
  points: number
  level: string
}

interface AssignLessonModalProps {
  isOpen: boolean
  onClose: () => void
  profileId: string
  availableLessons: Lesson[]
}

const AssignLessonModal = ({ isOpen, onClose, profileId, availableLessons }: AssignLessonModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedId, setSelectedId] = useState<string>('')

  // Filtriamo le lezioni in tempo reale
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
    formData.append('profileId', profileId)

    try {
      const result = await assignLessonAction(formData)
      if (!result.success) throw new Error(result.error)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Error al asignar la lección')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh]">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="text-xl font-black text-gray-800">Registrar Lección</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-400" /></button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          {/* Barra di Ricerca */}
          <div className="px-6 py-3 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar lección..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-black"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Lista Scorribile */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {filteredLessons.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`w-full p-3 rounded-2xl flex items-center justify-between transition-all border ${
                  selectedId === lesson.id ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' : 'bg-white border-transparent hover:bg-gray-50'
                }`}
              >
                <div className="flex flex-col items-start gap-1">
                  <span className="font-bold text-gray-800">{lesson.title}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${LEVEL_COLORS[lesson.level] || LEVEL_COLORS['default']}`}>
                    {lesson.level}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black text-green-600">+{lesson.points} pts</span>
                  {selectedId === lesson.id && <Check className="w-5 h-5 text-indigo-600" />}
                </div>
              </button>
            ))}
          </div>

          {/* Footer Azione */}
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <button
              type="submit"
              disabled={loading || !selectedId}
              className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Asignando...' : 'Confirmar Lección'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AssignLessonModal