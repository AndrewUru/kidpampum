const Page = () => {
  return (
    <main>
      {/* Hero Section con Immagine di Sfondo */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">

        {/* L'IMMAGINE DI SFONDO */}
        {/* Sostituisci '/percorso/tua-immagine.jpg' con il link reale quando lo avrai */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-top"
          style={{
            backgroundImage: "url('/tuo-sfondo-musica.jpg')", // Qui metterai il tuo href
          }}
        >
          {/* OVERLAY OSCURANTE: 'bg-black/60' rende l'immagine scura al 60% */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* CONTENUTO SOPRA L'IMMAGINE */}
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            ¡Bienvenidos a <span className="text-green-600">KidPamPum</span>!
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light">
            Donde la música se convierte en un juego y cada nota es una nueva aventura.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
              Descubre los cursos
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 backdrop-blur-sm font-bold py-3 px-8 rounded-full transition-all">
              Conócenos
            </button>
          </div>
        </div>
      </section>

      {/* Una sezione bianca sotto per "staccare" */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Música para soñar y crecer</h2>
          <p className="text-gray-600 leading-relaxed">
            Aquí es donde Fredy Plata y su equipo guían a los pequeños en un viaje
            mágico a través de los sonidos, el ritmo y la creatividad.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Page;
