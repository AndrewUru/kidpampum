import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Star, BookOpen, Award, ChevronRight, Sparkles, Music, PlayCircle, Library, ExternalLink } from "lucide-react";
import Link from "next/link";
import { LEVEL_COLORS } from "@/constants";

// 1. SISTEMA DI LIVELLI E PUNTI (Facile da modificare in futuro)
const LEVEL_THRESHOLDS = [
  { level: 'Nota Curiosa', minPoints: 0 },
  { level: 'Ritmo Saltarín', minPoints: 100 },
  { level: 'Melodía Mágica', minPoints: 300 },
  { level: 'Maestro del Teclado', minPoints: 600 },
];

const getLevelInfo = (totalPoints: number) => {
  // Troviamo il livello attuale
  let current = LEVEL_THRESHOLDS[0];
  let next = LEVEL_THRESHOLDS[1];

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalPoints >= LEVEL_THRESHOLDS[i].minPoints) {
      current = LEVEL_THRESHOLDS[i];
      next = LEVEL_THRESHOLDS[i + 1] || null; // Se è null, ha raggiunto il livello massimo
    }
  }

  // Calcoliamo la percentuale per la barra di progresso
  let progress = 100;
  let pointsNeeded = 0;
  if (next) {
    const pointsInCurrentLevel = totalPoints - current.minPoints;
    const pointsRequiredForNext = next.minPoints - current.minPoints;
    progress = Math.min(100, Math.round((pointsInCurrentLevel / pointsRequiredForNext) * 100));
    pointsNeeded = next.minPoints - totalPoints;
  }

  return { currentLevel: current.level, nextLevel: next?.level, progress, pointsNeeded };
};


