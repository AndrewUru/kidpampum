import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ThemeSwitcher } from "@/components/theme-switcher";
import AdminNavbar from "@/components/AdminNavbar";
import { getAdminUser } from "@/lib/auth-guard";

// Gate isolato: il suo accesso ai cookie / DB (per-request, non cacheabile)
// vive dentro <Suspense>, come richiesto con Cache Components abilitato.
// Solo l'admin (role 'teacher') può vedere i children; gli altri vengono
// rimandati fuori.
async function AdminGate({ children }: { children: React.ReactNode }) {
  const user = await getAdminUser();
  if (!user) redirect("/");
  return <>{children}</>;
}

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <AdminNavbar />
      <Suspense>
        <AdminGate>{children}</AdminGate>
      </Suspense>
      <ThemeSwitcher />
    </main>
  );
}
