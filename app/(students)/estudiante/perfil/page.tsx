"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Star,
  Music,
  Loader2,
  Calendar,
  Settings,
  BookOpen
} from "lucide-react";

interface ProfileData {
  name: string;
  surname: string;
  created_at: string;
  totalPoints: number;
  totalLessons: number;
}

export default function MiPerfilPage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('name, surname, created_at')
          .eq('id', user.id)
          .single();

        const { data: lessonsData } = await supabase
          .from('lesson_profiles')
          .select(`
            lesson (
              points
            )
          `)
          .eq('profile_id', user.id);

        let calculatedPoints = 0;
        let countedLessons = 0;

        if (lessonsData) {
          countedLessons = lessonsData.length;

          calculatedPoints = lessonsData.reduce((acc, curr) => {
            const lessonObj = Array.isArray(curr.lesson) ? curr.lesson[0] : curr.lesson;
            return acc + (lessonObj?.points || 0);
          }, 0);
        }

        if (profileData) {
          setProfile({
            name: profileData.name,
            surname: profileData.surname,
            created_at: profileData.created_at,
            totalPoints: calculatedPoints,
            totalLessons: countedLessons
          });
        }
      }

      setIsLoading(false);
    };

    fetchProfileData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
        <p className="text-indigo-900 font-bold">Cargando tu perfil...</p>
      </div>
    );
  }

  if (!profile) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-gray-400">No se encontró el perfil.</h2>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">

      {/* Header Profilo */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden relative">

        {/* Tasto Impostazioni Fluttuante */}
        <button className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-2.5 md:p-3 rounded-2xl transition-all z-20 group">
          <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* Banner Colorato */}
        <div className="h-32 md:h-40 bg-gradient-to-r from-indigo-500 to-purple-600 relative overflow-hidden">
          <Music className="absolute -top-4 -right-4 w-40 h-40 text-white/10 rotate-12" />
        </div>

        <div className="px-6 md:px-8 pb-8">
          {/* Struttura Riformattata: niente più margini negativi globali */}
          <div className="relative flex flex-col md:flex-row gap-4 md:gap-6 z-10">

            {/* Avatar (Margine negativo applicato SOLO a lui per farlo "galleggiare") */}
            <div className="mx-auto md:mx-0 w-28 h-28 md:w-32 md:h-32 bg-white rounded-3xl p-1.5 shadow-xl shrink-0 -mt-14 md:-mt-16">
              <div className="w-full h-full bg-indigo-100 rounded-[1.4rem] flex items-center justify-center border-2 border-indigo-50">
                <span className="text-4xl md:text-5xl font-black text-indigo-600 uppercase">
                  {profile.name?.[0]}{profile.surname?.[0]}
                </span>
              </div>
            </div>

            {/* Testo (Spinto leggermente in basso nel PC per stare tutto nel bianco) */}
            <div className="flex-1 space-y-2 text-center md:text-left mt-2 md:mt-3">
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
                {profile.name} {profile.surname}
              </h1>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start items-center">
                <span className="text-gray-500 text-xs md:text-sm font-bold flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  Músico desde {new Date(profile.created_at).getFullYear()}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Grid Statistiche */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">

        <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-3 md:mb-4">
            <Star className="w-6 h-6 md:w-8 md:h-8 text-orange-500 fill-orange-500" />
          </div>
          <span className="text-4xl md:text-5xl font-black text-gray-900">{profile.totalPoints}</span>
          <p className="text-gray-500 font-bold uppercase text-[10px] md:text-xs tracking-widest mt-2">
            Puntos Totales
          </p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-3 md:mb-4">
            <BookOpen className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
          </div>
          <span className="text-4xl md:text-5xl font-black text-gray-900">{profile.totalLessons}</span>
          <p className="text-gray-500 font-bold uppercase text-[10px] md:text-xs tracking-widest mt-2">
            Lecciones Completadas
          </p>
        </div>

      </div>

    </div>
  );
}