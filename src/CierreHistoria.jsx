import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CierreHistoria() {
  const [indexFoto, setIndexFoto] = useState(0);
  const videoRef = useRef(null);

  // Ajusta o agrega aquí las fotos de la carpeta public/ que quieras mostrar al final
  const fotosFinales = [
    { id: 1, img: '/f8.jpeg', caption: 'Siempre de tu mano' },
    { id: 2, img: '/f9.jpeg', caption: 'Nuestro equipo' },
    { id: 3, img: '/f10.jpeg', caption: 'Siempre juntos' },
  ];

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndexFoto((prev) => (prev + 1) % fotosFinales.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, [fotosFinales.length]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.play().catch(() => {
      // Se reproducirá al tocarlo si el navegador lo impide inicialmente
    });
  }, []);

  const handleTogglePlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 flex flex-col items-center text-center px-4">
      {/* Texto principal */}
      <p className="text-[#6b5c4f] font-serif text-lg leading-relaxed italic">
        Hoy dejamos de ser 2 para convertirnos en 1, en una relación de amor. Hoy 19 de diciembre inicia una nueva etapa para los dos: que sean años de felicidad plena, y por más discusiones que existan en el camino, siempre elegirnos uno al otro, porque somos un equipo. Desde hoy quiero vivir todas las etapas contigo: hoy la de novios, comprometernos y casarnos, tener nuestra casita juntos, tener hermosos hijos que tengan tu mirada y tus ojos, y vivir una vida plena de cariño y amor hasta el final de mis días. Estoy logrando ser mejor cada día, sigo superándome y todo es gracias a tu presencia, porque eres ese rayito de sol que calienta mi alma en un día frío; eso eres en mi vida: eres mi camino, eres mi estrella, eres mi luz.
      </p>

      {/* Carrusel de fotos polaroid (una por una) */}
      <div className="w-full h-[400px] flex justify-center relative mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={fotosFinales[indexFoto].id}
            initial={{ opacity: 0, x: 40, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            exit={{ opacity: 0, x: -40, rotate: -5 }}
            transition={{ duration: 0.6 }}
            className="absolute w-72 bg-white p-4 shadow-xl"
          >
            <div className="w-full h-64 bg-gray-200 overflow-hidden flex items-center justify-center">
              <img
                src={fotosFinales[indexFoto].img}
                alt={fotosFinales[indexFoto].caption}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-center text-[#4a3f35] font-serif mt-4 text-lg">
              {fotosFinales[indexFoto].caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Texto entre la foto y el cierre */}
      <p className="mt-6 text-[#6b5c4f] font-serif text-lg leading-relaxed italic">
        Mi mayor deseo en la vida, es caminar siempre de tu mano hasta mi último suspiro y si existe vida después de la muerte, prometo volver a buscarte y encontrarte.
      </p>

      {/* Video silenciado en loop debajo del texto (pausa/reanuda solo al tocarlo) */}
      <div className="w-full max-w-xs mt-8 rounded-lg overflow-hidden shadow-xl bg-white p-2 border border-[#e8dcc7]">
        <video
          ref={videoRef}
          src="public/video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onClick={handleTogglePlay}
          className="w-full max-h-[420px] object-cover rounded bg-black cursor-pointer"
        >
        </video>
      </div>

      {/* Cierre final */}
      <p className="mt-10 text-2xl font-serif text-[#8b2323] leading-snug italic">
        Te amo cada día más, eres la novia más increíble del universo entero ❤️
      </p>
    </div>
  );
}