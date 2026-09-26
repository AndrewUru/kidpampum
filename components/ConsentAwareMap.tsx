"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import {
  COOKIE_CONSENT_EVENT,
  type CookieConsentChoice,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/cookie-consent";

type ConsentAwareMapProps = {
  embedUrl: string;
  mapsUrl: string;
};

export default function ConsentAwareMap({
  embedUrl,
  mapsUrl,
}: ConsentAwareMapProps) {
  const [choice, setChoice] = useState<CookieConsentChoice | null>(null);

  useEffect(() => {
    setChoice(readCookieConsent());

    const syncChoice = (event: Event) => {
      setChoice((event as CustomEvent<CookieConsentChoice | null>).detail);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, syncChoice);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncChoice);
  }, []);

  if (choice === "accepted") {
    return (
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block aspect-[16/7] overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-colors hover:border-green-500/40 md:aspect-square"
      >
        <iframe
          src={embedUrl}
          title="Ubicación de KidPamPum en Google Maps"
          className="h-full w-full grayscale-[0.2] contrast-110"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0, pointerEvents: "none" }}
        />
      </a>
    );
  }

  return (
    <div className="flex aspect-[16/7] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-5 text-center md:aspect-square">
      <MapPin aria-hidden="true" className="mb-3 h-7 w-7 text-green-500" />
      <p className="text-sm text-gray-300">
        El mapa está bloqueado para proteger tu privacidad.
      </p>
      <button
        type="button"
        onClick={() => saveCookieConsent("accepted")}
        className="mt-4 rounded-full border border-green-500/50 px-4 py-2 text-xs font-bold text-green-400 transition-colors hover:bg-green-500/10"
      >
        Permitir y mostrar mapa
      </button>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 text-xs text-gray-400 underline-offset-4 hover:underline"
      >
        Abrir Google Maps en otra pestaña
      </a>
    </div>
  );
}
