'use client'

import { useState } from 'react'
import Link from 'next/link'
import EnrollStudentModal from './EnrollStudentModal'

interface ClassDetailHeaderProps {
  classId: string
  className: string
  availableStudents: { id: string, name: string, surname: string }[]
}

const ClassDetailHeader = ({ classId, className, availableStudents }: ClassDetailHeaderProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="mb-6">
        <Link href="/admin/clases-grupales" className="text-teal-600 hover:text-teal-800 text-sm font-semibold flex items-center gap-1 mb-4">
          ← Volver a todas las clases
        </Link>
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{className}</h1>
            <p className="text-gray-600">Gestiona los alumnos de esta aula.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-md"
          >
            + Añadir Alumno
          </button>
        </div>
      </div>
      <EnrollStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        classId={classId}
        availableStudents={availableStudents}
      />
    </>
  )
}

export default ClassDetailHeader