import type { Metadata } from "next";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { COOKIE_CONSENT_DURATION_DAYS } from "@/lib/cookie-consent";

export const metadata: Metadata = {
  title: "Política de cookies",
  description:
    "Cookies, almacenamiento local y contenido externo utilizado por KidPamPum.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Privacidad de navegación"
      title="Política de cookies"
      summary="Esta web utiliza tecnologías necesarias para iniciar sesión y recordar preferencias. El contenido externo de Google Maps permanece bloqueado hasta que lo aceptas."
    >
      <LegalSection title="1. Qué son las cookies">
        <p>
          Las cookies son pequeños archivos que un sitio guarda en el navegador
          para recordar información. También existen tecnologías similares, como
          el almacenamiento local del navegador. Algunas son necesarias para que
          el servicio funcione; otras requieren una elección previa.
        </p>
      </LegalSection>

      <LegalSection title="2. Tecnologías utilizadas">
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table>
            <thead>
              <tr>
                <th>Nombre o servicio</th>
                <th>Proveedor</th>
                <th>Finalidad y tipo</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>sb-*-auth-token</code> y fragmentos asociados</td>
                <td>Supabase / KidPamPum</td>
                <td>
                  Mantener y renovar de forma segura la sesión del portal.
                  Estrictamente necesaria.
                </td>
                <td>
                  Según la vigencia de la sesión configurada; se elimina al cerrar
                  sesión o cuando deja de ser válida.
                </td>
              </tr>
              <tr>
                <td><code>kidpampum_cookie_consent_v1</code></td>
                <td>KidPamPum</td>
                <td>
                  Almacenamiento local que recuerda si aceptaste o rechazaste el
                  contenido externo. Necesario para respetar tu elección.
                </td>
                <td>{COOKIE_CONSENT_DURATION_DAYS} días.</td>
              </tr>
              <tr>
                <td><code>admin_quick_notes</code></td>
                <td>KidPamPum</td>
                <td>
                  Almacenamiento local disponible solo en el área de administración
                  para conservar notas en ese dispositivo. Funcional.
                </td>
                <td>Hasta que el usuario lo borre desde su navegador.</td>
              </tr>
              <tr>
                <td>
                  Google Maps; puede incluir <code>NID</code>,{" "}
                  <code>_Secure-ENID</code> o <code>SOCS</code>, entre otras
                </td>
                <td>Google Ireland Limited</td>
                <td>
                  Mostrar el mapa, recordar preferencias y proteger el servicio.
                  Contenido externo opcional.
                </td>
                <td>
                  Según Google y la configuración del visitante; habitualmente de
                  sesión y hasta 13 meses para las identificadas.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          El nombre exacto de la cookie de sesión de Supabase incorpora el
          identificador técnico del proyecto. Los servicios externos pueden
          modificar sus cookies; revisaremos esta tabla cuando cambien las
          funcionalidades del sitio.
        </p>
      </LegalSection>

      <LegalSection title="3. Cómo funciona tu elección">
        <p>
          Al entrar por primera vez puedes aceptar o rechazar el contenido externo
          con acciones de igual nivel. Si rechazas, la web seguirá funcionando y
          Google Maps no se cargará. Puedes cambiar de opinión en cualquier
          momento:
        </p>
        <div className="inline-flex rounded-full border border-green-500/40 px-5 py-3">
          <CookiePreferencesButton />
        </div>
      </LegalSection>

      <LegalSection title="4. Configuración del navegador">
        <p>
          También puedes bloquear o eliminar cookies y almacenamiento local desde
          la configuración de tu navegador. Si eliminas las cookies estrictamente
          necesarias, es posible que se cierre tu sesión o que el portal no pueda
          identificarte correctamente.
        </p>
      </LegalSection>

      <LegalSection title="5. Información de terceros">
        <ul>
          <li>
            <a
              href="https://policies.google.com/technologies/cookies?hl=es"
              target="_blank"
              rel="noreferrer"
            >
              Cómo utiliza Google las cookies
            </a>
            .
          </li>
          <li>
            <a
              href="https://supabase.com/privacy"
              target="_blank"
              rel="noreferrer"
            >
              Política de privacidad de Supabase
            </a>
            .
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}
