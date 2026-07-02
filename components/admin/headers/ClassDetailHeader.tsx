'use client'

import { useState } from 'react'
import Link from 'next/link'
import EnrollStudentModal from '../modals/EnrollStudentModal'
import AssignGroupLessonModal from '../modals/AssignGroupLessonModal'

interface Lesson {
  id: string
  title: string
  points: number
  level: string
}

interface ClassDetailHeaderProps {
  classId: string
  className: string
  availableStudents: { id: string, name: string, surname: string }[]
  availableLessons: Lesson[]
}

const ClassDetailHeader = ({ classId, className, availableStudents, availableLessons }: ClassDetailHeaderProps) => {
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false)
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false)

  return (
    <>
      <div className="mb-6">
        <Link href="/admin/clases-grupales" className="text-teal-600 hover:text-teal-800 text-sm font-semibold flex items-center gap-1 mb-4">
          ← Volver a todas las clases
        </Link>
        <div className="flex justify-between items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{className}</h1>
            <p className="text-gray-600 mt-1">Gestiona los alumnos de esta aula.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsLessonModalOpen(true)}
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md"
            >
              ⭐ Dar Lección
            </button>
            <button
              onClick={() => setIsEnrollModalOpen(true)}
              className="bg-teal-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-md"
            >
              + Añadir Alumno
            </button>
          </div>
        </div>
      </div>

      <EnrollStudentModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        classId={classId}
        availableStudents={availableStudents}
      />

      <AssignGroupLessonModal
        isOpen={isLessonModalOpen}
        onClose={() => setIsLessonModalOpen(false)}
        classroomId={classId}
        availableLessons={availableLessons}
      />
    </>
  )
}

export default ClassDetailHeader