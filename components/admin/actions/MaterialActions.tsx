// File: components/admin/MaterialActions.tsx
'use client'

import { useState, useTransition } from 'react'
import { archiveMaterialAction } from '@/actions/material'
import EditMaterialModal from '@/components/admin/modals/EditMaterialModal' // <-- Importa il modale

interface MaterialActionsProps {
  material: any // <-- Ora riceviamo l'intero materiale, non solo l'ID
}

const MaterialActions = ({ material }: MaterialActionsProps) => {
  const [isPending, startTransition] = useTransition()
  const [isConfirming, setIsConfirming] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false) // <-- Stato per il modale

  const handleDeleteConfirm = () => {
    startTransition(async () => {
      const result = await archiveMaterialAction(material.id)
      if (!result?.success) {
        alert(`Error al eliminar: ${result?.error}`)
        setIsConfirming(false)
      }
    })
  }

  return (
    <>
      <div className="flex items-center justify-center gap-3 h-8">
        {!isConfirming ? (
          <>
            <button
              onClick={() => setIsEditModalOpen(true)} // <-- Apriamo il modale
              className="text-gray-400 hover:text-indigo-600 px-2 font-medium transition-colors"
            >
              Editar
            </button>

            <button
              onClick={() => setIsConfirming(true)}
              className="text-gray-400 hover:text-red-600 px-2 font-medium transition-colors"
            >
              Borrar
            </button>
          </>
        ) : (
          <div className="flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 shadow-sm animate-in fade-in zoom-in-95 duration-200">
            <span className="text-xs text-red-800 font-medium mr-1">¿Seguro?</span>
            <button
              onClick={handleDeleteConfirm}
              disabled={isPending}
              className="text-red-600 hover:text-red-800 text-sm font-bold disabled:opacity-50 transition-colors"
            >
              {isPending ? '...' : 'Sí'}
            </button>
            <span className="text-red-200">|</span>
            <button
              onClick={() => setIsConfirming(false)}
              disabled={isPending}
              className="text-gray-600 hover:text-gray-800 text-sm font-semibold disabled:opacity-50 transition-colors"
            >
              No
            </button>
          </div>
        )}
      </div>

      {/* Renderizziamo il modale passandogli i dati necessari */}
      <EditMaterialModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        material={material}
      />
    </>
  )
}

export default MaterialActions