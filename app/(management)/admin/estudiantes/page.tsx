import { Suspense } from "react";
import StudentManagementHeader from "@/components/admin/headers/StudentManagementHeader";
import StudentsTable from "@/components/admin/tables/StudentsTable";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Loader2 } from "lucide-react"; // Usiamo l'icona per il caricamento

// 1. IL DATA FETCHER (Componente Asincrono)
// Qui facciamo tutto il lavoro sporco col database
async function StudentsDataLoader() {
  const supabase = await createClient();

  // Controlli Auth e Ruolo
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'teacher') redirect("/");

  // Recupero Studenti - ORA CON L'EMAIL INCLUSA DIRETTAMENTE DA PROFILES! 🎉
  const { data: initialStudents } = await supabase
    .from('profiles')
    .select('id, name, surname, email, birth_date, created_at, must_change_password')
    .eq('role', 'student')
    .order('name', { ascending: true });

  // Passiamo i dati puliti e sicuri alla Tabella (Client Component)
  return <StudentsTable initialStudents={initialStudents || []} />;
}

// 2. LA PAGINA PRINCIPALE (Shell Sincrona)
// Mostra subito l'header e un bel caricamento mentre aspetta i dati
export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-10">
        <StudentManagementHeader />

        {/* Suspense Boundary: Sblocca il rendering della pagina! */}
        <Suspense fallback={
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-gray-500 animate-pulse font-medium text-lg">Cargando la lista de estudiantes...</p>
          </div>
        }>
          <StudentsDataLoader />
        </Suspense>

      </main>
    </div>
  );
}