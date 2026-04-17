import Link from 'next/link';
import {NAVBAR_ELEMENTS} from "@/constants";

export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-100">
      {/* Parte Superiore: Logo e Nome */}
      <div className="flex flex-col items-center py-6">
        <div className="text-3xl font-bold text-orange-500 tracking-tight">
          KidPamPum
        </div>
        <div className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">
          di Fredy Plata
        </div>
      </div>

      {/* Parte Inferiore: Menu di Navigazione */}
      <nav className="bg-orange-50 border-t border-orange-100">
        <ul className="flex justify-center items-center gap-8 py-4 font-semibold text-gray-700">
          {NAVBAR_ELEMENTS.map((i) =>
            <li
              key={i.title}>
              <Link href={i.url} className="hover:text-orange-600 transition-colors">
                {i.title}
              </Link>
            </li>)}
          <li>
            <Link href="/portal-lecciones" className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-all shadow-md">
              Portal de lecciones
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}