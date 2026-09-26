import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL_INFORMATION } from "@/constants/legal";
import { RECRUITMENT_PATHS } from "@/constants/recruitment";

export const metadata: Metadata = {
  title: "Privacidad para candidatos",
  description:
    "Información sobre el tratamiento de datos personales en los procesos de selección de KidPamPum.",
};

export default function PrivacidadCandidatosPage() {
  return (
    <LegalPage
      eyebrow="Selección de personal"
      title="Privacidad para candidatos"
      summary="Esta información explica cómo tratamos los datos de quienes desean incorporarse al equipo de KidPamPum. Debes poder consultarla antes de enviar tu candidatura."
    >
      <div className="rounded-3xl border border-green-500/30 bg-green-500/10 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-white">Información esencial</h2>
        <dl className="mt-5 grid gap-5 text-gray-200 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-bold uppercase tracking-wider text-green-400">
              Responsable
            </dt>
            <dd className="mt-1">{LEGAL_INFORMATION.controller}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-wider text-green-400">
              Finalidad
            </dt>
            <dd className="mt-1">Gestionar tu candidatura y el proceso de selección.</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-wider text-green-400">
              Base jurídica
            </dt>
            <dd className="mt-1">Aplicar medidas precontractuales solicitadas por ti.</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-wider text-green-400">
              Derechos
            </dt>
            <dd className="mt-1">
              Puedes ejercerlos escribiendo a{" "}
              <a href={`mailto:${LEGAL_INFORMATION.email}`}>
                {LEGAL_INFORMATION.email}
              </a>
              .
            </dd>
          </div>
        </dl>
      </div>

      <LegalSection title="1. Responsable del tratamiento">
        <p>
          <strong>Responsable:</strong> {LEGAL_INFORMATION.controller}, titular de{" "}
          {LEGAL_INFORMATION.brand}.
          <br />
          <strong>Domicilio profesional:</strong> {LEGAL_INFORMATION.address}.
          <br />
          <strong>Contacto:</strong>{" "}
          <a href={`mailto:${LEGAL_INFORMATION.email}`}>
            {LEGAL_INFORMATION.email}
          </a>{" "}
          ·{" "}
          <a href={`tel:${LEGAL_INFORMATION.phoneHref}`}>
            {LEGAL_INFORMATION.phone}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Datos que podemos tratar">
        <ul>
          <li>Datos identificativos y de contacto, como nombre, teléfono y correo electrónico.</li>
          <li>
            Datos académicos y profesionales, como formación, experiencia docente,
            instrumentos, canto y trabajo con grupos.
          </li>
          <li>
            Información sobre disponibilidad, lugar de residencia y preferencias de
            edades con las que impartir clases.
          </li>
          <li>
            Información adicional y enlaces profesionales que decidas compartir de
            forma voluntaria.
          </li>
          <li>
            Información generada durante una eventual entrevista o prueba práctica.
          </li>
        </ul>
        <p>
          No debes incluir datos de salud, ideología, religión, afiliación sindical ni
          otra información especialmente sensible que no sea necesaria para valorar
          tu candidatura. Si compartes un vídeo, asegúrate de que puedes hacerlo y de
          que no aparecen menores ni terceras personas sin la autorización adecuada.
        </p>
      </LegalSection>

      <LegalSection title="3. Finalidad y base jurídica">
        <p>
          Trataremos los datos para recibir y valorar tu candidatura, contactar
          contigo, organizar entrevistas o pruebas y decidir si existe un encaje con
          las necesidades docentes de KidPamPum.
        </p>
        <p>
          La base jurídica es la aplicación, a petición tuya, de medidas
          precontractuales. Si quisiéramos conservar tu información para futuros
          procesos una vez cerrado el actual, te informaríamos y solicitaríamos por
          separado la autorización que corresponda.
        </p>
      </LegalSection>

      <LegalSection title="4. Proveedores y destinatarios">
        <p>
          La candidatura se recoge mediante <strong>Google Forms</strong>, un servicio
          de Google. Google puede tratar datos técnicos y la información enviada para
          prestar este servicio conforme a sus condiciones y medidas de seguridad.
          Puedes consultar la{" "}
          <a
            href="https://policies.google.com/privacy?hl=es"
            target="_blank"
            rel="noreferrer"
          >
            política de privacidad de Google
          </a>
          .
        </p>
        <p>
          Dentro de KidPamPum solo accederán a las candidaturas las personas que
          necesiten participar en la selección. No venderemos los datos ni los
          utilizaremos para publicidad. También podrán comunicarse cuando exista una
          obligación legal.
        </p>
      </LegalSection>

      <LegalSection title="5. Transferencias internacionales">
        <p>
          Algunos proveedores pueden tratar información fuera del Espacio Económico
          Europeo. Cuando ocurra, se aplicarán las garantías previstas por la
          normativa, como decisiones de adecuación o cláusulas contractuales tipo.
          Puedes solicitar información adicional mediante el correo de contacto.
        </p>
      </LegalSection>

      <LegalSection title="6. Conservación">
        <p>
          Conservaremos los datos mientras el proceso de selección esté abierto y
          durante el tiempo necesario para atender las responsabilidades que pudieran
          derivarse de él. Después se eliminarán o bloquearán de forma segura. No se
          incorporarán automáticamente a una bolsa para futuras vacantes.
        </p>
        <p>
          Si finalmente te incorporas al equipo, la información necesaria pasará a
          formar parte de tu expediente profesional y se conservará conforme a las
          obligaciones laborales aplicables.
        </p>
      </LegalSection>

      <LegalSection title="7. Derechos">
        <p>
          Puedes solicitar el acceso, rectificación, supresión, oposición,
          limitación o portabilidad de tus datos escribiendo a{" "}
          <a href={`mailto:${LEGAL_INFORMATION.email}`}>
            {LEGAL_INFORMATION.email}
          </a>
          . Podremos pedir información razonable para verificar tu identidad.
          También puedes presentar una reclamación ante la{" "}
          <a href="https://www.aepd.es/" target="_blank" rel="noreferrer">
            Agencia Española de Protección de Datos
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="8. Datos necesarios en fases posteriores">
        <p>
          No solicitamos documentación identificativa ni certificados en el
          formulario inicial. Cuando un puesto implique contacto habitual con
          menores, la persona seleccionada deberá aportar la documentación legal
          correspondiente antes de comenzar la actividad, mediante el canal que se le
          indique.
        </p>
      </LegalSection>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <p className="text-lg font-bold text-white">¿Quieres presentar tu candidatura?</p>
        <p className="mt-2 text-gray-300">
          Vuelve a la página del proceso para conocer el perfil y acceder al
          formulario.
        </p>
        <Link
          href={RECRUITMENT_PATHS.application}
          className="mt-5 inline-flex rounded-full bg-green-500 px-6 py-3 font-bold text-white no-underline hover:bg-green-600"
        >
          Ir a Trabaja con nosotros
        </Link>
      </div>
    </LegalPage>
  );
}
