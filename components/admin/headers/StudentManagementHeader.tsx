'use client'

import { useState } from 'react'
import AddStudentModal from '../modals/AddStudentModal'

const StudentManagementHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Niños</h1>
          <p className="text-gray-600">Administra los perfiles, PINs e inscripciones.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md flex items-center gap-2"
        >
          <span>+</span> Añadir Niño
        </button>
      </div>

      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default StudentManagementHeader;