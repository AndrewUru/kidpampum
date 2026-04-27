import Link from "next/link";
import { Home, BookOpen, Library, LogOut, Menu, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const StudentsLayout = ({
                                           children,
                                         }: {
  children: React.ReactNode;
}) => {
  const navItems = [
    { name: "Inicio", href: "/estudiante/dashboard", icon: Home },
    { name: "Mis Lecciones", href: "/estudiante/lecciones", icon: BookOpen },
    { name: "Biblioteca", href: "/estudiante/materiales", icon: Library },
  ];

  // Estraiamo i link in una costante così non duplichiamo il codice tra PC e Telefono
  const NavLinks = () => (
    <>
      <div className="flex-1 space-y-2 py-4">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 font-bold transition-colors"
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </Link>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-4 mt-auto">
        <form action="/auth/signout" method="post">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-500 rounded-xl hover:bg-red-50 hover:text-red-600 font-bold transition-colors">
            <LogOut className="w-5 h-5" />
            Salir
          </button>
        </form>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-gray-50">

      {/* 1. SIDEBAR PER DESKTOP (Nascosta su mobile, visibile da md in su) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200">
        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
          <Music className="text-indigo-600 w-6 h-6" />
          <h2 className="text-2xl font-black text-indigo-600">KidPampum</h2>
        </div>
        <nav className="flex flex-col flex-1 p-4">
          <NavLinks />
        </nav>
      </aside>

      {/* 2. AREA PRINCIPALE */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Header per Mobile con il bottone "Hamburger" */}
        <header className="md:hidden flex items-center justify-between bg-white border-b border-gray-200 p-4 shrink-0">
          <div className="flex items-center gap-2">
            <Music className="text-indigo-600 w-5 h-5" />
            <h2 className="text-xl font-black text-indigo-600">KidPampum</h2>
          </div>

          {/* Qui entra in gioco lo Sheet di Shadcn */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-6 h-6 text-gray-600" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-white p-0 flex flex-col">
              <div className="p-6 border-b border-gray-100">
                {/* Obbligatorio per accessibilità nello Sheet */}
                <SheetTitle className="text-2xl font-black text-indigo-600 flex items-center gap-2">
                  <Music className="w-6 h-6" />
                  KidPampum
                </SheetTitle>
              </div>
              <nav className="flex flex-col flex-1 p-4">
                <NavLinks />
              </nav>
            </SheetContent>
          </Sheet>
        </header>

        {/* Contenuto della pagina scrollabile */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            {children}
          </div>
        </div>
      </main>

    </div>
  );
}

export default StudentsLayout