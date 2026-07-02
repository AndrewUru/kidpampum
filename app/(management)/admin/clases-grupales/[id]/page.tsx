import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ClassDetailHeader from '@/components/admin/headers/ClassDetailHeader'
import EnrolledStudentsTable from '@/components/admin/tables/EnrolledStudentsTable'
import { Loader2 } from "lucide-react"

// 1. DATA FETCHER (Asincrono)
const ClassDataLoader = async ({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) => {
  const resolvedParams = await paramsPromise
  const classId = resolvedParams.id

  const supabase = await createClient()

  // Dettagli Classe
  const { data: groupClass } = await supabase
    .from('classroom')
    .select('*')
    .eq('id', classId)
    .single()

  if (!groupClass) notFound()

  // Alunni iscritti (Ora recuperiamo anche l'email per arricchire la tabella!)
  const { data: enrolledData } = await supabase
    .from('profiles_classroom')
    .select(`
      id,
      profile_id,
      profiles!profiles_classroom_profile_id_fkey(
        id,
        name,
        surname,
        email
      )
    `)
    .eq('classroom_id', classId)

  // Puliamo i dati estratti da Supabase
  const enrolledStudents = enrolledData
    ?.map(row => row.profiles)
    .filter(Boolean)
    .flat() || []

  // Tutti gli studenti (per il modale di aggiunta)
  const { data: allStudents } = await supabase
    .from('profiles')
    .select('id, name, surname')
    .eq('role', 'student')

  // Tutte le lezioni (per il modale lezioni)
  const { data: allLessons } = await supabase
    .from('lesson')
    .select('id, title, points, level')
    .eq("is_active", true)
    .order('created_at', { ascending: false })

  const enrolledStudentIds = new Set(enrolledStudents.map((s: any) => s.id))

  const availableStudents = (allStudents || []).filter(
    (student) => !enrolledStudentIds.has(student.id)
  )

  return (
    <>
      <ClassDetailHeader
        classId={classId}
        className={groupClass.name}
        availableStudents={availableStudents || []}
        availableLessons={allLessons || []}
      />

      {/* Passiamo i dati al nuovo Client Component */}
      <EnrolledStudentsTable
        initialStudents={enrolledStudents as any}
        classId={classId}
      />
    </>
  )
}

// 2. PAGINA PRINCIPALE (Sincrona)
const ClassDetailPage = (props: { params: Promise<{ id: string }> }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">

        <Suspense fallback={
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-teal-500 animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse font-medium text-lg">Cargando el aula...</p>
          </div>
        }>
          <ClassDataLoader paramsPromise={props.params} />
        </Suspense>

      </main>
    </div>
  )
}

export default ClassDetailPage