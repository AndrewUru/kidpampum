'use client'

import { useState, useTransition } from 'react'
import { deleteStudentAction } from '@/actions/student'
import QrCodeModal from '../QrCodeModal'
import EditStudentModal from '../modals/EditStudentModal' // <-- Importalo

interface StudentActionsProps {
  id: string
  name: string
  surname: string
  // birthDate?: string // Se lo usi, aggiungilo qui
}

const StudentActions = ({ id, name, surname }: StudentActionsProps) => {
  const [isPending, startTransition] = useTransition()
  const [isConfirming, setIsConfirming] = useState(false)

  // Stati per i modali
  const [isQRModalOpen, setIsQRModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false) // <-- Nuovo stato

  const handleDeleteConfirm = () => {
    startTransition(async () => {
      const result = await deleteStudentAction(id)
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
              onClick={() => setIsEditModalOpen(true)} // <-- Apri il modale di modifica
              className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors"
            >
              Editar
            </button>

            <button
              onClick={() => setIsQRModalOpen(true)}
              className="text-orange-600 hover:text-orange-800 text-sm font-semibold transition-colors"
            >
              Generar QR
            </button>

            <button
              onClick={() => setIsConfirming(true)}
              className="text-red-600 hover:text-red-800 text-sm font-semibold transition-colors"
            >
              Eliminar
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

      <QrCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        studentId={id}
        studentName={name}
        studentSurname={surname}
      />

      {/* Renderizziamo il modale di edit */}
      <EditStudentModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        student={{ id, name, surname }}
      />
    </>
  )
}

export default StudentActions