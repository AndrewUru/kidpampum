import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import QuickNotes from '@/components/admin/QuickNotes'
import { Users, School, BookOpen, ChevronRight } from 'lucide-react'
import Link from 'next/link'

// DATA FETCHER
const DashboardData = async () => {
  const supabase = await createClient()

  // 1. Fetch dei conteggi (Statistiche veloci)
  const [{ count: studentCount }, { count: classCount }, { count: materialCount }] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
    supabase.from('classroom').select('*', { count: 'exact', head: true }),
    supabase.from('material').select('*', { count: 'exact', head: true }).eq('is_active', true)
  ])

  // 2. Fetch delle ultime 3 lezioni
  const { data: recentLessons } = await supabase
    .from('lesson')
    .select('id, title, level, created_at')
    .order('created_at', { ascending: false })
    .limit(3)

  const stats = [
    { title: 'Total Alumnos', value: studentCount || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Clases Grupales', value: classCount || 0, icon: School, color: 'text-teal-600', bg: 'bg-teal-50' },
    { title: 'Materiales Activos', value: materialCount || 0, icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ]

  return (
    <div className="space-y-8">
      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Ultime Lezioni (Occupa 2 colonne su schermi grandi) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-lg">Últimas Lecciones</h3>
              <Link href="/admin/clases" className="text-sm font-medium text-teal-600 hover:text-teal-700">
                Ver todas
              </Link>
            </div>

            <div className="divide-y divide-gray-100">
              {!recentLessons || recentLessons.length === 0 ? (
                <div className="p-8 text-center text-gray-500 italic">No hay lecciones creadas todavía.</div>
              ) : (
                recentLessons.map((lesson) => (
                  <div key={lesson.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg mb-1">{lesson.title}</h4>
                      <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-gray-100 text-gray-600 border border-gray-200">
                        {lesson.level}
                      </span>
                    </div>
                    <Link href={`/admin/lecciones/${lesson.id}`} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-teal-600 hover:border-teal-200 hover:bg-teal-50 transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Note Rapide (Occupa 1 colonna) */}
        <div className="lg:col-span-1 min-h-[300px]">
          <QuickNotes />
        </div>

      </div>
    </div>
  )
}

// PAGINA PRINCIPALE
export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">¡Hola, Admin!</h1>
          <p className="text-gray-500 mt-2">Aquí tienes un resumen de lo que está pasando en tu academia.</p>
        </div>

        <Suspense fallback={
          <div className="animate-pulse space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => <div key={i} className="h-24 bg-gray-200 rounded-2xl w-full"></div>)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-64 bg-gray-200 rounded-2xl"></div>
              <div className="lg:col-span-1 h-64 bg-gray-200 rounded-2xl"></div>
            </div>
          </div>
        }>
          <DashboardData />
        </Suspense>

      </main>
    </div>
  )
}