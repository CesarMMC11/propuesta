import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'lisnell_carta_aceptada';

export default function CartaPropuesta({ onDijoQueSi, yaAceptado = false }) {
  const [abierta, setAbierta] = useState(() => {
    return yaAceptado || localStorage.getItem(STORAGE_KEY) === 'true';
  });
  const [aceptado, setAceptado] = useState(() => {
    return yaAceptado || localStorage.getItem(STORAGE_KEY) === 'true';
  });

  useEffect(() => {
    if (yaAceptado) {
      setAbierta(true);
      setAceptado(true);
      localStorage.setItem(STORAGE_KEY, 'true');
    }
  }, [yaAceptado]);

  const dispararCorazones = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setAceptado(true);
    if (onDijoQueSi) onDijoQueSi();

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff0a54', '#ff477e', '#ff7096'],
        shapes: ['heart'],
        scalar: 2,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff0a54', '#ff477e', '#ff7096'],
        shapes: ['heart'],
        scalar: 2,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-[#fdfbf7] w-full min-h-[600px] mt-16">
      <div className="relative w-full max-w-sm h-[380px] flex flex-col items-center justify-end">

        {/* Fondo del sobre */}
        <div className="absolute inset-0 bg-[#e6ceaa] rounded shadow-md border border-[#cfae82] z-10 overflow-hidden">
          <svg
            className="absolute w-full h-full opacity-30 pointer-events-none"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <line x1="0" y1="0" x2="100" y2="100" stroke="#8b2323" strokeWidth="0.5" />
            <line x1="100" y1="0" x2="0" y2="100" stroke="#8b2323" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Botón de sello */}
        <AnimatePresence>
          {!abierta && (
            <motion.div
              exit={{ opacity: 0, scale: 0 }}
              className="absolute inset-0 flex items-center justify-center z-40"
            >
              <button
                onClick={() => setAbierta(true)}
                className="w-20 h-20 bg-[#9c2727] rounded-full text-white text-xs font-serif shadow-xl flex items-center justify-center border border-[#7a1f1f] hover:scale-105 transition-transform cursor-pointer"
              >
                Descúbrelo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Carta que emerge (z-30 para quedar completamente nítida sobre la solapa) */}
        <AnimatePresence>
          {abierta && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: -180, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute bottom-0 bg-[#fcf8f2] w-11/12 rounded shadow-2xl p-6 pb-10 text-center z-30 border border-[#e8dcc7]"
            >
              <div className="relative z-10">
                <p className="text-[#6b5c4f] font-light leading-relaxed mb-6 text-sm">
                  Hoy celebramos todo lo que hemos vivido, pero sobre todo, todo lo que aún nos queda por vivir. <br /><br />
                  Porque si llegar hasta aquí ha sido tan bonito, no puedo imaginar lo increíble que será seguir escribiendo esta historia, a tu lado.
                </p>
                <div className="mt-4">
                  <p className="text-lg font-serif text-[#8b2323] mb-6 italic">
                    ¿Te gustaría seguir escribiendo nuestra historia juntos?
                  </p>
                  {!aceptado ? (
                    <button
                      onClick={dispararCorazones}
                      className="bg-[#9c2727] hover:bg-[#7a1f1f] text-white px-8 py-3 rounded-full transition-colors duration-300 shadow-md font-medium text-sm cursor-pointer"
                    >
                      Sí, quiero ❤️
                    </button>
                  ) : (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-[#8b2323] font-serif text-xl mt-4"
                    >
                      ¡Sabía que dirías que sí!
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Solapa delantera del sobre */}
        <div
          className="absolute bottom-0 w-full h-[55%] bg-[#e6ceaa] z-20 pointer-events-none drop-shadow-md"
          style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 50% 40%, 0 0)' }}
        >
          <svg
            className="absolute w-full h-full opacity-40"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <line x1="0" y1="0" x2="50" y2="40" stroke="#a68c69" strokeWidth="1.5" />
            <line x1="100" y1="0" x2="50" y2="40" stroke="#a68c69" strokeWidth="1.5" />
          </svg>
        </div>

      </div>
    </div>
  );
}