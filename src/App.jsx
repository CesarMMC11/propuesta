import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HistoriaPareja from './HistoriaPareja';
import CartaPropuesta from './CartaPropuesta';
import AccesoPrivado from './AccesoPrivado';
import CierreHistoria from './CierreHistoria';

const FECHA_STORAGE_KEY = 'fecha_noviazgo_oficial';

function App() {
  const [fechaNoviazgo, setFechaNoviazgo] = useState(() => {
    const guardada = localStorage.getItem(FECHA_STORAGE_KEY);
    return guardada ? new Date(guardada) : null;
  });

  // Estado para controlar qué foto está al frente (inicia con la 2 al frente)
  const [fotoFrente, setFotoFrente] = useState(2);

  const handleAceptarPropuesta = () => {
    if (fechaNoviazgo) return; // Evita sobreescribir la fecha original
    const ahora = new Date();
    localStorage.setItem(FECHA_STORAGE_KEY, ahora.toISOString());
    setFechaNoviazgo(ahora);
  };

  return (
    <AccesoPrivado>
      <main className="min-h-screen bg-[#fdfbf7] flex flex-col items-center font-sans overflow-x-hidden">

        {/* SECCIÓN INICIAL CENTRADA */}
        <section className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6 py-10">
          <p className="text-[#6b5c4f] font-serif text-lg leading-relaxed max-w-md mb-8 italic">
            "Porque desde aquel 4 de abril del 2026, supe que serías tú, supe que eras la mujer con la cual quiero compartir el resto de mi vida, desde los buenos momentos hasta los peores, desde la salud, hasta la enfermedad. Desde nuestra primera salida, donde los nervios estaban al 100 pero siempre tuve presente que eras mi sueño hecho realidad, desde ese día me enamoré de tus ojos, de tu ser, de tu alma; por eso supe que desde ese instante, esta carta sería:"
          </p>

          <span className="text-red-500 text-2xl mb-4">❤️</span>
          <h1 className="text-3xl font-serif text-[#4a3f35] italic">
            Para el amor de mi vida
          </h1>

          <p className="mt-12 text-sm text-[#8b2323] tracking-widest uppercase animate-pulse">
            Desliza hacia abajo
          </p>

          {/* FOTOS INTERACTIVAS Y CENTRADAS */}
          <div className="mt-12 relative w-[300px] h-[340px] mx-auto">

            {/* Polaroid 1 (Izquierda / Arriba) */}
            <div
              onClick={() => setFotoFrente(1)}
              className={`absolute left-0 top-0 w-56 bg-white p-3 cursor-pointer transition-all duration-500 ease-out select-none ${
                fotoFrente === 1
                  ? 'z-30 shadow-2xl rotate-[-2deg] translate-x-6 translate-y-8 scale-105'
                  : 'z-10 shadow-md rotate-[-6deg] translate-x-0 translate-y-0 hover:-translate-y-1'
              }`}
            >
              <div className="w-full h-56 bg-gray-200 overflow-hidden pointer-events-none">
                <img src="/f4.jpeg" alt="Mi amor mas honesto" className="w-full h-full object-cover" />
              </div>
              <p className="text-center text-[#4a3f35] font-serif mt-3 text-sm pointer-events-none">
               Mi amor mas honesto
              </p>
            </div>

            {/* Polaroid 2 (Derecha / Abajo) */}
            <div
              onClick={() => setFotoFrente(2)}
              className={`absolute right-0 bottom-0 w-56 bg-white p-3 cursor-pointer transition-all duration-500 ease-out select-none ${
                fotoFrente === 2
                  ? 'z-30 shadow-2xl rotate-[3deg] -translate-x-6 -translate-y-8 scale-105'
                  : 'z-10 shadow-md rotate-[6deg] translate-x-0 translate-y-0 hover:-translate-y-1'
              }`}
            >
              <div className="w-full h-56 bg-gray-200 overflow-hidden pointer-events-none">
                <img src="/f5.jpeg" alt="Mi sueño hecho realidad" className="w-full h-full object-cover" />
              </div>
              <p className="text-center text-[#4a3f35] font-serif mt-3 text-sm pointer-events-none">
                Mi sueño hecho realidad
              </p>
            </div>

          </div>
        </section>

        <section className="w-full">
          <HistoriaPareja fechaNoviazgo={fechaNoviazgo} />
        </section>

        <section className="w-full pt-10 pb-16 flex justify-center">
          <CartaPropuesta
            onDijoQueSi={handleAceptarPropuesta}
            yaAceptado={Boolean(fechaNoviazgo)}
          />
        </section>

        {/* SECCIÓN FINAL (Oculta hasta que presione "Sí, quiero") */}
        <AnimatePresence>
          {fechaNoviazgo && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-full pb-24 flex flex-col items-center px-6"
            >
              {/* Foto Final */}
              <div className="w-full max-w-sm bg-white p-4 shadow-xl transform rotate-2">
                <div className="w-full h-80 bg-gray-200 overflow-hidden flex items-center justify-center">
                  <img src="/f2.jpeg" alt="Final" className="w-full h-full object-cover" />
                </div>
                <p className="text-center text-[#8b2323] font-serif mt-6 mb-2 text-xl italic leading-relaxed">
                  Gracias por compartir<br/>tu vida conmigo
                </p>
              </div>

              {/* Texto, carrusel de fotos, video y cierre */}
              <CierreHistoria />
            </motion.section>
          )}
        </AnimatePresence>

      </main>
    </AccesoPrivado>
  );
}

export default App;