// 2. DATA FETCHER
const StudentDashboardData = async () => {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  // Assicuriamoci di prendere il nome reale del bambino
  const { data: profile } = await supabase
    .from('profiles')
    .select('name')
    .eq('id', user.id)
    .single();

  const { data: history } = await supabase
    .from('lesson_profiles')
    .select(`
      completed_at,
      lesson:lesson_id (id, title, level, points)
    `)
    .eq('profile_id', user.id)
    .order('completed_at', { ascending: false });

  // Calcoli Punti e Livello
  const totalLessons = history?.length || 0;
  const totalPoints = history?.reduce((acc, curr) => {
    // @ts-ignore
    return acc + (curr.lesson?.points || 0);
  }, 0) || 0;

  // Estraiamo le info del livello in base ai punti totali!
  const { currentLevel, nextLevel, progress, pointsNeeded } = getLevelInfo(totalPoints);

  // @ts-ignore
  const recentLessons = history?.slice(0, 3).map(h => h.lesson).filter(Boolean) || [];

  // 3. NUOVO: Recuperiamo i materiali consigliati per il suo livello
  // (Assicurati che la tabella 'material' abbia una colonna 'level' o usa 'category')
  const { data: recommendedMaterials } = await supabase
    .from('material')
    .select('id, title, url, category')
    .eq('is_active', true)
    // .eq('level', currentLevel) // Decommenta questo se hai aggiunto la colonna 'level' nei materiali
    .limit(3);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      {/* HEADER BENTORNATO CON NOME REALE */}
      <div>
        <h1 className="text-3xl font-black text-indigo-900">
          ¡Hola, {profile?.name}! 👋
        </h1>
        <p className="text-gray-500 mt-2 font-medium">
          ¿Listo para seguir haciendo música hoy?
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Card Punti */}
        <div className="bg-white rounded-3xl p-6 border border-amber-100 shadow-sm flex items-center gap-5 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-amber-50 rounded-full opacity-50"></div>
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-500 flex items-center justify-center shrink-0 z-10">
            <Star className="w-7 h-7 fill-current" />
          </div>
          <div className="z-10">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Mis Sonrisas</p>
            <p className="text-3xl font-black text-gray-900">{totalPoints}</p>
          </div>
        </div>

        {/* Card Lezioni */}
        <div className="bg-white rounded-3xl p-6 border border-indigo-100 shadow-sm flex items-center gap-5 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-indigo-50 rounded-full opacity-50"></div>
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 z-10">
            <BookOpen className="w-7 h-7" />
          </div>
          <div className="z-10">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Clases</p>
            <p className="text-3xl font-black text-gray-900">{totalLessons}</p>
          </div>
        </div>

        {/* Card Livello con BARRA DI PROGRESSO */}
        <div className="bg-white rounded-3xl p-6 border border-teal-100 shadow-sm relative overflow-hidden flex flex-col justify-center">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-teal-50 rounded-full opacity-50"></div>

          <div className="flex items-center gap-4 mb-3 z-10">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nivel Actual</p>
              <p className="text-lg font-black text-gray-900 truncate leading-tight">{currentLevel}</p>
            </div>
          </div>

          {/* Barra di Progresso */}
          {nextLevel && (
            <div className="z-10 mt-1">
              <div className="w-full bg-gray-100 rounded-full h-2.5 mb-1.5 overflow-hidden">
                <div
                  className="bg-teal-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-[11px] font-bold text-teal-600 text-right">
                ¡Faltan {pointsNeeded} pts para {nextLevel}!
              </p>
            </div>
          )}
        </div>

      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Ultime Lezioni (Occupa 2 colonne) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-indigo-500" />
                Aventuras Recientes
              </h3>
              <Link href="/mis-lecciones" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                Ver mi cuaderno
              </Link>
            </div>

            <div className="divide-y divide-gray-50">
              {recentLessons.length === 0 ? (
                <div className="p-10 text-center flex flex-col items-center">
                  <Music className="w-12 h-12 text-gray-200 mb-3" />
                  <p className="text-gray-500 font-medium">Aún no tienes lecciones.</p>
                </div>
              ) : (
                recentLessons.map((lesson: any, i: number) => (
                  <Link href="/mis-lecciones" key={i} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors group block">
                    <div className="flex-1 min-w-0 pr-4">
                      <h4 className="font-black text-gray-800 text-lg truncate group-hover:text-indigo-600 transition-colors">
                        {lesson.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                          <Star className="w-3 h-3 fill-current" /> {lesson.points}
                        </span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shrink-0">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Box Motivazionale (Occupa 1 colonna) */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-md relative overflow-hidden h-full min-h-[250px] flex flex-col justify-center">
            <Sparkles className="absolute top-4 right-4 w-16 h-16 text-white/10" />
            <Music className="absolute -bottom-4 -left-4 w-24 h-24 text-white/10" />

            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border border-white/30">
                <span className="text-3xl">🐸</span>
              </div>
              <h3 className="text-xl font-black mb-2">¡Fredy dice!</h3>
              <p className="text-indigo-100 font-medium leading-relaxed">
                "La magia no está en las manos, ¡está en la práctica! Toca un ratito cada día y verás cómo tus dedos vuelan."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SEZIONE MATERIALE CONSIGLIATO */}
      <div>
        <h3 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
          <Library className="w-6 h-6 text-indigo-500" />
          Material para tu nivel ({currentLevel})
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {!recommendedMaterials || recommendedMaterials.length === 0 ? (
            <div className="col-span-full p-6 text-center bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500">Pronto añadiremos partituras para tu nivel.</p>
            </div>
          ) : (
            recommendedMaterials.map((mat) => (
              <a
                key={mat.id}
                href={mat.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                    {mat.category || 'Material'}
                  </span>
                  <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 transition-colors" />
                </div>
                <h4 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors mt-auto">
                  {mat.title}
                </h4>
              </a>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default function StudentDashboardPage() {
  return (
    <Suspense fallback={
      <div className="animate-pulse space-y-8">
        <div className="h-20 bg-gray-200 rounded-xl w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-200 rounded-3xl w-full"></div>)}
        </div>
      </div>
    }>
      <StudentDashboardData />
    </Suspense>
  );
}