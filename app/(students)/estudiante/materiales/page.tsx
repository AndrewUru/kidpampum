"use client";

import { useState, useMemo, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Search,
  Music,
  Video,
  FileText,
  Lightbulb,
  Play,
  Filter,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { LEVEL_COLORS, LEVELS } from "@/constants";

interface Material {
  id: string;
  title: string;
  description: string;
  url: string;
  level: string;
  category: string;
}

const CATEGORY_CONFIG: Record<string, { icon: any, label: string, color: string, bg: string }> = {
  partitura: { icon: Music, label: 'Partitura', color: 'text-blue-700', bg: 'bg-blue-50' },
  video: { icon: Video, label: 'Video', color: 'text-red-700', bg: 'bg-red-50' },
  fichas: { icon: FileText, label: 'Fichas', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  cartas_ideas: { icon: Lightbulb, label: 'Ideas', color: 'text-amber-700', bg: 'bg-amber-50' },
  default: { icon: Play, label: 'Material', color: 'text-gray-700', bg: 'bg-gray-50' }
};

export default function BibliotecaPage() {
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  const [selectedLevel, setSelectedLevel] = useState<string>("todos");

  useEffect(() => {
    const fetchMateriales = async () => {
      setIsLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase
        .from('material')
        .select('id, title, description, url, level, category')
        .eq('is_active', true)
        .order('title', { ascending: true });

      if (error) {
        console.error("Error cargando materiales:", error.message);
      } else if (data) {
        setMateriales(data);
      }

      setIsLoading(false);
    };

    fetchMateriales();
  }, []);

  const filteredMateriales = useMemo(() => {
    return materiales.filter((material) => {
      const title = material.title || "";
      const category = material.category || "";
      const level = material.level || "";

      const matchSearch = title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === "todos" || category === selectedCategory;
      const matchLevel = selectedLevel === "todos" || level === selectedLevel;

      return matchSearch && matchCategory && matchLevel;
    });
  }, [materiales, searchTerm, selectedCategory, selectedLevel]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      <div>
        <h1 className="text-3xl font-black text-indigo-900">Biblioteca Musical 📚</h1>
        <p className="text-gray-500 mt-2 font-medium">
          Explora partituras, videos y juegos para practicar en casa.
        </p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">

        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 rounded-xl bg-gray-50 border-gray-200 focus:bg-white text-black"
          />
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1 md:w-48 shrink-0">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-12 pl-4 pr-10 appearance-none rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all cursor-pointer"
            >
              <option value="todos">Todas las categorías</option>
              <option value="partitura">Partituras</option>
              <option value="video">Videos</option>
              <option value="fichas">Fichas</option>
              <option value="cartas_ideas">Ideas para cartas</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative flex-1 md:w-48 shrink-0">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full h-12 pl-4 pr-10 appearance-none rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all cursor-pointer"
            >
              <option value="todos">Todos los niveles</option>
              {LEVELS.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
          <p className="text-indigo-900 font-bold">Cargando biblioteca...</p>
        </div>
      ) : filteredMateriales.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMateriales.map((material) => {
            const config = CATEGORY_CONFIG[material.category] || CATEGORY_CONFIG.default;
            const Icon = config.icon;

            // Peschiamo il colore del livello, se non c'è usiamo il default
            const levelColorClasses = LEVEL_COLORS[material.level] || LEVEL_COLORS.default;

            return (
              <div
                key={material.id}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full"
              >
                {/* Nuova Intestazione Card: Categoria (Sinistra) + Livello (Destra) */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg ${config.bg} ${config.color}`}>
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-bold">{config.label}</span>
                  </div>

                  <span className={`text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full font-bold ${levelColorClasses}`}>
                    {material.level}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight line-clamp-2">
                  {material.title}
                </h3>

                {material.description && (
                  <p className="text-sm font-medium text-gray-500 mb-5 line-clamp-2 flex-1">
                    {material.description}
                  </p>
                )}

                {!material.description && <div className="flex-1 mb-5" />}

                <a
                  href={material.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-gray-50 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 font-bold border border-transparent hover:border-indigo-100 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Abrir {config.label}
                </a>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-lg font-bold text-gray-700">No encontramos nada</h3>
          <p className="text-gray-500">Prueba buscando con otras palabras o cambiando los filtros.</p>
        </div>
      )}
    </div>
  );
}