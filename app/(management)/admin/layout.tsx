import { ThemeSwitcher } from "@/components/theme-switcher";
import AdminNavbar from "@/components/AdminNavbar";

export default function ProtectedLayout({children}: { children: React.ReactNode }) {

  return (
    <main>
      <AdminNavbar />
      {children}
      <ThemeSwitcher />
    </main>
  );
}
