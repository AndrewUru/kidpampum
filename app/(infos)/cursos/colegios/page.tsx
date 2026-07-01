import Image from 'next/image'
import FadeIn from '@/components/FadeIn'

const SCHOOLS = ['CEIP Alejandra Soler', 'Colegio Les Arts']

const SKILLS = [
  'Coordinación',
  'Atención',
  'Escucha',
  'Ritmo',
  'Creatividad',
  'Trabajo en equipo',
  'Expresión',
]

export default function ColegiosPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white pb-20">

      {/* HERO */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-24 pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/soundproof-room1.jpg"
            alt="Kid Pam Pum en los colegios"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/65 md:bg-black/50"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center md:text-left mt-10 md:mt-0">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              La música sale al <span className="text-green-500">encuentro</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl md:text-3xl text-gray-200 font-light leading-relaxed">
              Muchas escuelas terminan donde terminan sus paredes. Kid Pam Pum empieza allí: el mundo también puede convertirse en un lugar de aprendizaje.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* COLEGIOS */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-end px-6 md:px-24 py-20 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/fredy-vert1.jpg"
            alt="Actividad en los colegios"
            fill
            className="object-cover object-top md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-l md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-2xl text-center md:text-right">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-6">
              Kid Pam Pum en los colegios
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="text-base md:text-xl text-gray-200 font-light leading-relaxed mb-8">
              Cada semana acompañamos a cientos de niños y niñas dentro de sus propias aulas en centros educativos de Valencia. No llevamos solo actividades musicales: llevamos una manera diferente de aprender, donde el juego tiene valor y la música se vive.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end mb-10">
              {SCHOOLS.map((school) => (
                <div
                  key={school}
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-md font-semibold text-white"
                >
                  {school}
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-4">
              Mientras juegan, desarrollan
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="text-sm font-medium text-green-300 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* NAVES MUSICALES / RUSSAFA */}
      <section className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-24 py-20 mt-1">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/kidpampum2.jpg"
            alt="Naves Musicales en Russafa"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 w-full max-w-4xl bg-white/5 border border-white/10 p-6 md:p-14 rounded-3xl backdrop-blur-md shadow-2xl">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-8 leading-tight">
              Las <span className="text-green-500">Naves Musicales</span> y el barrio
            </h2>
          </FadeIn>
          <div className="space-y-6 text-base md:text-lg text-gray-300 font-light leading-relaxed">
            <FadeIn delay={200}>
              <p>
                Nuestros carros transformados en instrumentos recorren calles, plazas y parques. Nacieron como una idea sencilla y terminaron convirtiéndose en uno de los símbolos más reconocibles del proyecto: la música puede salir al encuentro de las personas.
              </p>
            </FadeIn>
            <FadeIn delay={350}>
              <p>
                Russafa forma parte de nuestra historia y de nuestra comunidad. Cuando la música aparece en una esquina cualquiera, la gente sonríe, pregunta, escucha y participa. Durante unos minutos el espacio se transforma.
              </p>
            </FadeIn>
            <FadeIn delay={500}>
              <p className="text-xl md:text-2xl text-white font-medium text-center pt-4">
                La música no transforma únicamente a quien la aprende. También transforma los lugares y las personas con quienes se comparte.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={650}>
            <div className="mt-12 text-center">
              <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">
                Colegios, AMPAs, ayuntamientos y entidades
              </p>
              <a
                href="tel:+34633796409"
                className="text-3xl md:text-4xl font-bold text-green-400 hover:text-green-300 transition-colors block"
              >
                +34 633 79 64 09
              </a>
              <p className="text-sm mt-3 text-gray-300">
                Lleva Kid Pam Pum a tu colegio. Llámanos o escríbenos por WhatsApp.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

    </main>
  )
}
