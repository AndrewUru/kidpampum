'use client'

import { useState, useMemo } from 'react'
import { enrollStudentAction } from '@/actions/classEnrollment'

interface Student {
  id: string
  name: string
  surname: string
}

interface EnrollStudentModalProps {
  isOpen: boolean
  onClose: () => void
  classId: string
  availableStudents: Student[]
}

const EnrollStudentModal = ({ isOpen, onClose, classId, availableStudents }: EnrollStudentModalProps) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  // 1. Ora lo stato è un ARRAY per gestire selezioni multiple
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])

  // Filtro ricerca in tempo reale
  const filteredStudents = useMemo(() => {
    return availableStudents.filter(student =>
      `${student.name} ${student.surname}`.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [availableStudents, searchTerm])

  if (!isOpen) return null

  // 2. Funzione per aggiungere/rimuovere l'ID dallo stato quando si clicca
  const toggleStudent = (studentId: string) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId) // Rimuove se c'è già
        : [...prev, studentId]                  // Aggiunge se non c'è
    )
  }

  const handleClose = () => {
    setSearchTerm('')
    setSelectedStudents([])
    setError(null)
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (selectedStudents.length === 0) {
      setError('Por favor, selecciona al menos un estudiante.')
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('classroomId', classId)
    // 3. Passiamo l'intero array trasformato in stringa JSON al backend
    formData.append('studentIds', JSON.stringify(selectedStudents))

    try {
      const result = await enrollStudentAction(formData)
      if (!result.success) throw new Error(result.error)
      handleClose()
    } catch (err: any) {
      setError(err.message || 'Error al añadir estudiantes')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Añadir Alumnos al Aula</h2>
          <button type="button" onClick={handleClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <div className="flex justify-between items-end mb-1">
              <label className="block text-sm font-semibold text-gray-700">Buscar Estudiante</label>
              <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">
                {selectedStudents.length} seleccionados
              </span>
            </div>

            <input
              type="text"
              placeholder="Escribe el nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition-all mb-3 bg-gray-50"
            />

            <div className="border border-gray-200 rounded-xl h-48 overflow-y-auto bg-white">
              {filteredStudents.length === 0 ? (
                <div className="p-4 text-center text-gray-400 text-sm">No se encontraron estudiantes.</div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredStudents.map((student) => {
                    const isSelected = selectedStudents.includes(student.id);
                    return (
                      <label
                        key={student.id}
                        className={`flex items-center p-3 cursor-pointer transition-colors ${isSelected ? 'bg-teal-50/50' : 'hover:bg-gray-50'}`}
                      >
                        <input
                          type="checkbox" // Cambiato da radio a checkbox!
                          checked={isSelected}
                          onChange={() => toggleStudent(student.id)}
                          className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" // Aggiunto rounded
                        />
                        <span className={`ml-3 font-medium transition-colors ${isSelected ? 'text-teal-900' : 'text-gray-700'}`}>
                          {student.name} {student.surname}
                        </span>
                      </label>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={handleClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading || selectedStudents.length === 0}
              className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors shadow-md disabled:opacity-50"
            >
              {loading
                ? 'Añadiendo...'
                : selectedStudents.length > 1
                  ? `Añadir ${selectedStudents.length} Alumnos`
                  : 'Añadir al Grupo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EnrollStudentModal