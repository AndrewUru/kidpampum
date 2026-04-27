import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

const ClassroomsTable = async () => {
  const supabase = await createClient()

  const { data: classes } = await supabase
    .from('classroom')
    .select('*')
    .order('created_at', { ascending: false })

  if (!classes || classes.length === 0) {
    return (
      <tr>
        <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
          No hay clases grupales todavía. ¡Crea el primer grupo!
        </td>
      </tr>
    )
  }

  return (
    <>
      {classes.map((group) => (
        <tr key={group.id} className="hover:bg-gray-50 transition-colors">
          <td className="px-6 py-4">
            <div className="font-bold text-gray-800 text-lg">{group.name}</div>
            <div className="text-sm text-gray-500 mt-1">{group.description}</div>
          </td>
          <td className="px-6 py-4 text-center">
            {/* Più avanti qui potremmo aggiungere il conteggio degli studenti */}
            <span className="text-sm font-medium text-gray-400">-- alumnos</span>
          </td>
          <td className="px-6 py-4 text-right">
            <Link
              href={`/admin/clases-grupales/${group.id}`}
              className="inline-block bg-teal-50 text-teal-700 font-semibold px-4 py-2 rounded-lg hover:bg-teal-100 transition-colors border border-teal-100"
            >
              Entrar al Aula ➔
            </Link>
          </td>
        </tr>
      ))}
    </>
  )
}

export default ClassroomsTable