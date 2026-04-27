import { Suspense } from 'react'
import Link from 'next/link'
import StudentData from "@/components/admin/tables/StudentData";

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