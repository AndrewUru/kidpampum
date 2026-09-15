import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Star, Music, Calendar, BookOpen, Medal, Loader2 } from "lucide-react";
import { redirect } from "next/navigation";

const ProfileContent = async ({ idPromise }: { idPromise: Promise<{ id: string }> })=> {
  const { id } = await idPromise;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth/login');

  const { data: viewerProfile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (user.id !== id && viewerProfile?.role !== 'teacher') {
    redirect('/estudiante');
  }

  // 1. Recupero dati profilo
  const { data: profile } = await supabase
    .from('profiles')
    .select('name, surname, created_at')
    .eq('id', id)
    .single();

  if (!profile) return <div className="text-center py-20 font-bold text-gray-500">Perfil no encontrado</div>;

  // 2. Recupero lezioni per calcolare i punti
  const { data: lessonsData } = await supabase
    .from('lesson_profiles')
    .select('lesson(points)')
    .eq('profile_id', id);

  const totalPoints = lessonsData?.reduce((acc, curr) => {
    const lesson = curr.lesson as { points?: number } | { points?: number }[] | null;
    const lessonObj = Array.isArray(lesson) ? lesson[0] : lesson;
    return acc + (lessonObj?.points || 0);
  }, 0) || 0;

  const totalLessons = lessonsData?.length || 0;

  return (
    <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl shadow-indigo-100 overflow-hidden border border-gray-100 relative">
      {/* Banner */}
      <div className="h-40 bg-gradient-to-br from-indigo-600 to-purple-700 relative overflow-hidden">
        <Music className="absolute -top-6 -right-6 w-40 h-40 text-white/10 rotate-12" />
      </div>

      {/* Avatar */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2">
        <div className="w-32 h-32 bg-white rounded-[2rem] p-1.5 shadow-xl">
          <div className="w-full h-full bg-indigo-50 rounded-[1.8rem] flex items-center justify-center border-2 border-indigo-100">
            <span className="text-5xl font-black text-indigo-600 uppercase">
              {profile.name[0]}{profile.surname[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Info Studente */}
      <div className="pt-20 pb-10 px-8 text-center">
        <h1 className="text-3xl font-black text-gray-900 leading-tight">
          {profile.name} <br /> {profile.surname}
        </h1>

        <div className="flex justify-center mt-4">
          <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-bold border border-indigo-100">
            <Calendar className="w-4 h-4" />
            Músico desde {new Date(profile.created_at).getFullYear()}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mt-10">
          <div className="bg-orange-50 p-5 rounded-3xl border border-orange-100">
            <Star className="w-8 h-8 text-orange-500 fill-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-black text-gray-900">{totalPoints}</div>
            <div className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">Sonrisas</div>
          </div>

          <div className="bg-blue-50 p-5 rounded-3xl border border-blue-100">
            <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-black text-gray-900">{totalLessons}</div>
            <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Lecciones</div>
          </div>
        </div>

        {/* Call to Action Badge */}
        <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center justify-center gap-2">
            <Medal className="w-4 h-4" /> KidPampum Academy Student
          </p>
        </div>
      </div>
    </div>
  );
}

// 2. LA PAGINA PRINCIPALE (SHELL)
const ProfilePage = ({ params }: { params: Promise<{ id: string }> })=> {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
          <p className="text-indigo-900 font-bold animate-pulse">Cargando perfil musical...</p>
        </div>
      }>
        <ProfileContent idPromise={params} />
      </Suspense>
      <p className="mt-8 text-gray-400 text-sm font-medium">kidpampum.com</p>
    </div>
  );
}

export default ProfilePage
