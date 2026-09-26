import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Users } from 'lucide-react'
import FadeIn from '@/components/FadeIn'
import { RECRUITMENT_PATHS } from '@/constants/recruitment'

export default function InicioPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white">

      {/* SEZIONE 1: HERO PRESENTAZIONE (Immagine 1) */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-24 pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/soundproof-room1.jpg"
            alt="Bienvenido a KidPamPum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/60 md:bg-black/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center md:text-left mt-10 md:mt-0">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Bienvenido a <span className="text-green-500">KidPamPum</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl md:text-3xl text-gray-200 font-light leading-relaxed">
              El lugar donde aprender música se vuelve fácil y divertido, diseñado para todas las edades y todos los niveles de experiencia.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SEZIONE 2: METODOLOGIA SINTETIZZATA (Immagine 2) */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-end px-6 md:px-24 py-20 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/juegos-mesa2.jpg"
            alt="Metodología KidPamPum"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-l md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-2xl text-center md:text-right">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-6">
              Aprender jugando
            </h2>
          </FadeIn>

          <div className="space-y-6 text-base md:text-xl text-gray-200 font-light leading-relaxed text-justify md:text-right mb-10">
            <FadeIn delay={150}>
              <p>
                Hemos desarrollado una metodología única inspirada en juegos de mesa tradicionales como el Dominó, el UNO o el Bingo.
                De esta forma, conceptos musicales complejos como las funciones armónicas o los modos griegos se asimilan de manera natural jugando a las cartas desde edades tempranas.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <p>
                En cada sesión aplicamos todo lo aprendido tocando diferentes instrumentos. Todo nuestro material está marcado con colores y animales, permitiendo que cualquier persona pueda entender la música y llevarla al instrumento que prefiera.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={450}>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-4 mt-8">
              <Link
                href="/cursos"
                className="w-full sm:w-auto px-8 py-4 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors shadow-lg text-center"
              >
                Ver los cursos
              </Link>
              <Link
                href="/acerca-del-creador"
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-colors text-center"
              >
                Conócenos mejor
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECCIÓN 3: CONTRATACIÓN */}
      <section className="border-y border-white/10 bg-neutral-950 px-6 py-16 md:px-24 md:py-20">
        <FadeIn>
          <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl border border-green-500/25 bg-gradient-to-br from-green-500/15 via-white/[0.04] to-transparent p-8 shadow-2xl md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex max-w-3xl gap-5">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-500 text-white sm:flex">
                <Users aria-hidden="true" className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-400">
                  Estamos ampliando el equipo
                </p>
                <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
                  Buscamos docentes con ganas de hacer música diferente.
                </h2>
                <p className="mt-4 leading-relaxed text-gray-300">
                  Si disfrutas enseñando, conectando con grupos y convirtiendo el
                  aprendizaje en una experiencia divertida, queremos conocerte.
                </p>
              </div>
            </div>
            <Link
              href={RECRUITMENT_PATHS.application}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-green-500 px-7 py-4 font-bold text-white transition-colors hover:bg-green-600"
            >
              Conocer la oportunidad
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* SEZIONE 4: CONTATTO / CTA (Immagine 3) */}
      <section className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-24 py-20 mt-1">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/piano.jpg"
            alt="Únete a la familia KidPamPum"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl bg-black/40 md:bg-white/5 border border-white/10 p-8 md:p-14 rounded-2xl md:rounded-3xl backdrop-blur-md shadow-2xl text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              ¿Listo para empezar tu <span className="text-green-500">aventura musical?</span>
            </h2>
          </FadeIn>

          <div className="space-y-6 text-base md:text-lg text-gray-300 font-light leading-relaxed">
            <FadeIn delay={200}>
              <p>
                Si quieres aprender a tocar un instrumento, componer tus propias canciones o simplemente disfrutar de la música de una manera totalmente diferente, estás en el lugar indicado.
              </p>
            </FadeIn>
            <FadeIn delay={350}>
              <p className="text-xl md:text-2xl text-white font-medium mt-4">
                ¡Únete a la familia KidPamPum!
              </p>
            </FadeIn>

            <FadeIn delay={500}>
              <div className="p-6 bg-white/10 rounded-2xl border border-white/20 inline-block w-full sm:w-auto">
                <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">Reserva tu clase o infórmate</p>
                <a
                  href="tel:+34633796409"
                  className="text-3xl md:text-4xl font-bold text-green-400 hover:text-green-300 transition-colors block"
                >
                  +34 633 79 64 09
                </a>
                <p className="text-sm mt-3 text-gray-300">
                  Llámanos o envíanos un mensaje por WhatsApp.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

    </main>
  )
}
