import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'

const BELIEFS = [
  'Cualquier persona puede aprender, y no existe una única forma correcta de hacerlo.',
  'El juego no es una pausa: es una de las formas más sofisticadas de aprender.',
  'Equivocarse forma parte del proceso. El error no es el enemigo.',
  'La curiosidad es más poderosa que la obligación.',
  'Escuchar es tan importante como tocar.',
  'El cuerpo también piensa: el movimiento ayuda a comprender.',
]

const UNIVERSE = [
  {
    emoji: '😊',
    title: 'Las Sonrisas',
    text: 'Nuestra moneda propia. No premian resultados, reconocen actitudes: ayudar, colaborar, crear, participar y cuidar del grupo.',
  },
  {
    emoji: '❤️',
    title: 'Banco Internacional del Amor',
    text: 'Un universo donde los billetes esconden retos, misiones y sorpresas. La imaginación también forma parte del aprendizaje.',
  },
  {
    emoji: '🛍️',
    title: 'El Mercadillo Musical',
    text: 'Donde las Sonrisas se intercambian por materiales, experiencias y retos. Cada objeto representa un esfuerzo y una historia.',
  },
  {
    emoji: '🧱',
    title: 'Los Legos Musicales',
    text: 'Permiten construir físicamente conceptos musicales. Las notas y los acordes dejan de ser abstractos: se pueden tocar y mover.',
  },
  {
    emoji: '🎨',
    title: 'El Lenguaje Kid Pam Pum',
    text: 'Cada nota tiene una letra, un color y un animal. Distintos caminos para acceder a los mismos conceptos que usan los músicos de todo el mundo.',
  },
  {
    emoji: '🎪',
    title: 'El Trampolín',
    text: 'Parece una zona de juego, pero forma parte de muchas dinámicas: el grupo toca al ritmo de quien salta. El cuerpo comprende la música.',
  },
  {
    emoji: '🥁',
    title: 'El Templo Musical',
    text: 'El corazón sonoro de la escuela. Una sala insonorizada con baterías, pianos, guitarras y bajos donde la teoría se transforma en música real.',
  },
  {
    emoji: '🎛️',
    title: 'Ableton Live',
    text: 'Herramientas contemporáneas para grabar ideas, crear canciones y producir música. La tecnología al servicio de la creatividad.',
  },
  {
    emoji: '🚀',
    title: 'Las Naves Musicales',
    text: 'Carros transformados en instrumentos. Pequeños escenarios móviles que demuestran que la música no necesita quedarse encerrada.',
  },
]

export default function MetodologiaPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white pb-20">

      {/* SEZIONE 1: HERO */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-24 pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/kidpampum1.jpg"
            alt="Universo Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/60 md:bg-black/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center md:text-left mt-10 md:mt-0">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Un universo donde la <span className="text-green-500">música se vive</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl md:text-3xl text-gray-200 font-light leading-relaxed">
              Kid Pam Pum no fue diseñado para parecer una escuela tradicional. Fue diseñado para despertar curiosidad y para que cada rincón sugiera una posibilidad nueva.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SEZIONE 2: FILOSOFIA */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-end px-6 md:px-24 py-20 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/juegos-mesa1.jpg"
            alt="Filosofía Kid Pam Pum"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-l md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-2xl text-center md:text-right">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-4">
              No existe una única manera de aprender
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="text-base md:text-xl text-gray-200 font-light leading-relaxed mb-10">
              Todo lo que ocurre aquí nace de una pregunta sencilla: ¿cómo aprenden realmente las personas? Por eso construimos experiencias con múltiples puertas de entrada al aprendizaje.
            </p>
          </FadeIn>

          <div className="space-y-3">
            {BELIEFS.map((belief, i) => (
              <FadeIn key={i} delay={250 + i * 100}>
                <div className="flex items-start gap-3 md:flex-row-reverse text-left md:text-right bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                  <span className="text-green-400 text-xl leading-none mt-0.5 shrink-0">♪</span>
                  <p className="text-gray-200 font-light">{belief}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SEZIONE 3: GLI ELEMENTI DELL'UNIVERSO */}
      <section className="relative w-full px-6 md:px-24 py-24 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/games1.jpg"
            alt="Los elementos de Kid Pam Pum"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-center">
              Los elementos del <span className="text-green-500">universo</span>
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed text-center max-w-2xl mx-auto mb-14">
              Cada herramienta nació desde la experiencia de observar cómo aprenden, descubren y colaboran los niños. Así la música aparece integrada en la propia dinámica del juego.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNIVERSE.map((item, i) => (
              <FadeIn key={item.title} delay={200 + i * 80}>
                <div className="h-full bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-md hover:border-green-500/40 hover:bg-white/10 transition-all">
                  <div className="text-4xl mb-4">{item.emoji}</div>
                  <h3 className="text-xl font-bold text-green-400 mb-3">{item.title}</h3>
                  <p className="text-gray-300 font-light leading-relaxed">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={300}>
            <div className="mt-16 text-center">
              <p className="text-xl md:text-2xl text-white font-medium mb-8 max-w-3xl mx-auto leading-relaxed">
                Kid Pam Pum no es un lugar donde se enseña música. Es un lugar donde la música se convierte en una experiencia que merece ser vivida.
              </p>
              <Link
                href="/cursos"
                className="inline-block px-8 py-4 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors shadow-lg"
              >
                Descubre nuestros cursos
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

    </main>
  )
}
