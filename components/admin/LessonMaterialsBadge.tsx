'use client'

import { useState } from 'react'
import Link from "next/link";

interface Material {
  id: string | number
  title: string
  category: string
  url: string
}

interface Props {
  materials: Material[]
}

const LessonMaterialsBadge = ({ materials }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const materialsCount = materials.length

  if (materialsCount === 0) {
    return <span className="text-xs text-gray-400 italic font-medium">Sin material</span>
  }

  return (
    <>
      {/* Il Badge ora è un bottone cliccabile */}
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-bold border border-indigo-200 hover:bg-indigo-100 hover:scale-105 transition-all shadow-sm"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
        </svg>
        {materialsCount} {materialsCount === 1 ? 'Archivo' : 'Archivos'}
      </button>

      {/* Il Mini-Modale con il design dei file */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)} // Cliccando fuori si chiude
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col transform transition-all"
            onClick={e => e.stopPropagation()} // Evita che il click dentro il modale lo chiuda
          >
            <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/80">
              <h3 className="text-lg font-bold text-gray-800">Archivos adjuntos</h3>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-red-500 bg-white rounded-full p-1 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-3 max-h-64 overflow-y-auto flex flex-col gap-2">
              {materials.map((mat) => (
                <Link href={mat.url} key={mat.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 group">
                  {/* Icona del file */}
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-500 shrink-0 group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  {/* Dettagli */}
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800 line-clamp-1">{mat.title}</span>
                    {/* CONTROLLO AGGIUNTO QUI: Mostriamo la categoria solo se esiste, altrimenti mostriamo 'GENERAL' o nulla */}
                    {mat.category ? (
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          {mat.category.replace('_', ' ')}
                        </span>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          GENERAL
                        </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default LessonMaterialsBadge