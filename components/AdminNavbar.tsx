import Link from 'next/link';
import Image from "next/image";

export default function AdminNavbar() {
  // Array locale per le sezioni del gestionale
  const ADMIN_LINKS = [
    { title: 'Estudiantes', url: '/admin/estudiantes' },
    { title: 'Clases', url: '/admin/clases' },
    { title: 'Clases grupales', url: '/admin/clases-grupales' },
    { title: 'Material didáctico', url: '/admin/material-didactico' },
  ];

  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LATO SINISTRO: Logo, Nome e Link */}
        <div className="flex items-center">

          {/* Logo e Scritta */}
          <Link href="/admin" className="flex items-center group">
            <div className="w-10 h-10 mr-3 flex items-center justify-center">
              <Image src={"/static/logo.png"} alt={"KP"} width={50} height={50} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 tracking-tight leading-none">
                KidPamPum <span className="text-green-600">Gestión</span>
              </span>
              <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1 leading-none">
                Panel del Maestro
              </span>
            </div>
          </Link>

          {/* BARRA VERTICALE */}
          <div className="h-8 w-[1px] bg-gray-300 mx-8 hidden lg:block"></div>

          {/* NAV LINKS (accanto alla barra) */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-6 font-medium text-gray-600">
              {ADMIN_LINKS.map((i) => (
                <li key={i.title}>
                  <Link
                    href={i.url}
                    className="hover:text-green-600 transition-colors text-sm uppercase tracking-wide font-semibold"
                  >
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* LATO DESTRO: Bottone Logout / Esci */}
        <div>
          {/* Qui in futuro collegheremo la funzione di sign-out di Supabase */}
          <Link
            href="/"
            className="bg-gray-100 text-gray-700 border border-gray-300 px-5 py-2 rounded-full font-bold hover:bg-gray-200 transition-all text-sm shadow-sm"
          >
            Salir al sitio
          </Link>
        </div>

      </div>
    </header>
  );
}