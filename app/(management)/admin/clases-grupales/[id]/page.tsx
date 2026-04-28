import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ClassDetailHeader from '@/components/admin/headers/ClassDetailHeader'
import Link from "next/link";

const ClassData = async ({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) => {
  const resolvedParams = await paramsPromise
  const classId = resolvedParams.id

  const supabase = await createClient()

  // 1. Fetch class details
  const { data: groupClass } = await supabase
    .from('classroom')
    .select('*')
    .eq('id', classId)
    .single()

  if (!groupClass) {
    notFound()
  }

  // 2. Fetch enrolled students
  const { data: enrolledData } = await supabase
    .from('profiles_classroom')
    .select(`
      id,
      profile_id,
      profiles!profiles_classroom_profile_id_fkey(
        id,
        name,
        surname
      )
    `)
    .eq('classroom_id', classId)

  const enrolledStudents = enrolledData?.map(row => row.profiles).flat() || []

  // 3. Fetch all students for the enroll modal
  const { data: allStudents } = await supabase
    .from('profiles')
    .select('id, name, surname')
    .eq('role', 'student')

  // 4. NUOVO: Fetch all lessons for the group lesson modal
  const { data: allLessons } = await supabase
    .from('lesson')
    .select('id, title, points, level')
    .order('created_at', { ascending: false })

  return (
    <>
      <ClassDetailHeader
        classId={classId}
        className={groupClass.name}
        availableStudents={allStudents || []}
        availableLessons={allLessons || []}
      />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Alumno</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Acciones</th>
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
          {enrolledStudents.length === 0 ? (
            <tr>
              <td colSpan={2} className="px-6 py-10 text-center text-gray-500 italic">
                El aula está vacía. Añade a los primeros alumnos.
              </td>
            </tr>
          ) : (
            enrolledStudents.map((student: any) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-800 text-lg">
                    <Link href={`/admin/estudiantes/${student.id}`}>{student.name} {student.surname}</Link>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-red-400 hover:text-red-600 px-2 font-medium transition-colors text-sm">
                    Quitar
                  </button>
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

// 2. Main Page Component (Synchronous)
// Notice how it's NO LONGER an async function!
const ClassDetailPage = (props: { params: Promise<{ id: string }> }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* We pass the PROMISE directly down. Next.js is happy now! */}
        <Suspense fallback={
          <div className="animate-pulse space-y-8">
            <div className="h-10 bg-gray-200 rounded w-1/3"></div>
            <div className="h-64 bg-gray-200 rounded-2xl w-full"></div>
          </div>
        }>
          <ClassData paramsPromise={props.params} />
        </Suspense>

      </main>
    </div>
  )
}

export default ClassDetailPage