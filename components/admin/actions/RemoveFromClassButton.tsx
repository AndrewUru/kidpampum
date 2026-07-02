'use client'

import { useState, useTransition } from 'react'
import { UserMinus } from 'lucide-react'
import { removeStudentFromClassAction } from '@/actions/classEnrollment'

interface RemoveFromClassButtonProps {
  profileId: string
  classId: string
}

// Stesso meccanismo del bottone "Eliminar" in StudentActions: conferma inline
// (¿Quitar? Sí | No), poi hard delete dalla junction profiles_classroom.
const RemoveFromClassButton = ({ profileId, classId }: RemoveFromClassButtonProps) => {
  const [isPending, startTransition] = useTransition()
  const [isConfirming, setIsConfirming] = useState(false)

  const handleConfirm = () => {
    startTransition(async () => {
      const result = await removeStudentFromClassAction(profileId, classId)
      if (!result?.success) {
        alert(`Error al quitar: ${result?.error}`)
        setIsConfirming(false)
      }
      // In caso di successo il revalidatePath rigenera la tabella senza questo alunno.
    })
  }

  if (!isConfirming) {
    return (
      <button
        onClick={() => setIsConfirming(true)}
        className="inline-flex items-center gap-1.5 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg font-medium transition-colors text-sm border border-transparent hover:border-red-200"
        title="Quitar alumno de la clase"
      >
        <UserMinus className="w-4 h-4" />
        <span>Quitar</span>
      </button>
    )
  }

  return (
    <div className="inline-flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 shadow-sm animate-in fade-in zoom-in-95 duration-200">
      <span className="text-xs text-red-800 font-medium mr-1">¿Quitar?</span>
      <button
        onClick={handleConfirm}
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
  )
}

export default RemoveFromClassButton
