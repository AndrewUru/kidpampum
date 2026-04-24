// File: components/admin/AddLessonModal.tsx
'use client'

import { useState } from 'react'
import { addLessonAction } from '@/app/actions/lesson'

interface MaterialOption {
  id: string | number
  title: string
  category: string
}

interface AddLessonModalProps {
  isOpen: boolean
  onClose: () => void
  availableMaterials: MaterialOption[]
}

const levelColors: Record<string, string> = {
  'Nota Curiosa': 'bg-green-100 text-green-700',
  'Ritmo Saltarín': 'bg-blue-100 text-blue-700',
  'Aventurero Musical': 'bg-purple-100 text-purple-700',
  'Mago del Sonido': 'bg-red-100 text-red-700',
  'Leyenda KidPampum': 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 text-yellow-900 font-bold shadow-sm',
}

const AddLessonModal = ({ isOpen, onClose, availableMaterials }: AddLessonModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedLevel, setSelectedLevel] = useState('Nota Curiosa')

  // NUOVI STATI PER RICERCA E SELEZIONE
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMaterials, setSelectedMaterials] = useState<Set<string | number>>(new Set())

  const levels = [
    'Nota Curiosa',
    'Ritmo Saltarín',
    'Aventurero Musical',
    'Mago del Sonido',
    'Leyenda KidPampum'
  ]

  if (!isOpen) return null

  // Gestione della chiusura per resettare i campi
  const handleClose = () => {
    setSearchTerm('')
    setSelectedMaterials(new Set())
    setError(null)
    onClose()
  }

  // Gestione del click sulle singole checkbox
  const toggleMaterial = (id: string | number) => {
    const newSelected = new Set(selectedMaterials)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedMaterials(newSelected)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    formData.set('level', selectedLevel)

    try {
      const result = await addLessonAction(formData)
      if (!result.success) throw new Error(result.error)
      handleClose()
    } catch (err: any) {
      setError(err.message || 'Error al guardar la lección')
    } finally {
      setLoading(false)
    }
  }

  // LOGICA DI FILTRAGGIO E ORDINAMENTO
  const filteredAndSortedMaterials = availableMaterials
    .filter(mat => {
      // Mostriamo il materiale se:
      // 1. Corrisponde alla ricerca testuale
      // 2. OPPURE è attualmente selezionato (così non sparisce mai dal DOM se c'è la spunta)
      const matchesSearch =
        mat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (mat.category && mat.category.toLowerCase().includes(searchTerm.toLowerCase()))
      const isSelected = selectedMaterials.has(mat.id)

      return matchesSearch || isSelected
    })
    .sort((a, b) => {
      // Ordiniamo la lista per mettere sempre in cima quelli selezionati
      const aSelected = selectedMaterials.has(a.id)
      const bSelected = selectedMaterials.has(b.id)
      if (aSelected && !bSelected) return -1
      if (!aSelected && bSelected) return 1
      return 0
    })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
          <h2 className="text-xl font-bold text-gray-800">Añadir Nueva Lección</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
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

          {/* ZONA MATERIALI CON RICERCA E SCROLL */}
          <div>
            <div className="flex justify-between items-end mb-1">
              <label className="block text-sm font-semibold text-gray-700">Material de apoyo (Opcional)</label>
              {selectedMaterials.size > 0 && (
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {selectedMaterials.size} seleccionado(s)
                </span>
              )}
            </div>

            {/* Input di ricerca */}
            <input
              type="text"
              placeholder="🔍 Buscar por título o categoría..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full mb-2 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />

            <div className="max-h-36 overflow-y-auto border border-gray-200 rounded-xl p-3 bg-gray-50 flex flex-col gap-2 relative">
              {filteredAndSortedMaterials.length === 0 ? (
                <span className="text-xs text-gray-500 italic text-center py-2">No se encontraron materiales...</span>
              ) : (
                filteredAndSortedMaterials.map((mat) => {
                  const isChecked = selectedMaterials.has(mat.id)
                  return (
                    <label
                      key={mat.id}
                      className={`flex items-start gap-2 text-sm text-gray-700 cursor-pointer p-1.5 rounded-lg transition-colors ${
                        isChecked ? 'bg-blue-50 border border-blue-100' : 'hover:bg-gray-100 border border-transparent'
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="materials"
                        value={mat.id}
                        checked={isChecked}
                        onChange={() => toggleMaterial(mat.id)}
                        className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer w-4 h-4"
                      />
                      <div className="flex flex-col">
                        <span className={`font-medium ${isChecked ? 'text-blue-900' : ''}`}>
                          {mat.title}
                        </span>
                        {mat.category && (
                          <span className="text-[10px] uppercase text-gray-400 font-bold">
                            {mat.category.replace('_', ' ')}
                          </span>
                        )}
                      </div>
                    </label>
                  )
                })
              )}
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={handleClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50">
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