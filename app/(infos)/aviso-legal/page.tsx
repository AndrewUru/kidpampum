import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL_INFORMATION } from "@/constants/legal";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Información legal y datos de contacto de KidPamPum.",
};

export default function AvisoLegalPage() {
  return (
    <LegalPage
      eyebrow="Información legal"
      title="Aviso legal"
      summary="Información general sobre la persona responsable de este sitio web y las reglas que rigen su utilización."
    >
      <LegalSection title="1. Titular del sitio">
        <dl className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 sm:grid-cols-[180px_1fr]">
          <dt className="font-semibold text-white">Titular</dt>
          <dd>{LEGAL_INFORMATION.controller}, responsable de {LEGAL_INFORMATION.brand}</dd>
          <dt className="font-semibold text-white">Domicilio profesional</dt>
          <dd>{LEGAL_INFORMATION.address}</dd>
          <dt className="font-semibold text-white">Correo electrónico</dt>
          <dd>
            <a href={`mailto:${LEGAL_INFORMATION.email}`}>
              {LEGAL_INFORMATION.email}
            </a>
          </dd>
          <dt className="font-semibold text-white">Teléfono</dt>
          <dd>
            <a href={`tel:${LEGAL_INFORMATION.phoneHref}`}>
              {LEGAL_INFORMATION.phone}
            </a>
          </dd>
        </dl>
      </LegalSection>

      <LegalSection title="2. Objeto">
        <p>
          Este sitio informa sobre las actividades y cursos de KidPamPum y ofrece
          un portal privado para gestionar el aprendizaje musical del alumnado.
          El acceso y uso del sitio atribuye la condición de usuario y supone la
          aceptación de este aviso en lo que resulte aplicable.
        </p>
      </LegalSection>

      <LegalSection title="3. Propiedad intelectual e industrial">
        <p>
          Los textos, fotografías, materiales didácticos, diseños, marcas y demás
          contenidos propios del sitio pertenecen a KidPamPum o se utilizan con
          autorización. No se permite reproducirlos, distribuirlos, comunicarlos
          públicamente o transformarlos fuera de los límites legales sin
          autorización previa y por escrito.
        </p>
        <p>
          Los materiales disponibles en el portal se facilitan para el uso
          personal y educativo del estudiante inscrito. La compra o acceso a un
          curso no transmite derechos de explotación sobre esos materiales.
        </p>
      </LegalSection>

      <LegalSection title="4. Responsabilidad y enlaces externos">
        <p>
          KidPamPum procura mantener la información disponible, correcta y
          segura, aunque no puede garantizar la ausencia absoluta de errores o
          interrupciones. Los enlaces a servicios de terceros se ofrecen como
          referencia; sus titulares son responsables de sus contenidos y
          políticas.
        </p>
        <p>
          El usuario debe emplear el sitio de forma lícita, respetuosa y segura,
          y comunicar cualquier incidencia mediante los datos de contacto
          indicados en esta página.
        </p>
      </LegalSection>

      <LegalSection title="5. Normativa aplicable">
        <p>
          Este aviso se interpreta conforme a la legislación española y europea
          aplicable, incluida la Ley 34/2002, de servicios de la sociedad de la
          información y de comercio electrónico. Para cualquier controversia se
          respetarán los fueros imperativos que correspondan, especialmente los
          del domicilio de la persona consumidora cuando resulten aplicables.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
