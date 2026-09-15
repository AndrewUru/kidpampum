"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import {
  COOKIE_CONSENT_EVENT,
  type CookieConsentChoice,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/cookie-consent";
import { LEGAL_PATHS } from "@/constants/legal";

export default function CookieConsent() {
  const [choice, setChoice] = useState<CookieConsentChoice | null | undefined>(
    undefined,
  );

  useEffect(() => {
    setChoice(readCookieConsent());

    const syncChoice = (event: Event) => {
      setChoice((event as CustomEvent<CookieConsentChoice | null>).detail);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, syncChoice);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncChoice);
  }, []);

  if (choice !== null) return null;

  const choose = (nextChoice: CookieConsentChoice) => {
    saveCookieConsent(nextChoice);
    setChoice(nextChoice);
  };

  return (
    <section
      aria-label="Preferencias de cookies"
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-3xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl md:p-6"
    >
      <div className="flex items-start gap-4">
        <div className="hidden rounded-2xl bg-green-500/15 p-3 text-green-400 sm:block">
          <Cookie aria-hidden="true" className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold">Tu privacidad, también al navegar</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">
            Usamos almacenamiento estrictamente necesario para recordar tu sesión
            y tus preferencias. El mapa de Google solo se cargará si aceptas
            contenido externo.
          </p>
          <Link
            href={LEGAL_PATHS.cookies}
            className="mt-2 inline-block text-sm font-semibold text-green-400 underline-offset-4 hover:underline"
          >
            Ver la política de cookies
          </Link>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="rounded-full bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-gray-200"
            >
              Rechazar opcionales
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-green-700"
            >
              Aceptar contenido externo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
