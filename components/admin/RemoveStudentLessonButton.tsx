// File: components/admin/RemoveStudentLessonButton.tsx
'use client'

import { useState, useTransition } from 'react'
import { removeStudentLessonAction } from '@/app/actions/student'
import { Trash2, X, Check } from 'lucide-react'

interface RemoveStudentLessonButtonProps {
  lessonProfileId: string
  studentId: string
}

const RemoveStudentLessonButton = ({ lessonProfileId, studentId }: RemoveStudentLessonButtonProps) => {
  const [isPending, startTransition] = useTransition()
  const [isConfirming, setIsConfirming] = useState(false)

  const handleDeleteConfirm = () => {
    startTransition(async () => {
      const result = await removeStudentLessonAction(lessonProfileId, studentId)
      if (!result?.success) {
        alert(`Error: ${result?.error}`)
        setIsConfirming(false)
      }
    })
  }

  return (
    <div className="flex items-center justify-end w-20 ml-auto h-8">
      {!isConfirming ? (
        <button
          onClick={() => setIsConfirming(true)}
          className="text-gray-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ) : (
        <div className="flex items-center gap-1 bg-gray-200 rounded-lg p-0.5 shadow-sm animate-in fade-in zoom-in-95 duration-200">
          <button
            onClick={handleDeleteConfirm}
            disabled={isPending}
            className="text-green-600 hover:bg-green-200 p-1 rounded-md transition-colors"
            title="Confirmar"
          >
            {isPending ? <span className="text-[10px] px-1">...</span> : <Check className="w-4 h-4" />}
          </button>

          <div className="w-[1px] h-3 bg-gray-400/50"></div>

          <button
            onClick={() => setIsConfirming(false)}
            disabled={isPending}
            className="text-red-600 hover:bg-red-200 p-1 rounded-md transition-colors"
            title="Cancelar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}

export default RemoveStudentLessonButton