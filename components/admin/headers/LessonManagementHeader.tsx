'use client'

import { useState } from 'react'
import AddLessonModal from '../modals/AddLessonModal'

interface MaterialOption {
  id: string | number
  title: string
  category: string
}

const LessonManagementHeader = ({ availableMaterials }: { availableMaterials: MaterialOption[] }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Catálogo de Lecciones</h1>
          <p className="text-gray-600">Gestiona las actividades musicales, puntos y niveles de los niños.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md"
        >
          + Añadir Lección
        </button>
      </div>
      <AddLessonModal availableMaterials={availableMaterials} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

export default LessonManagementHeader