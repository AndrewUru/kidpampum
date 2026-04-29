'use client'

import { useState, useEffect } from 'react'
import { Edit3, CheckCircle2 } from 'lucide-react'

export default function QuickNotes() {
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)

  // Carica le note salvate al montaggio del componente
  useEffect(() => {
    const savedNotes = localStorage.getItem('admin_quick_notes')
    if (savedNotes) setNotes(savedNotes)
  }, [])

  // Salva le note nel localStorage ogni volta che cambiano
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setNotes(value)
    localStorage.setItem('admin_quick_notes', value)

    // Mostra un piccolo feedback di salvataggio
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <Edit3 className="w-4 h-4 text-amber-500" />
          Notas Rápidas
        </h3>
        {saved && (
          <span className="text-xs font-medium text-green-600 flex items-center gap-1 animate-pulse">
            <CheckCircle2 className="w-3 h-3" />
            Guardado
          </span>
        )}
      </div>
      <div className="p-4 flex-1">
        <textarea
          value={notes}
          onChange={handleChange}
          placeholder="Escribe aquí tus ideas, recordatorios o tareas pendientes... (Se guarda automáticamente)"
          className="w-full h-full min-h-[200px] resize-none outline-none text-gray-700 text-sm bg-transparent placeholder:text-gray-300"
        />
      </div>
    </div>
  )
}