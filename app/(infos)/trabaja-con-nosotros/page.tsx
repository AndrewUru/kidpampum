import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Music2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import {
  RECRUITMENT_FORM_URL,
  RECRUITMENT_PATHS,
} from "@/constants/recruitment";

export const metadata: Metadata = {
  title: "Trabaja con nosotros",
  description:
    "Únete al equipo docente de KidPamPum y ayúdanos a enseñar música de forma fácil, creativa y divertida en Valencia.",
};

const qualities = [
  {
    icon: Music2,
    title: "Versatilidad musical",
    description:
      "Dominio de uno o varios instrumentos y soltura para acompañar el aprendizaje desde el canto y el ritmo.",
  },
  {
    icon: Users,
    title: "Vocación docente",
    description:
      "Experiencia o interés real en acompañar a grupos de distintas edades con paciencia, escucha y cercanía.",
  },
  {
    icon: Sparkles,
    title: "Ganas de jugar",
    description:
      "Curiosidad por una metodología que convierte la teoría musical en experiencias prácticas y divertidas.",
  },
];

const steps = [
  "Cuéntanos tu experiencia y disponibilidad.",
  "Revisaremos tu candidatura con calma.",
  "Si encaja, te propondremos una conversación y una prueba práctica.",
];

export default function TrabajaConNosotrosPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-green-500 selection:text-white">

      <section className="relative isolate flex min-h-[82vh] items-end overflow-hidden px-6 pb-16 pt-36 sm:pb-20 md:px-12 lg:px-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/fredy4.jpg"
            alt="Metodología KidPamPum"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-r md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <FadeIn>
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-green-400">
                Estamos ampliando el equipo
              </p>
              <h1 className="text-5xl font-black leading-[0.95] sm:text-6xl lg:text-8xl">
                Hagamos música <span className="text-green-500">juntos.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={160}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
                Buscamos docentes musicales que disfruten enseñando, jugando y
                creando un espacio en el que cada persona pueda aprender a su
                ritmo.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={RECRUITMENT_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-7 py-4 font-bold text-white shadow-lg shadow-green-950/30 transition-colors hover:bg-green-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950"
                >
                  Enviar mi candidatura
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
                <span className="text-sm text-gray-400">
                  El formulario se abre en Google Forms.
                </span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20 md:px-12 lg:px-24 lg:py-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/ukulele1.jpg"
            alt="Metodología KidPamPum"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-r md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-500">
                El perfil que buscamos
              </p>
              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                La técnica importa. La forma de acompañar, también.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-gray-300">
                Valoramos la experiencia, pero también la empatía, la
                creatividad y las ganas de crecer con una metodología musical
                diferente.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {qualities.map((quality, index) => {
              const Icon = quality.icon;

              return (
                <FadeIn key={quality.title} delay={index * 120}>
                  <article className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-green-500/40 hover:bg-green-500/[0.06]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/15 text-green-400">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold">{quality.title}</h3>
                    <p className="mt-3 leading-relaxed text-gray-400">
                      {quality.description}
                    </p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/10 bg-white/[0.025] px-6 py-20 md:px-12 lg:px-24 lg:py-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/materials.jpg"
            alt="Metodología KidPamPum"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-r md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <FadeIn>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-500">
                Antes de empezar
              </p>
              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Una colaboración cercana, desde Valencia.
              </h2>
              <div className="mt-8 space-y-4">
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-5">
                  <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <div>
                    <p className="font-bold text-white">Trabajo presencial</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">
                      La actividad se desarrolla en Valencia y puede incluir
                      clases en el espacio KidPamPum y colaboraciones externas.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-5">
                  <Clock3 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <div>
                    <p className="font-bold text-white">Disponibilidad flexible</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">
                      En el formulario podrás indicar los días, las franjas
                      horarias y las edades con las que prefieres trabajar.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-5">
                  <HeartHandshake aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <div>
                    <p className="font-bold text-white">Compromiso con el cuidado</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">
                      Los puestos con contacto habitual con menores requerirán
                      la documentación legal correspondiente antes de comenzar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="rounded-3xl border border-green-500/25 bg-green-500/[0.07] p-7 sm:p-9">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-400">
                Cómo será el proceso
              </p>
              <ol className="mt-8 space-y-7">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-500 font-black text-white">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-lg leading-relaxed text-gray-200">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative px-6 py-20 md:px-12 lg:px-24 lg:py-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/juegos-mesa2.jpg"
            alt="Metodología KidPamPum"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <FadeIn>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-green-500/20 via-neutral-900 to-neutral-950 p-8 text-center shadow-2xl sm:p-14">
            <ShieldCheck aria-hidden="true" className="mx-auto h-10 w-10 text-green-400" />
            <h2 className="mt-6 text-3xl font-black sm:text-5xl">
              ¿Te imaginas formando parte de KidPamPum?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
              Completa el formulario y cuéntanos quién eres, qué instrumentos
              forman parte de ti y cómo entiendes la enseñanza musical.
            </p>
            <a
              href={RECRUITMENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-4 font-bold text-white transition-colors hover:bg-green-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950"
            >
              Quiero presentar mi candidatura
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-gray-400">
              Antes de enviar tus datos, consulta nuestra{" "}
              <Link
                href={RECRUITMENT_PATHS.privacy}
                className="font-semibold text-green-400 underline decoration-green-400/40 underline-offset-4 hover:text-green-300"
              >
                información de privacidad para candidatos
              </Link>
              .
            </p>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
