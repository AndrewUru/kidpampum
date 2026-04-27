'use client'

import { useState } from 'react'
import AddMaterialModal from '../modals/AddMaterialModal'

const MaterialManagementHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Material Didáctico</h1>
          <p className="text-gray-600">Añade partituras, videos y recursos para los alumnos.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md"
        >
          + Añadir Material
        </button>
      </div>
      <AddMaterialModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

export default MaterialManagementHeader