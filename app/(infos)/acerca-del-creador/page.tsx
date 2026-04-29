import Image from 'next/image'
import FadeIn from '@/components/FadeIn'

export default function BiografiaPage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-green-500 selection:text-white pb-20">

      {/* SEZIONE 1: HERO (Immagine 1) */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-end px-6 md:px-24 pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/fredy1(2)(1).jpg"
            alt="Fredy Plata KidPamPum"
            fill
            // MAGIC TRICK: Se Fredy è sulla destra della foto, usa object-right.
            // Se è in alto, usa object-top. Se è a sinistra, object-left.
            // Puoi anche usare percentuali esatte come: object-[80%_center]
            className="object-cover object-top md:object-right"
            priority
          />
          {/* Su mobile mettiamo un overlay un po' più forte per garantire la lettura */}
          <div className="absolute inset-0 bg-black/70 md:bg-black/50"></div>
        </div>

        {/* Contenuto: Centrato su mobile, a Destra su Desktop */}
        <div className="relative z-10 w-full max-w-2xl text-center md:text-right mt-10 md:mt-20">
          <FadeIn>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              ¿Quizás conoces KidPamPum,<br/>
              <span className="text-green-500">¿pero conoces a quién dirige la familia?</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg md:text-2xl text-gray-300 font-light">
              Descubre la historia de Fredy Plata y cómo la música cambió su mundo.
            </p>
          </FadeIn>
        </div>
      </section>


      {/* SEZIONE 2: LE ORIGINI (Immagine 2) */}
      <section className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-24 py-20 mt-1 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/fredy3.jpg"
            alt="Fredy origini musica"
            fill
            // Il 'fixed' per il parallax su mobile spesso fa sgranare le foto su iOS.
            // L'ho rimosso per stabilità, ma ho lasciato l'object-position per non tagliare la faccia.
            className="object-cover object-top md:object-left"
          />
          {/* Su mobile il gradiente sfuma dal basso in alto. Su PC da sinistra a destra */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/30 md:bg-gradient-to-r md:from-black/90 md:via-black/70 md:to-transparent"></div>
        </div>

        {/* Contenuto: Centrato su mobile, a Sinistra su Desktop */}
        <div className="relative z-10 w-full max-w-3xl text-center md:text-left">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-green-500 mb-8">
              Mi vida cambió en el momento que conocí la música.
            </h2>
          </FadeIn>

          <div className="space-y-6 text-base md:text-xl text-gray-200 font-light leading-relaxed text-justify md:text-left">
            <FadeIn delay={150}>
              <p>
                Recuerdo perfectamente el momento, tenía 10 años y al igual que muchos niños de esta edad me costaba relacionarme con mis compañerxs. También tenía problemas de aprendizaje por falta de concentración.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <p>
                Un día entró un profesor al aula preguntando quién quería participar en el grupo de música. Quise participar tocando la trompeta y esa pequeña decisión lo cambió todo: me hizo pertenecer a un lugar y marcó objetivos que conseguían mantenerme motivado.
              </p>
            </FadeIn>
            <FadeIn delay={450}>
              <p>
                La música me enseñó el valor del esfuerzo y son infinitas las situaciones en las que me ha salvado, fue vital contar con ella en periodos tan turbios como la adolescencia; en ese momento sentí que la batería representaba mejor mi universo personal y a través de ella conseguí formarme como músico profesional.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>


      {/* SEZIONE 3: ANUK E LA DOCENZA (Immagine 3) */}
      <section className="relative min-h-screen w-full flex items-center justify-center px-4 md:px-24 py-20 mt-1">
        <div className="absolute inset-0 z-0">
          <Image
            src="/static/images/fredy4.jpg"
            alt="Fredy e Anuk"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        </div>

        {/* Contenuto Centrale dentro una "Glass Card" responsiva */}
        <div className="relative z-10 w-full max-w-4xl bg-black/40 md:bg-white/5 border border-white/10 p-6 md:p-14 rounded-2xl md:rounded-3xl backdrop-blur-md shadow-2xl">
          <FadeIn>
            <h2 className="text-2xl md:text-5xl font-bold text-white text-center mb-8 md:mb-10 leading-tight">
              ¿Cómo la vida me llevó a la docencia?
            </h2>
          </FadeIn>

          <div className="space-y-5 md:space-y-6 text-base md:text-lg text-gray-300 font-light leading-relaxed">
            <FadeIn delay={200}>
              <p>
                Siempre pensé que la música era el regalo más grande que me había dado la vida, pero llegó uno mucho mejor: <strong className="text-green-400 font-bold">Anuk</strong>. Él se ha convertido en mi maestro y fuente de inspiración.
              </p>
            </FadeIn>
            <FadeIn delay={350}>
              <p>
                Desde que nació; al igual que muchas familias que conocen los beneficios de la música en edades tempranas, deseaba que se interesara por ella, pero creo que la tenía tan presente que siempre deseaba emplear su tiempo en algo distinto. De modo que decidí cambiar de estrategia.
              </p>
            </FadeIn>
            <FadeIn delay={500}>
              <p>
                Lo más importante para un niño son sus amigos y el juego, así que empecé a dar clases de música a sus amigos. Observaba atentamente en casa los juegos que despertaban la atención de Anuk y los convertía en juegos musicales, los probaba con él y si veía interés los llevaba a nuestras reuniones grupales. Para entonces mi actividad principal eran los conciertos, pero en las clases encontré una vocación y progresivamente se han ido convirtiendo en mi universo.
              </p>
            </FadeIn>
            <FadeIn delay={650}>
              <p>
                Cada niñx o joven con quien tengo la oportunidad de compartir me enseña cuál es la mejor manera de acercarme a ellxs. Por suerte tengo muchxs maestrxs alrededor y cada vez el equipo es más grande.
              </p>
              <p className="mt-6 md:mt-8 text-lg md:text-xl text-white font-medium text-center">
                Si quieres formar parte seré muy feliz aprendiendo contigo.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

    </main>
  )
}