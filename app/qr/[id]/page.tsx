import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Loader2 } from "lucide-react";

// 1. Il componente logico (Asincrono)
// Nota: Qui estraiamo correttamente l'ID dall'oggetto risolto
const DispatcherLogic = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params; // <--- CORRETTO: Estraiamo la stringa id
  const supabase = await createClient();

  // Recuperiamo l'utente che sta navigando (sessione)
  const { data: { user: currentUser } } = await supabase.auth.getUser();

  if (currentUser) {
    const { data: viewerProfile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', currentUser.id)
      .single();

    // Se chi scansiona è un maestro, lo mandiamo alla gestione dello studente
    if (viewerProfile?.role === 'teacher') {
      return redirect(`/admin/estudiantes/${id}`);
    }
  }

  // Se chi scansiona non è un maestro, controlliamo se il QR esiste
  const { data: qrOwner } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', id)
    .single();

  if (!qrOwner) {
    return redirect('/');
  }

  // Altrimenti, reindirizzamento standard al profilo pubblico
  return redirect(`/perfil/${id}`);
}

// 2. La Pagina principale (Sincrona)
// Questa è quella che Next.js 15 vuole come export default per gestire il Suspense
const QRPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col h-screen items-center justify-center bg-gray-50">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-500 mb-4" />
          <p className="text-indigo-900 font-bold animate-pulse">
            Sintonizzando la musica...
          </p>
        </div>
      }
    >
      <DispatcherLogic params={params} />
    </Suspense>
  );
}

export default QRPage;