'use client'

import { useState, useMemo } from 'react'
import { enrollStudentAction } from '@/app/actions/classEnrollment'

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
  const [selectedStudent, setSelectedStudent] = useState<string>('')

  // Filtramos la lista de estudiantes en tiempo real según el buscador
  const filteredStudents = useMemo(() => {
    return availableStudents.filter(student =>
      `${student.name} ${student.surname}`.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [availableStudents, searchTerm])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!selectedStudent) {
      setError('Por favor, selecciona un estudiante.')
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('classroomId', classId)
    formData.append('studentId', selectedStudent)

    try {
      const result = await enrollStudentAction(formData)
      if (!result.success) throw new Error(result.error)
      onClose()
      setSearchTerm('')
      setSelectedStudent('')
    } catch (err: any) {
      setError(err.message || 'Error al añadir el estudiante')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Añadir Alumno al Aula</h2>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Buscar Estudiante</label>
            <input
              type="text"
              placeholder="Escribe el nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition-all mb-3 bg-gray-50"
            />

            <div className="border border-gray-200 rounded-xl h-48 overflow-y-auto bg-white">
              {filteredStudents.length === 0 ? (
                <div className="p-4 text-center text-gray-400 text-sm">No se encontraron estudiantes.</div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredStudents.map((student) => (
                    <label key={student.id} className={`flex items-center p-3 cursor-pointer transition-colors ${selectedStudent === student.id ? 'bg-teal-50' : 'hover:bg-gray-50'}`}>
                      <input
                        type="radio"
                        name="student"
                        value={student.id}
                        checked={selectedStudent === student.id}
                        onChange={() => setSelectedStudent(student.id)}
                        className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                      />
                      <span className="ml-3 font-medium text-gray-700">
                        {student.name} {student.surname}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={loading || !selectedStudent}
                    className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors shadow-md disabled:opacity-50">
              {loading ? 'Añadiendo...' : 'Añadir al Grupo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EnrollStudentModal