'use client'

import { useState } from 'react'
import AssignLessonModal from '../modals/AssignLessonModal'

interface StudentProfileHeaderProps {
  profileId: string
  studentName: string
  totalPoints: number
  availableLessons: { id: string, title: string, points: number, level: string }[]
}

const StudentProfileHeader = ({ profileId, studentName, totalPoints, availableLessons }: StudentProfileHeaderProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{studentName}</h1>
          <div className="mt-2 inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full font-bold shadow-sm">
            <span>⭐</span>
            {totalPoints} Puntos Acumulados
          </div>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md"
        >
          + Registrar Lección
        </button>
      </div>

      <AssignLessonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        profileId={profileId}
        availableLessons={availableLessons}
      />
    </>
  )
}

export default StudentProfileHeader