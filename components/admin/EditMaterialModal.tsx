// File: components/admin/EditMaterialModal.tsx
'use client'

import { useState } from 'react'
import { editMaterialAction } from '@/app/actions/material'

interface EditMaterialModalProps {
  isOpen: boolean
  onClose: () => void
  material: any // Riceviamo l'intero oggetto materiale
}

const EditMaterialModal = ({ isOpen, onClose, material }: EditMaterialModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen || !material) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    try {
      const result = await editMaterialAction(material.id, formData)
      if (!result.success) throw new Error(result.error)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Error al guardar los cambios')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Editar Material Didáctico</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Título del Material</label>
            <input name="title" type="text" required defaultValue={material.title} placeholder="Ej. Partitura: Estrellita Dónde Estás"
                   className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
            <textarea name="description" required rows={3} defaultValue={material.description} placeholder="Breve explicación del contenido..."
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Enlace (URL)</label>
            <input name="url" type="url" required defaultValue={material.url} placeholder="https://ejemplo.com/archivo.pdf"
                   className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          </div>

          {/* I MENU A TENDINA CON DEFAULT VALUE */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Categoría</label>
              <select name="category" defaultValue={material.category || ""} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-black">
                <option value="">-- Sin categoría --</option>
                <option value="partitura">Partitura</option>
                <option value="video">Video</option>
                <option value="fichas">Fichas</option>
                <option value="cartas_ideas">Ideas Cartas KidPampum</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nivel</label>
              <select name="level" defaultValue={material.level || ""} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-black">
                <option value="">-- Todos --</option>
                <option value="Nota Curiosa">Nota Curiosa</option>
                <option value="Ritmo Saltarín">Ritmo Saltarín</option>
                <option value="Aventurero Musical">Aventurero Musical</option>
                <option value="Mago del Sonido">Mago del Sonido</option>
                <option value="Leyenda KidPampum">Leyenda KidPampum</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={loading}
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-50">
              {loading ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditMaterialModal