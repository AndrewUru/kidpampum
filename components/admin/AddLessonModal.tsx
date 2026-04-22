// File: components/admin/AddLessonModal.tsx
'use client'

import { useState } from 'react'
import { addLessonAction } from '@/app/actions/lesson'

interface AddLessonModalProps {
  isOpen: boolean
  onClose: () => void
}

const levelColors: Record<string, string> = {
  'Nota Curiosa': 'bg-green-100 text-green-700',
  'Ritmo Saltarín': 'bg-blue-100 text-blue-700',
  'Aventurero Musical': 'bg-purple-100 text-purple-700',
  'Mago del Sonido': 'bg-red-100 text-red-700',
  'Leyenda KidPampum': 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 text-yellow-900 font-bold shadow-sm',
}

const AddLessonModal = ({ isOpen, onClose }: AddLessonModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedLevel, setSelectedLevel] = useState('Nota Curiosa')

  const levels = [
    'Nota Curiosa',
    'Ritmo Saltarín',
    'Aventurero Musical',
    'Mago del Sonido',
    'Leyenda KidPampum'
  ]

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    // Assicuriamoci di inviare la stringa esatta dell'enum
    formData.set('level', selectedLevel)

    try {
      const result = await addLessonAction(formData)
      if (!result.success) throw new Error(result.error)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Error al guardar la lección')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Añadir Nueva Lección</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Título de la Lección</label>
            <input name="title" type="text" required placeholder="Ej. Escalas de Do Mayor"
                   className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
            <textarea name="description" required rows={3} placeholder="¿Qué aprenderán en esta actividad?"
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Puntos (XP)</label>
              <input name="points" type="number" required defaultValue={10} min={0}
                     className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nivel</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className={`w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 outline-none appearance-none transition-colors ${levelColors[selectedLevel]}`}
              >
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl} className="bg-white text-gray-900">
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50">
              Cancelar
            </button>
            <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 shadow-md disabled:opacity-50">
              {loading ? 'Creando...' : 'Guardar Lección'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddLessonModal