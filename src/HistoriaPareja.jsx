import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HistoriaPareja({ fechaNoviazgo }) {
  const [indexFoto, setIndexFoto] = useState(0);

  const [tiempoVivo, setTiempoVivo] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const polaroids = [
    { id: 1, img: "/f1.jpeg", caption: "Amor de mi vida" },
    { id: 2, img: "/f7.jpeg", caption: "Te amo mi cielo" },
    { id: 3, img: "/f6.jpeg", caption: "Feliz de estar a tu lado" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndexFoto((prev) => (prev + 1) % polaroids.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [polaroids.length]);

  useEffect(() => {
    if (!fechaNoviazgo) return;

    const actualizarReloj = () => {
      const ahora = new Date();
      const diferenciaMs = ahora - fechaNoviazgo;

      const dias = Math.floor(diferenciaMs / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenciaMs / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diferenciaMs / 1000 / 60) % 60);
      const segundos = Math.floor((diferenciaMs / 1000) % 60);

      setTiempoVivo({ days: dias, hours: horas, minutes: minutos, seconds: segundos });
    };

    const relojTimer = setInterval(actualizarReloj, 1000);
    return () => clearInterval(relojTimer);
  }, [fechaNoviazgo]);

  return (
    <div className="w-full flex flex-col items-center pb-12">

      <div className="w-full max-w-md h-[420px] flex justify-center relative mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={polaroids[indexFoto].id}
            initial={{ opacity: 0, x: 40, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            exit={{ opacity: 0, x: -40, rotate: -5 }}
            transition={{ duration: 0.6 }}
            className="absolute w-72 bg-white p-4 shadow-xl"
          >
            <div className="w-full h-64 bg-gray-200 overflow-hidden flex items-center justify-center">
              <img src={polaroids[indexFoto].img} alt="César y Lisnell" className="w-full h-full object-cover" />
            </div>
            <p className="text-center text-[#4a3f35] font-serif mt-4 text-lg">
              {polaroids[indexFoto].caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 text-center px-4 min-h-[160px]">
        {!fechaNoviazgo ? (
           <>
             <h3 className="text-2xl font-serif text-[#4a3f35] mb-8">
               A partir de hoy, contamos los mejores
             </h3>
             <div className="flex justify-center gap-6 text-[#8b2323] font-serif">
               <div className="flex flex-col items-center"><span className="text-5xl">0</span><span className="text-sm tracking-widest uppercase mt-2 text-[#6b5c4f]">Años</span></div>
               <div className="flex flex-col items-center"><span className="text-5xl">0</span><span className="text-sm tracking-widest uppercase mt-2 text-[#6b5c4f]">Meses</span></div>
               <div className="flex flex-col items-center"><span className="text-5xl">0</span><span className="text-sm tracking-widest uppercase mt-2 text-[#6b5c4f]">Días</span></div>
             </div>
             <h3 className="text-2xl font-serif text-[#4a3f35] mt-8 italic">
               de nuestra historia juntos
             </h3>
           </>
        ) : (
           <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
             <h3 className="text-2xl font-serif text-[#4a3f35] mb-8">
               Llevamos siendo novios exactamente:
             </h3>
             <div className="flex justify-center gap-4 text-[#8b2323] font-serif">
               <div className="flex flex-col items-center w-16"><span className="text-4xl">{tiempoVivo.days}</span><span className="text-xs tracking-widest uppercase mt-2 text-[#6b5c4f]">Días</span></div>
               <span className="text-4xl">:</span>
               <div className="flex flex-col items-center w-16"><span className="text-4xl">{tiempoVivo.hours}</span><span className="text-xs tracking-widest uppercase mt-2 text-[#6b5c4f]">Horas</span></div>
               <span className="text-4xl">:</span>
               <div className="flex flex-col items-center w-16"><span className="text-4xl">{tiempoVivo.minutes}</span><span className="text-xs tracking-widest uppercase mt-2 text-[#6b5c4f]">Min</span></div>
               <span className="text-4xl">:</span>
               <div className="flex flex-col items-center w-16"><span className="text-4xl">{tiempoVivo.seconds}</span><span className="text-xs tracking-widest uppercase mt-2 text-[#6b5c4f]">Seg</span></div>
             </div>
             <h3 className="text-2xl font-serif text-[#4a3f35] mt-8 italic">
               ¡y contando! ❤️
             </h3>
           </motion.div>
        )}
      </div>

    </div>
  );
}