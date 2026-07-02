import Image from 'next/image'
import FadeIn from '@/components/FadeIn'

const INSTRUMENTS = [
  { emoji: '🎹', name: 'Piano' },
  { emoji: '🥁', name: 'Batería' },
  { emoji: '🎸', name: 'Guitarra' },
  { emoji: '🎸', name: 'Bajo' },
  { emoji: '🎶', name: 'Ukelele' },
  { emoji: '🎤', name: 'Voz' },
  { emoji: '🪘', name: 'Tabla Hindú' },
]

const MODALITIES = [
  {
    title: 'Clase Individual',
    price: '125 €',
    unit: 'cuota mensual',
    text: 'La experiencia más personalizada. Adaptamos completamente el proceso a los objetivos, intereses y ritmo de cada persona. Puede comenzar en cualquier momento del curso.',
    featured: false,
  },
  {
    title: 'Clase en Pareja',
    price: '85 €',
    unit: 'por persona / mes',
    text: 'Ideal para compartir el aprendizaje con alguien cercano: madre e hijo, hermanos, parejas o amigos. Descubrir la música acompañados convierte los retos en recuerdos inolvidables.',
    featured: true,
  },
  {
    title: 'Clase Grupal',
    price: '60 €',
    unit: 'por persona / mes',
    text: 'La música es una experiencia colectiva. Existe incluso la posibilidad de convertir a toda la familia en una pequeña banda: aprender canciones juntos, improvisar y crear.',
    featured: false,
  },
]

const CLUB_HOURS = [
  { hours: '1 hora', price: '45 €' },
  { hours: '2 horas', price: '80 €' },
  { hours: '3 horas', price: '110 €' },
  { hours: '4 horas', price: '135 €' },
  { hours: '5 horas', price: '155 €' },
  { hours: '6 horas', price: '170 €' },
]

const MATRICULA = [
  { period: 'Septiembre - Diciembre', price: '50 €' },
  { period: 'Enero - Marzo', price: '35 €' },
  { period: 'Abril - Junio', price: '25 €' },
  { period: 'Julio - Agosto', price: '20 €' },
]

export default function ClasesDeInstrumentoPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white">

      {/* HERO */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-24 pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/drums.jpg"
            alt="Clases de instrumento Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/65 md:bg-black/65"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl text-center md:text-left mt-10 md:mt-0">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Clases de <span className="text-green-500">Instrumento</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-xl md:text-3xl text-gray-200 font-light leading-relaxed">
              Música para cualquier edad. Niños, adolescentes, adultos y familias. La música no pertenece a una etapa concreta de la vida: pertenece a las personas.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* INSTRUMENTI + FILOSOFIA */}
      <section className="relative w-full px-6 md:px-24 py-24 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/fredy2.jpg"
            alt="Aprender un instrumento"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-6">
              Una forma diferente de aprender
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="text-base md:text-xl text-gray-200 font-light leading-relaxed max-w-3xl mx-auto mb-14">
              Mantenemos la esencia de Kid Pam Pum: comprensión antes que repetición, creatividad antes que memorización, escucha antes que automatismo. Cada recorrido se construye de forma personalizada.
            </p>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-4">
            {INSTRUMENTS.map((inst, i) => (
              <FadeIn key={inst.name} delay={200 + i * 80}>
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 backdrop-blur-md hover:border-green-500/40 transition-all">
                  <span className="text-2xl">{inst.emoji}</span>
                  <span className="font-semibold">{inst.name}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* MODALITA' E PREZZI */}
      <section className="relative w-full px-6 md:px-24 py-24">

        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/ukulele1.jpg"
            alt="Universo Kid Pam Pum"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/80 md:bg-black/85"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-4">
              Tres formas de <span className="text-green-500">aprender</span>
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="text-gray-400 font-light text-center mb-8 md:mb-16 max-w-2xl mx-auto">
              Elige la experiencia que mejor se adapta a ti y a tu familia.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-stretch">
            {MODALITIES.map((mod, i) => (
              <FadeIn key={mod.title} delay={200 + i * 120}>
                <div
                  className={`h-full rounded-2xl md:rounded-3xl p-5 md:p-8 border backdrop-blur-md flex flex-col transition-all ${
                    mod.featured
                      ? 'bg-green-500/10 border-green-500/50 md:-translate-y-4 shadow-2xl shadow-green-500/10'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  {mod.featured && (
                    <span className="self-start text-[10px] uppercase tracking-[0.2em] font-bold text-black bg-green-400 px-3 py-1 rounded-full mb-3 md:mb-4">
                      Más especial
                    </span>
                  )}
                  {/* Cabecera: en móvil título y precio en una fila para comparar de un vistazo */}
                  <div className="flex items-center justify-between gap-3 md:block">
                    <h3 className="text-xl md:text-2xl font-bold text-white md:mb-2">{mod.title}</h3>
                    <div className="text-right md:text-left md:mb-6 shrink-0">
                      <span className="text-3xl md:text-4xl font-black text-green-400">{mod.price}</span>
                      <span className="block md:inline text-xs md:text-sm text-gray-400 md:ml-2">{mod.unit}</span>
                    </div>
                  </div>
                  <p className="hidden md:block text-gray-300 font-light leading-relaxed">{mod.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="text-gray-400 font-light text-center mt-8 md:mt-16 max-w-2xl mx-auto">
            Con el precio mensual, en el individual estàn incluidas tantas clases cuantos son las semanas del mes. Para las clases en pareja y grupales si cae en un festivo no hay clase y no si recupera ni discuenta.
          </p>
        </div>
      </section>

      {/* CLUB MUSICAL */}
      <section className="relative w-full px-6 md:px-24 py-24 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/kidpampum2.jpg"
            alt="Club Musical Kid Pam Pum"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-4">Club Musical</h2>
              <p className="text-gray-200 font-light text-lg">
                El corazón de Kid Pam Pum: improvisación, creación colectiva, ritmo y comunidad.
              </p>
              <p className="text-gray-400 font-light mt-2">
                Lunes, miércoles y viernes · de 17:00 a 19:00
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Cuotas por horas */}
            <FadeIn delay={150}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md h-full">
                <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wide">Cuotas mensuales</h3>
                <p className="text-sm text-gray-400 mb-6">Cuantas más horas se comparten, menor es el coste por hora.</p>
                <ul className="divide-y divide-white/10">
                  {CLUB_HOURS.map((row) => (
                    <li key={row.hours} className="flex items-center justify-between py-3">
                      <span className="text-gray-300">{row.hours} / semana</span>
                      <span className="font-bold text-green-400">{row.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Matrícula */}
            <FadeIn delay={300}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md h-full">
                <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wide">Matrícula anual</h3>
                <p className="text-sm text-gray-400 mb-6">Se realiza una única vez por curso. El importe depende del momento de incorporación.</p>
                <ul className="divide-y divide-white/10">
                  {MATRICULA.map((row) => (
                    <li key={row.period} className="flex items-center justify-between py-3">
                      <span className="text-gray-300">{row.period}</span>
                      <span className="font-bold text-green-400">{row.price}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-500 mt-6 leading-relaxed">
                  El Club, las clases grupales y en pareja siguen el calendario escolar. Las clases individuales garantizan las sesiones del mes y recuperan los festivos en una fecha acordada.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA: ADULTI + RESERVA */}
      <section className="relative w-full flex items-center justify-center px-4 md:px-24 py-20 mt-1">

        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/kidpampum3.jpg"
            alt="Club Musical Kid Pam Pum"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm"></div>
        </div>

        <div className="relative z-10 w-full max-w-3xl bg-white/5 border border-white/10 p-8 md:p-14 rounded-3xl backdrop-blur-md shadow-2xl text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              También para <span className="text-green-500">adultos sin niños</span>
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed mb-4">
              «Siempre quise aprender música.» «Quiero volver a disfrutar tocando.» Para todas esas personas existe un espacio aquí, sin infantilismos y respetando la forma de aprender de cada una.
            </p>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              Sabemos que elegir un espacio educativo merece tiempo. Por eso recomendamos visitar la escuela: Kid Pam Pum se entiende mucho mejor cuando se vive.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="mt-10 p-6 bg-white/10 rounded-2xl border border-white/20 inline-block w-full sm:w-auto">
              <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">Reserva una experiencia de prueba</p>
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
