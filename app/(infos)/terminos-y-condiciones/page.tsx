import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL_INFORMATION, LEGAL_PATHS } from "@/constants/legal";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso del sitio y del portal educativo KidPamPum.",
};

export default function TerminosPage() {
  return (
    <LegalPage
      eyebrow="Condiciones del servicio"
      title="Términos y condiciones"
      summary="Estas condiciones regulan el uso de la web y del portal privado de aprendizaje. Las condiciones económicas y particulares de cada curso se comunican antes de contratarlo."
    >
      <LegalSection title="1. Quién presta el servicio">
        <p>
          El servicio es prestado por {LEGAL_INFORMATION.controller}, responsable
          de {LEGAL_INFORMATION.brand}, con los datos de contacto que figuran en
          el <Link href={LEGAL_PATHS.notice}>aviso legal</Link>.
        </p>
      </LegalSection>

      <LegalSection title="2. Alta y acceso al portal">
        <ul>
          <li>
            Las cuentas no se crean libremente: KidPamPum las habilita para
            estudiantes vinculados a un curso o actividad.
          </li>
          <li>
            Si el estudiante es menor de edad, el alta requiere la autorización
            previa de su madre, padre o tutor legal y la entrega de la información
            de privacidad correspondiente.
          </li>
          <li>
            Las credenciales son personales. La familia debe mantenerlas en
            secreto, cambiarlas cuando se solicite y avisar si sospecha de un uso
            no autorizado.
          </li>
          <li>
            El acceso puede suspenderse al finalizar el servicio, por motivos de
            seguridad o ante un uso contrario a estas condiciones.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Reglas de uso y convivencia digital">
        <p>Queda prohibido:</p>
        <ul>
          <li>Suplantar a otra persona o compartir cuentas fuera de la familia.</li>
          <li>
            Intentar acceder a perfiles, recursos o zonas para las que no se
            dispone de autorización.
          </li>
          <li>
            Introducir código malicioso, alterar el servicio o utilizarlo para
            acosar, perjudicar o vulnerar la intimidad de otras personas.
          </li>
          <li>
            Difundir datos, imágenes o resultados de otros menores sin permiso de
            sus representantes legales.
          </li>
          <li>
            Copiar o redistribuir materiales didácticos fuera del uso personal
            autorizado.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Condiciones de los cursos">
        <p>
          El contenido, calendario, modalidad, precio, forma de pago, política de
          cancelación y demás condiciones particulares se facilitan a la persona
          contratante antes de confirmar cada servicio. En caso de contradicción,
          esas condiciones particulares prevalecerán sobre estas condiciones
          generales en lo específicamente acordado, sin limitar derechos
          imperativos de consumidores y usuarios.
        </p>
      </LegalSection>

      <LegalSection title="5. Disponibilidad y cambios">
        <p>
          KidPamPum puede realizar tareas de mantenimiento, introducir mejoras o
          modificar funciones. Se procurará avisar con antelación cuando un cambio
          afecte de forma relevante al servicio contratado. No se limita ninguna
          responsabilidad que legalmente no pueda excluirse.
        </p>
      </LegalSection>

      <LegalSection title="6. Protección de datos y menores">
        <p>
          El tratamiento de datos se explica en la{" "}
          <Link href={LEGAL_PATHS.privacy}>política de privacidad</Link>. No se
          utilizarán perfiles educativos para publicidad comportamental ni se
          adoptarán decisiones automatizadas con efectos jurídicos sobre el
          alumnado.
        </p>
      </LegalSection>

      <LegalSection title="7. Terminación y contacto">
        <p>
          La persona contratante puede solicitar la baja mediante{" "}
          <a href={`mailto:${LEGAL_INFORMATION.email}`}>
            {LEGAL_INFORMATION.email}
          </a>
          . La baja del portal no elimina de inmediato la información que deba
          conservarse por una obligación legal o para atender responsabilidades;
          en ese caso quedará bloqueada durante el plazo necesario.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
