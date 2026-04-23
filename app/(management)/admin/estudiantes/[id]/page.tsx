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

  // Fetch all available lessons (singular 'lesson')
  const { data: allLessons } = await supabase
    .from('lesson')
    .select('id, title, points')
    .order('created_at', { ascending: false })

  // Fetch completed lessons from 'lesson_profiles'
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

  // Safely map the joined data
  const completedLessons = completedData?.map(row => ({
    recordId: row.id,
    completedAt: row.completed_at,
    ...row.lesson
  })) || []

  // Calculate total points
  const totalPoints = completedLessons.reduce((sum, lesson) => sum + (lesson.points || 0), 0)

  return (
    <>
      <StudentProfileHeader
        profileId={studentId}
        studentName={`${student.name} ${student.surname}`}
        totalPoints={totalPoints}
        availableLessons={allLessons || []}
      />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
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
          {completedLessons.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
                Este estudiante aún no ha completado ninguna lección.
              </td>
            </tr>
          ) : (
            completedLessons.map((lesson: any) => (
              <tr key={lesson.recordId} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-800">
                  {lesson.title}
                </td>
                <td className="px-6 py-4 text-center">
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-md">
                      +{lesson.points}
                    </span>
                </td>
                <td className="px-6 py-4 text-right text-sm text-gray-500">
                  {/* Fallback to 'N/A' if completedAt is missing */}
                  {lesson.completedAt
                    ? new Date(lesson.completedAt).toLocaleDateString('es-ES')
                    : 'N/A'}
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
          <Link href="/admin/estudiantes" className="text-green-600 hover:text-green-800 text-sm font-semibold flex items-center gap-1">
            ← Volver a estudiantes
          </Link>
        </div>

        <Suspense fallback={
          <div className="animate-pulse space-y-8">
            <div className="h-20 bg-gray-200 rounded-xl w-1/2"></div>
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