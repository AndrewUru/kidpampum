import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL_INFORMATION, LEGAL_PATHS } from "@/constants/legal";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo protege KidPamPum los datos personales del alumnado y, en especial, de los menores de edad.",
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Protección de datos"
      title="Política de privacidad y protección de menores"
      summary="Explicamos qué datos tratamos, para qué los necesitamos, con quién se comparten y cómo pueden ejercer sus derechos los estudiantes y sus familias."
    >
      <div className="rounded-3xl border border-green-500/30 bg-green-500/10 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-white">Resumen para estudiantes</h2>
        <div className="mt-4 space-y-3 leading-7 text-gray-200">
          <p>
            Tu perfil sirve para que puedas entrar a tus clases, consultar
            materiales y ver tu progreso. Lo pueden ver tú y el equipo docente
            autorizado; no es un perfil público.
          </p>
          <p>
            No vendemos tus datos ni los usamos para mostrarte publicidad
            personalizada. Si algo te preocupa, cuéntaselo a una persona adulta de
            confianza o escríbenos junto a ella.
          </p>
        </div>
      </div>

      <LegalSection title="1. Responsable del tratamiento">
        <p>
          <strong>Responsable:</strong> {LEGAL_INFORMATION.controller}, titular de{" "}
          {LEGAL_INFORMATION.brand}.
          <br />
          <strong>Domicilio profesional:</strong> {LEGAL_INFORMATION.address}.
          <br />
          <strong>Contacto de privacidad:</strong>{" "}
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

      <LegalSection title="2. Datos que tratamos">
        <ul>
          <li>
            <strong>Identificación y contacto:</strong> nombre, apellidos, correo
            electrónico, fecha de nacimiento y, para menores, nombre y correo de
            la madre, padre o tutor que autoriza el alta.
          </li>
          <li>
            <strong>Cuenta y seguridad:</strong> identificador de usuario, datos de
            sesión, fecha de alta, cambios de contraseña y evidencias de entrega
            de la información y autorización.
          </li>
          <li>
            <strong>Actividad educativa:</strong> clases, grupos, materiales,
            lecciones realizadas, nivel, puntos o “Sonrisas” y progreso.
          </li>
          <li>
            <strong>Datos técnicos:</strong> dirección IP, dispositivo, navegador,
            registros de acceso e incidencias, cuando los generen la aplicación o
            nuestros proveedores de infraestructura.
          </li>
          <li>
            <strong>Comunicaciones:</strong> consultas y mensajes enviados por el
            estudiante o su familia.
          </li>
        </ul>
        <p>
          No solicitamos categorías especiales de datos —como información médica,
          biométrica, religiosa o relativa a la salud— a través del portal. No
          deben incluirse en textos libres o comunicaciones salvo que sea
          estrictamente necesario y se haya acordado previamente el canal y la
          base jurídica adecuada.
        </p>
      </LegalSection>

      <LegalSection title="3. Finalidades y bases jurídicas">
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table>
            <thead>
              <tr>
                <th>Finalidad</th>
                <th>Base jurídica</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Dar de alta la cuenta, impartir el servicio educativo, asignar
                  materiales y mostrar el progreso.
                </td>
                <td>
                  Ejecución del contrato solicitado por la persona adulta
                  responsable y prestación del servicio al estudiante.
                </td>
              </tr>
              <tr>
                <td>
                  Gestionar pagos, facturación, obligaciones fiscales y
                  reclamaciones.
                </td>
                <td>Cumplimiento de obligaciones legales y contractuales.</td>
              </tr>
              <tr>
                <td>
                  Proteger cuentas, prevenir accesos indebidos y mantener la
                  seguridad del servicio.
                </td>
                <td>
                  Interés legítimo en proteger la plataforma y a sus usuarios.
                </td>
              </tr>
              <tr>
                <td>
                  Publicar imágenes, grabaciones, testimonios o trabajos en web o
                  redes sociales, cuando se proponga expresamente.
                </td>
                <td>
                  Consentimiento específico y separado, que podrá retirarse en
                  cualquier momento.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection title="4. Reglas especiales para menores">
        <ul>
          <li>
            <strong>Menores de 14 años:</strong> cuando el tratamiento se base en el
            consentimiento, debe autorizarlo quien ejerza la patria potestad o
            tutela. KidPamPum solicitará datos suficientes para comprobar
            razonablemente esa autorización.
          </li>
          <li>
            <strong>De 14 a 17 años:</strong> pueden consentir por sí mismos el
            tratamiento de datos en los términos permitidos por la normativa,
            salvo que la actividad o el contrato exijan la asistencia de sus
            representantes. Como política de protección, el alta en el portal
            requiere además la intervención de una persona adulta responsable.
          </li>
          <li>
            La información se facilitará también al menor con lenguaje claro y
            adecuado a su edad. Nunca condicionaremos un servicio a aceptar usos
            de datos que no sean necesarios para prestarlo.
          </li>
          <li>
            Las imágenes, audios, vídeos o trabajos identificables de menores no
            se publicarán con fines promocionales sin una autorización específica,
            separada y revocable.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. De dónde proceden los datos">
        <p>
          Los datos pueden ser facilitados por el estudiante, su madre, padre o
          tutor, o incorporados por el equipo docente durante la prestación del
          servicio. La actividad y el progreso se generan al utilizar la
          plataforma.
        </p>
      </LegalSection>

      <LegalSection title="6. Destinatarios y proveedores">
        <p>
          No vendemos datos personales. Solo podrán acceder a ellos el personal
          docente autorizado y proveedores que actúan siguiendo nuestras
          instrucciones para prestar alojamiento, base de datos, autenticación,
          seguridad y soporte técnico. Actualmente la plataforma utiliza
          servicios de <strong>Supabase</strong> para autenticación y base de datos
          y puede alojarse en <strong>Vercel</strong>.
        </p>
        <p>
          También podrán comunicarse datos a administraciones, jueces o fuerzas de
          seguridad cuando exista una obligación legal. Google Maps recibe datos
          técnicos únicamente si el visitante acepta el contenido externo o abre
          voluntariamente el enlace, según se explica en la{" "}
          <Link href={LEGAL_PATHS.cookies}>política de cookies</Link>.
        </p>
        <p>
          Las candidaturas para incorporarse al equipo se recogen mediante Google
          Forms y se rigen por una{" "}
          <Link href={LEGAL_PATHS.candidatePrivacy}>
            información de privacidad específica para candidatos
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. Transferencias internacionales">
        <p>
          Algunos proveedores pueden tratar datos fuera del Espacio Económico
          Europeo. Cuando ocurra, se aplicarán las garantías exigidas por el RGPD,
          como una decisión de adecuación, cláusulas contractuales tipo y, cuando
          proceda, medidas adicionales. Puede solicitar información sobre las
          garantías aplicables mediante el correo de privacidad.
        </p>
      </LegalSection>

      <LegalSection title="8. Plazos de conservación">
        <ul>
          <li>
            La cuenta, el perfil y el progreso se conservarán mientras dure la
            relación educativa y la cuenta permanezca activa.
          </li>
          <li>
            Al finalizar, los datos se eliminarán o bloquearán cuando dejen de ser
            necesarios, salvo los que deban conservarse durante los plazos legales
            de facturación, obligaciones fiscales o posibles reclamaciones.
          </li>
          <li>
            Las autorizaciones y sus evidencias se conservarán mientras esté
            vigente el tratamiento y durante el plazo necesario para acreditar su
            licitud.
          </li>
          <li>
            Los registros técnicos se conservarán durante el plazo necesario para
            seguridad y resolución de incidencias, sujeto a la configuración del
            proveedor.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="9. Derechos">
        <p>
          Toda persona puede solicitar el acceso, rectificación, supresión,
          oposición, limitación y portabilidad de sus datos, además de retirar un
          consentimiento sin efectos retroactivos. Puede hacerlo escribiendo a{" "}
          <a href={`mailto:${LEGAL_INFORMATION.email}`}>
            {LEGAL_INFORMATION.email}
          </a>{" "}
          e indicando el derecho que desea ejercer. Podremos pedir información
          razonable para verificar su identidad y representación.
        </p>
        <p>
          En nombre de un menor de 14 años, la solicitud debe realizarla quien
          ejerza la patria potestad o tutela y acreditarlo. Entre 14 y 17 años, si
          actúa otra persona, deberá acreditar la representación o autorización
          que corresponda. También puede presentar una reclamación ante la{" "}
          <a href="https://www.aepd.es/" target="_blank" rel="noreferrer">
            Agencia Española de Protección de Datos
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="10. Seguridad y decisiones automatizadas">
        <p>
          Aplicamos medidas técnicas y organizativas adecuadas al riesgo, como
          control de acceso, autenticación y separación de permisos. Ninguna
          medida elimina por completo el riesgo; por eso pedimos comunicar de
          inmediato cualquier pérdida de credenciales o acceso sospechoso.
        </p>
        <p>
          No se toman decisiones exclusivamente automatizadas que produzcan
          efectos jurídicos o afecten de forma similar y significativa al
          estudiante. Los niveles y puntos son elementos pedagógicos y lúdicos
          revisables por el equipo docente.
        </p>
      </LegalSection>

      <LegalSection title="11. Normativa de referencia">
        <ul>
          <li>
            <a
              href="https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32016R0679"
              target="_blank"
              rel="noreferrer"
            >
              Reglamento General de Protección de Datos (UE) 2016/679
            </a>
            .
          </li>
          <li>
            <a
              href="https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673"
              target="_blank"
              rel="noreferrer"
            >
              Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de
              los derechos digitales
            </a>
            .
          </li>
          <li>
            <a
              href="https://www.aepd.es/preguntas-frecuentes/10-menores-y-educacion/FAQ-1001-cual-es-la-edad-para-que-los-menores-puedan-prestar-consentimiento-para-tratar-sus-datos-personales"
              target="_blank"
              rel="noreferrer"
            >
              Información de la AEPD sobre consentimiento de menores
            </a>
            .
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}
