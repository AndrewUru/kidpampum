// File: app/admin/estudiantes/[id]/page.tsx (o il percorso del tuo file)
import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import StudentProfileHeader from '@/components/admin/StudentProfileHeader'

// 1. Data Fetching Component
const StudentData = async ({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) => {
  const resolvedParams = await paramsPromise
  const studentId = resolvedParams.id

  const supabase = await createClient()

  // Fetch student details
  const { data: student, error: studentError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', studentId)
    .single()

  if (studentError || !student) {
    notFound()
  }

  // Fetch all available active lessons (ricordati di filtrare is_active se l'hai implementato!)
  const { data: allLessons } = await supabase
    .from('lesson')
    .select('id, title, points')
    // .eq('is_active', true) <-- Decommenta questo se hai aggiunto il soft delete!
    .order('created_at', { ascending: false })

  // Fetch completed lessons from 'lesson_profiles'
  // Nota: sono già ordinate per data decrescente (la più recente per prima)
  const { data: completedData } = await supabase
    .from('lesson_profiles')
    .select(`
      id,
      completed_at,
      lesson!inner (
        id,
        title,
        points
      )
    `)
    .eq('profile_id', studentId)
    .order('completed_at', { ascending: false })

  // Logica di Raggruppamento (Grouping)
  const groupedLessonsMap = new Map()

  completedData?.forEach((row) => {
    // Gestione tipizzazione sicura (cast a 'any' per comodità sui joined records di supabase)
    const lessonData = row.lesson as any
    const lessonId = lessonData?.id

    if (!lessonId) return

    if (!groupedLessonsMap.has(lessonId)) {
      // È la prima volta che incontriamo questa lezione (quindi è la più recente)
      groupedLessonsMap.set(lessonId, {
        id: lessonId,
        title: lessonData.title,
        pointsPerLesson: lessonData.points || 0,
        totalPoints: lessonData.points || 0,
        count: 1,
        lastCompletedAt: row.completed_at,
      })
    } else {
      // Abbiamo già visto questa lezione, aggiorniamo solo contatore e punti totali
      const existing = groupedLessonsMap.get(lessonId)
      existing.count += 1
      existing.totalPoints += (lessonData.points || 0)
    }
  })

  // Trasformiamo la Map di nuovo in un array
  const groupedLessons = Array.from(groupedLessonsMap.values())

  // Calculate total points (somma dei totalPoints raggruppati)
  const totalPoints = groupedLessons.reduce((sum, lesson) => sum + lesson.totalPoints, 0)

  return (
    <>
      <StudentProfileHeader
        profileId={studentId}
        studentName={`${student.name} ${student.surname}`}
        totalPoints={totalPoints}
        availableLessons={allLessons || []}
      />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="font-bold text-gray-800">Historial de Lecciones</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Lección</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-center">Puntos</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Fecha</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
          {groupedLessons.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
                Este estudiante aún no ha completado ninguna lección.
              </td>
            </tr>
          ) : (
            groupedLessons.map((lesson: any) => (
              <tr key={lesson.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">{lesson.title}</span>
                    {/* Badge che appare solo se la lezione è stata fatta più di una volta */}
                    {lesson.count > 1 && (
                      <span className="bg-gray-100 text-gray-700 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
                        x{lesson.count}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-md">
                      +{lesson.totalPoints}
                    </span>
                    {/* Sottotitolo per far capire che sono punti moltiplicati */}
                    {lesson.count > 1 && (
                      <span className="text-[10px] text-gray-400 mt-1 font-medium">
                        ({lesson.pointsPerLesson} pts / vez)
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm text-gray-600 font-medium">
                    {lesson.lastCompletedAt
                      ? new Date(lesson.lastCompletedAt).toLocaleDateString('es-ES')
                      : 'N/A'}
                  </div>
                  {/* Se è stata ripetuta, specifichiamo che questa è la data dell'ULTIMA volta */}
                  {lesson.count > 1 && (
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      Última vez
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
    </>
  )
}

// 2. Main Page Component
const StudentDetailPage = (props: { params: Promise<{ id: string }> }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-6">
          <Link href="/admin/estudiantes" className="text-green-600 hover:text-green-800 text-sm font-semibold flex items-center gap-1 transition-colors">
            ← Volver a estudiantes
          </Link>
        </div>

        <Suspense fallback={
          <div className="animate-pulse space-y-8">
            <div className="h-20 bg-gray-200 rounded-xl w-full"></div>
            <div className="h-64 bg-gray-200 rounded-2xl w-full"></div>
          </div>
        }>
          <StudentData paramsPromise={props.params} />
        </Suspense>

      </main>
    </div>
  )
}

export default StudentDetailPage