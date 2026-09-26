import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, Github, Instagram } from "lucide-react";
import ConsentAwareMap from "@/components/ConsentAwareMap";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";
import { LEGAL_INFORMATION, LEGAL_PATHS } from "@/constants/legal";
import { RECRUITMENT_PATHS } from "@/constants/recruitment";

/* ─────────────────────────────────────────────────────────────
   Datos de contacto — edita estos valores con los reales.
   ───────────────────────────────────────────────────────────── */
const CONTACT = {
  email: LEGAL_INFORMATION.email,
  phone: LEGAL_INFORMATION.phone,
  phoneHref: LEGAL_INFORMATION.phoneHref,
  address: LEGAL_INFORMATION.address,
  instagram: "https://instagram.com/kid.pam.pum", // TODO: perfil real de Instagram
  instagramHandle: "@kidpampum",
  github: "https://github.com/mad4x",
  githubHandle: "mad4x",
};

// Enlace a Google Maps y embed del mapa (usan la dirección de arriba).
const MAPS_QUERY = encodeURIComponent(CONTACT.address);
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
const MAPS_EMBED = `https://maps.google.com/maps?q=${MAPS_QUERY}&z=14&output=embed`;

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* COLUMNA 1: Marca */}
          <div className="col-span-2 lg:col-span-1 flex flex-col">
            <Link href="/" className="flex items-center group mb-4 md:mb-5">
              <div className="w-10 h-10 mr-3 flex items-center justify-center">
                <Image
                  src="/static/logo.png"
                  alt="KidPamPum"
                  width={44}
                  height={44}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight leading-none">
                  KidPamPum
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mt-1 leading-none">
                  de Fredy Plata
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
              El lugar donde aprender música se vuelve fácil y divertido, para
              todas las edades y niveles.
            </p>
          </div>

          {/* COLUMNA 2: Contacto */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-5">
              Contacto
            </h3>
            <ul className="space-y-3 md:space-y-4">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-3 text-sm text-gray-300 hover:text-green-500 transition-colors group"
                >
                  <Mail className="h-5 w-5 shrink-0 text-green-500 group-hover:text-green-400 transition-colors" />
                  <span className="break-all">{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phoneHref}`}
                  className="flex items-start gap-3 text-sm text-gray-300 hover:text-green-500 transition-colors group"
                >
                  <Phone className="h-5 w-5 shrink-0 text-green-500 group-hover:text-green-400 transition-colors" />
                  <span>{CONTACT.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-300 hover:text-green-500 transition-colors group"
                >
                  <MapPin className="h-5 w-5 shrink-0 text-green-500 group-hover:text-green-400 transition-colors" />
                  <span>{CONTACT.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-300 hover:text-green-500 transition-colors group"
                >
                  <Instagram className="h-5 w-5 shrink-0 text-green-500 group-hover:text-green-400 transition-colors" />
                  <span>{CONTACT.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: Navegación */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-5">
              Enlaces
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-green-500 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/cursos" className="text-sm text-gray-300 hover:text-green-500 transition-colors">
                  Cursos
                </Link>
              </li>
              <li>
                <Link href="/metodologia" className="text-sm text-gray-300 hover:text-green-500 transition-colors">
                  Metodología
                </Link>
              </li>
              <li>
                <Link href="/acerca-del-creador" className="text-sm text-gray-300 hover:text-green-500 transition-colors">
                  Acerca del Creador
                </Link>
              </li>
              <li>
                <Link href={RECRUITMENT_PATHS.application} className="text-sm text-gray-300 hover:text-green-500 transition-colors">
                  Trabaja con nosotros
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-sm text-gray-300 hover:text-green-500 transition-colors">
                  Portal de lecciones
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: Mapa */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4 md:mb-5">
              Dónde estamos
            </h3>
            <ConsentAwareMap embedUrl={MAPS_EMBED} mapsUrl={MAPS_LINK} />
            <p className="text-xs text-gray-500 mt-2">
              Toca el mapa para abrirlo en Google Maps.
            </p>
          </div>
        </div>

        {/* BARRA INFERIOR */}
        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-6 md:mt-12 lg:flex-row">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © {YEAR} KidPamPum · Fredy Plata. Todos los derechos reservados.
          </p>

          <nav
            aria-label="Enlaces legales"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
          >
            <Link href={LEGAL_PATHS.notice} className="text-sm text-gray-300 transition-colors hover:text-green-500">
              Aviso legal
            </Link>
            <Link href={LEGAL_PATHS.terms} className="text-sm text-gray-300 transition-colors hover:text-green-500">
              Términos
            </Link>
            <Link href={LEGAL_PATHS.privacy} className="text-sm text-gray-300 transition-colors hover:text-green-500">
              Privacidad y menores
            </Link>
            <Link href={LEGAL_PATHS.candidatePrivacy} className="text-sm text-gray-300 transition-colors hover:text-green-500">
              Privacidad para candidatos
            </Link>
            <Link href={LEGAL_PATHS.cookies} className="text-sm text-gray-300 transition-colors hover:text-green-500">
              Cookies
            </Link>
            <CookiePreferencesButton />
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-400 hover:text-green-500 transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub del desarrollador"
              className="flex items-center gap-2 text-xs text-gray-400 hover:text-green-500 transition-colors"
            >
              <Github className="h-5 w-5" />
              <span>Desarrollado por {CONTACT.githubHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
