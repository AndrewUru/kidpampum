import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import StudentProfileHeader from '@/components/admin/headers/StudentProfileHeader'
import StudentLessonsTable from '@/components/admin/tables/StudentLessonsTable'

const StudentData = async ({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) => {
  const resolvedParams = await paramsPromise
  const studentId = resolvedParams.id

  const supabase = await createClient()

  const { data: student, error: studentError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', studentId)
    .single()

  if (studentError || !student) {
    notFound()
  }

  const { data: allLessons } = await supabase
    .from('lesson')
    .select('id, title, points, level')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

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

  const groupedLessonsMap = new Map()

  completedData?.forEach((row) => {
    const lessonData = row.lesson as any
    const lessonId = lessonData?.id

    if (!lessonId) return

    if (!groupedLessonsMap.has(lessonId)) {
      groupedLessonsMap.set(lessonId, {
        lessonProfileId: row.id,
        id: lessonId,
        title: lessonData.title,
        pointsPerLesson: lessonData.points || 0,
        totalPoints: lessonData.points || 0,
        count: 1,
        lastCompletedAt: row.completed_at,
      })
    } else {
      const existing = groupedLessonsMap.get(lessonId)
      existing.count += 1
      existing.totalPoints += (lessonData.points || 0)
    }
  })

  const groupedLessons = Array.from(groupedLessonsMap.values())

  const totalPoints = groupedLessons.reduce((sum, lesson) => sum + lesson.totalPoints, 0)

  // NUOVO: Calcoliamo il numero TOTALE di lezioni completate (sommando i count)
  const totalCompletedLessons = groupedLessons.reduce((sum, lesson) => sum + lesson.count, 0)

  return (
    <>
      <StudentProfileHeader
        profileId={studentId}
        studentName={`${student.name} ${student.surname}`}
        totalPoints={totalPoints}
        availableLessons={allLessons || []}
      />

      {/* Qui usiamo il nuovo Client Component passando i dati preparati dal Server */}
      <StudentLessonsTable
        lessons={groupedLessons}
        studentId={studentId}
        totalCompletedLessons={totalCompletedLessons}
      />
    </>
  )
}

export default StudentData