"use client";

import { useState, useMemo, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Search,
  BookOpen,
  Star,
  Calendar,
  ChevronRight,
  Filter,
  Loader2,
  ExternalLink,
  Music
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { LEVEL_COLORS, LEVELS } from "@/constants"; // Assumendo che tu le abbia messe qui

// Tipi per i dati
interface Material {
  id: string;
  title: string;
  url: string;
  category: string;
}

interface Lesson {
  id: string;
  title: string;
  description: string;
  level: string;
  points: number;
  count: number; // Quante volte è stata fatta
  materials: Material[];
}

const MisLeccionesPage = () => {
  const [lecciones, setLecciones] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("todos");

  useEffect(() => {
    const fetchLeccionesData = async () => {
      setIsLoading(true);
      const supabase = createClient();

      // 1. Prendiamo l'ID dell'utente loggato
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 2. Query complessa per prendere lezioni e materiali associati
      // Prendiamo le relazioni dalla tabella pivot lesson_profiles
      const { data: profilesData, error: profilesError } = await supabase
        .from('lesson_profiles')
        .select(`
          lesson_id,
          lesson:lesson_id (
            id, title, description, level, points,
            lesson_material (
              material:material_id (
                id, title, url, category
              )
            )
          )
        `)
        .eq('profile_id', user.id)
        .order('completed_at', {'ascending': false});

      if (profilesError) {
        console.error("Error:", profilesError.message);
      } else if (profilesData) {
        // 3. Trasformiamo i dati per raggrupparli (contando le ripetizioni)
        const lessonMap = new Map<string, Lesson>();

        profilesData.forEach((item: any) => {
          const l = item.lesson;
          if (!l) return;

          if (lessonMap.has(l.id)) {
            // Se esiste già, aumentiamo solo il contatore
            const existing = lessonMap.get(l.id)!;
            lessonMap.set(l.id, { ...existing, count: existing.count + 1 });
          } else {
            // Altrimenti creiamo la voce con i materiali
            const materials = l.lesson_material?.map((lm: any) => lm.material).filter(Boolean) || [];
            lessonMap.set(l.id, {
              id: l.id,
              title: l.title,
              description: l.description,
              level: l.level,
              points: l.points,
              count: 1,
              materials: materials
            });
          }
        });

        setLecciones(Array.from(lessonMap.values()));
      }

      setIsLoading(false);
    };

    fetchLeccionesData();
  }, []);

  // Filtri
  const filteredLecciones = useMemo(() => {
    return lecciones.filter((l) => {
      const matchSearch = l.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchLevel = selectedLevel === "todos" || l.level === selectedLevel;
      return matchSearch && matchLevel;
    });
  }, [lecciones, searchTerm, selectedLevel]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      <div>
        <h1 className="text-3xl font-black text-indigo-900">Mis Lecciones 🎹</h1>
        <p className="text-gray-500 mt-2 font-medium">
          Repasa lo que has aprendido con Fredy y consulta tu material.
        </p>
      </div>

      {/* Filtri */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar lección..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 rounded-xl bg-gray-50 border-gray-200 text-black"
          />
        </div>
        <div className="relative md:w-64">
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full h-12 pl-4 pr-10 appearance-none rounded-xl bg-gray-50 border border-gray-200 text-gray-600 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="todos">Todos los niveles</option>
            {LEVELS.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
          <p className="text-indigo-900 font-bold">Abriendo tu cuaderno...</p>
        </div>
      ) : filteredLecciones.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {filteredLecciones.map((lesson) => (
            <div key={lesson.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">

              {/* Parte Sinistra: Info Lezione */}
              <div className="p-6 md:w-2/3 border-b md:border-b-0 md:border-r border-gray-100">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full font-bold ${LEVEL_COLORS[lesson.level] || LEVEL_COLORS.default}`}>
                    {lesson.level}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-3 py-1.5 rounded-full text-[10px] font-black uppercase">
                    <Star className="w-3 h-3 fill-current" />
                    {lesson.points} Puntos
                  </div>
                  <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full text-[10px] font-black uppercase">
                    <Calendar className="w-3 h-3" />
                    Recibida {lesson.count} {lesson.count === 1 ? 'vez' : 'veces'}
                  </div>
                </div>

                <h3 className="text-2xl font-black text-gray-800 mb-2">{lesson.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{lesson.description}</p>
              </div>

              {/* Parte Destra: Materiale Associato */}
              <div className="p-6 md:w-1/3 bg-gray-50/50">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Music className="w-4 h-4" /> Material Recomendado
                </h4>

                {lesson.materials.length > 0 ? (
                  <div className="space-y-2">
                    {lesson.materials.map((mat) => (
                      <a
                        key={mat.id}
                        href={mat.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-sm transition-all group"
                      >
                        <span className="text-sm font-bold text-gray-700 group-hover:text-indigo-600 truncate mr-2">
                          {mat.title}
                        </span>
                        <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 shrink-0" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm italic text-gray-400">No hay material específico para questa lezione.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed">
          <h3 className="text-lg font-bold text-gray-700">Aún no hay lecciones</h3>
          <p className="text-gray-500">Cuando Fredy te asigne una clase, aparecerá aquí.</p>
        </div>
      )}
    </div>
  );
}

export default MisLeccionesPage