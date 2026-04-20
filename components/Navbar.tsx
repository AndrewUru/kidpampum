import Link from 'next/link';
import { NAVBAR_ELEMENTS } from "@/constants";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">

        {/* LATO SINISTRO: Logo, Nome e Link */}
        <div className="flex items-center">

          {/* Logo e Scritta */}
          <Link href="/" className="flex items-center group">
            {/* Placeholder per il Logo (sostituisci con <Image /> quando lo avrai) */}
            <div className="w-10 h-10 mr-3 flex items-center justify-center text-white font-bold">
              <Image src={"/static/logo.png"} alt={"KP"} width={50} height={50} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white tracking-tight leading-none">
                KidPamPum
              </span>
              <span className="text-[10px] text-gray-300 uppercase tracking-[0.2em] mt-1 leading-none">
                di Fredy Plata
              </span>
            </div>
          </Link>

          {/* BARRA VERTICALE */}
          <div className="h-10 w-[1px] bg-white/30 mx-8 hidden lg:block"></div>

          {/* NAV LINKS (accanto alla barra) */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-8 font-medium text-white/90">
              {NAVBAR_ELEMENTS.map((i) => (
                <li key={i.title}>
                  <Link
                    href={i.url}
                    className="hover:text-green-500 transition-colors text-sm uppercase tracking-wide"
                  >
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* LATO DESTRO: Bottone Portale */}
        <div>
          <Link
            href="/portal-lecciones"
            className="bg-green-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-green-700 transition-all shadow-lg text-sm"
          >
            Portal de lecciones
          </Link>
        </div>

      </div>
    </header>
  );
}