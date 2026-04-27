'use client'

import { useState } from 'react'
import AddClassroomModal from '../modals/AddClassroomModal'

const GroupClassHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clases Grupales</h1>
          <p className="text-gray-600">Organiza a tus alumnos en diferentes grupos o aulas.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-md"
        >
          + Nueva Clase
        </button>
      </div>
      <AddClassroomModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

export default GroupClassHeader