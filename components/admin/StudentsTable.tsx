// File: components/admin/NinosTable.tsx
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

const StudentsTable = async () => {
  const supabase = await createClient();

  // Controllo utente
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Controllo ruolo
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'teacher') redirect("/");

  // Fetch studenti
  const { data: students } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'student')
    .order('name', { ascending: true });

  if (!students || students.length === 0) {
    return (
      <tr>
        <td colSpan={3} className="px-6 py-10 text-center text-gray-500 italic">
          No hay niños registrados todavía.
        </td>
      </tr>
    );
  }

  return (
    <>
      {students.map((student) => (
        <tr key={student.id} className="hover:bg-gray-50 transition-colors">
          <td className="px-6 py-4">
            <div className="font-bold text-gray-900">
              <Link href={`/admin/estudiantes/${student.id}`}>{student.name} {student.surname}</Link>
            </div>
            <div className="text-xs text-gray-400 font-mono">{student.id}</div>
          </td>
          <td className="px-6 py-4">
            <span className="bg-gray-100 px-3 py-1 rounded text-sm font-mono font-bold text-gray-700">
              {student.pin || '----'}
            </span>
          </td>
          <td className="px-6 py-4">
            <div className="flex justify-center gap-3">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold">Editar</button>
              <button className="text-orange-600 hover:text-orange-800 text-sm font-semibold">Generar QR</button>
              <button className="text-red-600 hover:text-red-800 text-sm font-semibold">Eliminar</button>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

export default StudentsTable;