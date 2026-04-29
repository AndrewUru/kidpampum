'use client'

import { useState, useMemo } from 'react'
import MaterialActions from '@/components/admin/actions/MaterialActions'
import { Search, Filter, Layers } from 'lucide-react'
import { LEVELS, LEVEL_COLORS, MATERIAL_CATEGORIES } from '@/constants'

interface Material {
  id: string
  title: string
  description: string
  category: string
  level: string
  url: string
}

// Funzione helper per estrarre l'etichetta pulita dalla tua costante MATERIAL_CATEGORIES
const getCategoryLabel = (categoryKey: string) => {
  if (!categoryKey) return ''
  // Cerca l'oggetto che ha come chiave il "categoryKey" (es. "cartas_ideas")
  const found = MATERIAL_CATEGORIES.find(cat => Object.keys(cat)[0] === categoryKey)
  // Restituisce il valore (es. "Ideas para cartas")
  return found ? Object.values(found)[0] : categoryKey
}

export default function MaterialsTable({ initialMaterials }: { initialMaterials: Material[] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // Filtraggio triplo: Testo AND Livello AND Categoria
  const filteredMaterials = useMemo(() => {
    return initialMaterials.filter((material) => {
      const searchLower = searchTerm.toLowerCase()

      const matchesSearch =
        material.title?.toLowerCase().includes(searchLower) ||
        material.description?.toLowerCase().includes(searchLower)

      const matchesLevel = selectedLevel === '' || material.level === selectedLevel
      const matchesCategory = selectedCategory === '' || material.category === selectedCategory

      return matchesSearch && matchesLevel && matchesCategory
    })
  }, [searchTerm, selectedLevel, selectedCategory, initialMaterials])

  return (
    <div className="space-y-6 mt-6">

      {/* Filtri */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Ricerca Testo */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar material por título o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm transition-all"
          />
        </div>

        {/* Filtro Categoria */}
        <div className="relative w-full md:w-48">
          <Layers className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm transition-all appearance-none cursor-pointer"
          >
            <option value="">Todas las categorías</option>
            {MATERIAL_CATEGORIES.map((cat, idx) => {
              const value = Object.keys(cat)[0]
              const label = Object.values(cat)[0]
              return <option key={idx} value={value}>{label as string}</option>
            })}
          </select>
        </div>

        {/* Filtro Livello */}
        <div className="relative w-full md:w-56">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm transition-all appearance-none cursor-pointer"
          >
            <option value="">Todos los niveles</option>
            {LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabella Dati */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase w-1/2">Material</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Enlace</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Acciones</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
          {filteredMaterials.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
                {(searchTerm || selectedLevel || selectedCategory)
                  ? "No se encontraron materiales con estos filtros."
                  : "No hay materiales subidos aún. ¡Añade el primero!"}
              </td>
            </tr>
          ) : (
            filteredMaterials.map((material) => (
              <tr key={material.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="font-bold text-gray-800">{material.title}</div>

                    <div className="flex items-center gap-2">
                      {/* Badge Categoria elaborato dalla costante */}
                      {material.category && (
                        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200 whitespace-nowrap">
                            {getCategoryLabel(material.category)}
                          </span>
                      )}
                      {/* Badge Livello elaborato dalla costante LEVEL_COLORS (con fallback se mancante) */}
                      {material.level && (
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border whitespace-nowrap ${LEVEL_COLORS[material.level] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                            {material.level}
                          </span>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-2 mt-1">{material.description}</div>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={material.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Ver Enlace
                  </a>
                </td>
                <td className="px-6 py-4 text-center">
                  <MaterialActions material={material} />
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
    </div>
  )
}