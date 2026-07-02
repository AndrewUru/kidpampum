import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'

const COURSES = [
  {
    href: '/cursos/clases-de-instrumento',
    image: '/static/images/piano.jpg',
    title: 'Clases de Instrumento',
    subtitle: 'Música para cualquier edad',
    text: 'Piano, batería, guitarra, bajo, ukelele, voz y tabla hindú. Clases individuales, en pareja o en grupo, adaptadas a cada persona.',
  },
  {
    href: '/cursos/escuela-de-verano',
    image: '/static/images/games1.jpg',
    title: 'Escuela de Verano',
    subtitle: 'Un verano para crear y vivir aventuras',
    text: 'La forma más completa de vivir Kid Pam Pum: clases individuales, juegos musicales, Templo Musical, Naves Musicales y Parque Central.',
  },
  {
    href: '/cursos/colegios',
    image: '/static/images/soundproof-room1.jpg',
    title: 'En los Colegios',
    subtitle: 'La música sale al encuentro de las personas',
    text: 'Llevamos nuestra forma de entender la música a centros educativos de Valencia, al barrio de Russafa y a los espacios de la ciudad.',
  },
]

export default function CursosPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white">

      {/* HERO */}
      <section className="relative min-h-[70vh] md:min-h-screen w-full flex items-center justify-center px-6 md:px-24 pt-32 pb-32 md:pt-0 md:pb-0 mb-1">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/kidpampum2.jpg"
            alt="Cursos Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Encuentra tu forma de <span className="text-green-500">vivir la música</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed">
              No importa si tienes seis años o sesenta, si empiezas desde cero o llevas años tocando. Lo importante es conservar las ganas de explorar.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* GRIGLIA CORSI */}
      <section className="relative w-full px-6 md:px-24 py-24">

        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/mesa1.jpg"
            alt="Bienvenido a KidPamPum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.map((course, i) => (
            <FadeIn key={course.href} delay={150 + i * 150}>
              <Link
                href={course.href}
                className="group block h-full relative rounded-3xl overflow-hidden border border-white/10 hover:border-green-500/50 transition-all shadow-2xl"
              >
                <div className="relative h-[440px] w-full">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20"></div>

                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <span className="text-xs uppercase tracking-[0.2em] text-green-400 font-bold mb-2">
                      {course.subtitle}
                    </span>
                    <h2 className="text-2xl font-bold text-white mb-3 leading-tight">
                      {course.title}
                    </h2>
                    <p className="text-gray-300 font-light text-sm leading-relaxed mb-4">
                      {course.text}
                    </p>
                    <span className="text-green-400 font-bold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Descubre más →
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

    </main>
  )
}
