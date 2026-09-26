"use client";

import { openCookiePreferences } from "@/lib/cookie-consent";

export default function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className="text-left text-sm text-gray-300 transition-colors hover:text-green-500"
    >
      Configurar cookies
    </button>
  );
}
