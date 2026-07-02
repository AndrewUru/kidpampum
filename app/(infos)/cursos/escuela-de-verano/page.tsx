import Image from 'next/image'
import FadeIn from '@/components/FadeIn'

const MOMENTS = [
  {
    emoji: '✨',
    title: 'Meditación de bienvenida',
    text: 'Cada mañana nos reunimos en círculo para encontrarnos, conectar con nosotros mismos y con el grupo. Cada participante siente que llega a un lugar donde es importante.',
  },
  {
    emoji: '🎹',
    title: 'Clase individual',
    text: 'Cada participante recibe una clase adaptada a su edad, intereses y manera de aprender. No importa si es la primera vez que toca o si ya tiene experiencia.',
  },
  {
    emoji: '🥁',
    title: 'Actividad grupal',
    text: 'Juegos rítmicos, teoría vivencial, improvisación y dinámicas de conjunto. Mientras esperan su turno, los demás siguen explorando y creando.',
  },
  {
    emoji: '🎤',
    title: 'Microconcierto',
    text: 'Nos reunimos en pequeños grupos para tocar juntos las canciones preparadas. Así aprenden no solo a tocar, sino a escuchar, coordinarse y disfrutar en comunidad.',
  },
]

export default function EscuelaDeVeranoPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white">

      {/* HERO */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-24 pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/mesa2.jpg"
            alt="Escuela de Verano Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/60 md:bg-black/45"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center md:text-left mt-10 md:mt-0">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Escuela de <span className="text-green-500">Verano</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl md:text-3xl text-gray-200 font-light leading-relaxed">
              Un verano para crear, jugar, hacer música y vivir aventuras. La forma más intensa y completa de comprender todo lo que significa Kid Pam Pum.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* I QUATTRO MOMENTI */}
      <section className="relative w-full px-6 md:px-24 py-24 mt-1">

        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/materials.jpg"
            alt="Escuela de Verano Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/60 md:bg-black/65"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-4">
              Un día en la <span className="text-green-500">escuela</span>
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="text-gray-400 font-light text-center mb-16 max-w-2xl mx-auto">
              Cada jornada gira en torno a cuatro momentos fundamentales que equilibran el crecimiento individual y la experiencia colectiva.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {MOMENTS.map((moment, i) => (
              <FadeIn key={moment.title} delay={200 + i * 120}>
                <div className="h-full bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-green-500/40 transition-all flex gap-5">
                  <div className="text-4xl shrink-0">{moment.emoji}</div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-green-400 font-bold">
                      {`Momento ${i + 1}`}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 mb-3">{moment.title}</h3>
                    <p className="text-gray-300 font-light leading-relaxed">{moment.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PARQUE CENTRAL / AGUA */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-end px-6 md:px-24 py-20 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/mesa1.jpg"
            alt="Parque Central y Naves Musicales"
            fill
            className="object-cover object-left md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40 md:bg-gradient-to-l md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-2xl text-center md:text-right">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-6">
              Agua, música y libertad
            </h2>
          </FadeIn>
          <div className="space-y-6 text-base md:text-xl text-gray-200 font-light leading-relaxed text-justify md:text-right">
            <FadeIn delay={150}>
              <p>
                Después de la actividad musical de la mañana, vamos a los chorros del Parque Central para refrescarnos y disfrutar de propuestas al aire libre. Llevamos nuestras Naves Musicales y jugamos mezclando movimiento, ritmo, agua y diversión.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <p>
                Las tardes tienen un ritmo más tranquilo: socializar, crear, tocar las canciones favoritas en el Templo Musical o simplemente descansar. Respetamos tanto la energía como el descanso, porque ambos forman parte del crecimiento.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA RESERVA */}
      <section className="relative w-full flex items-center justify-center px-4 md:px-24 py-20 mt-1">

        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/games1.jpg"
            alt="Escuela de Verano Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/60 md:bg-black/60"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl bg-white/5 border border-white/10 p-8 md:p-14 rounded-3xl backdrop-blur-md shadow-2xl text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              ¿Reservamos tu <span className="text-green-500">plaza?</span>
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              La Escuela de Verano Kid Pam Pum no es un lugar donde los niños pasan el verano. Es un lugar donde el verano se convierte en una aventura que merece ser recordada.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="mt-10 p-6 bg-white/10 rounded-2xl border border-white/20 inline-block w-full sm:w-auto">
              <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">Fechas, horarios e inscripción</p>
              <a
                href="tel:+34633796409"
                className="text-3xl md:text-4xl font-bold text-green-400 hover:text-green-300 transition-colors block"
              >
                +34 633 79 64 09
              </a>
              <p className="text-sm mt-3 text-gray-300">Llámanos o envíanos un mensaje por WhatsApp.</p>
            </div>
          </FadeIn>
        </div>
      </section>

    </main>
  )
}
