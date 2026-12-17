import { useState } from 'react';
import { motion } from 'framer-motion';

// Pon aquí su nombre completo (no importa si lo escribe con o sin tildes/mayúsculas)
const NOMBRE_AUTORIZADO = 'Lisnell Noguera'; // <-- Completa con su nombre y apellidos reales
const FECHA_AUTORIZADA = '2026-04-04'; // 4 de abril de 2026
const STORAGE_KEY = 'acceso_carta_autorizado';

// Limpia mayúsculas, tildes y espacios extra para evitar errores al escribir en el teléfono
function normalizarTexto(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

export default function AccesoPrivado({ children }) {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [autorizado, setAutorizado] = useState(
    () => localStorage.getItem(STORAGE_KEY) === 'true'
  );
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const nombreValido =
      normalizarTexto(nombre) === normalizarTexto(NOMBRE_AUTORIZADO);
    const fechaValida = fecha === FECHA_AUTORIZADA;

    if (nombreValido && fechaValida) {
      localStorage.setItem(STORAGE_KEY, 'true');
      setAutorizado(true);
      setError('');
    } else {
      setError(
        'Uno de los datos no coincide. Piensa bien en tu nombre completo y en el día en que empezó todo.'
      );
    }
  };

  if (autorizado) {
    return <>{children}</>;
  }

  return (
    <main className="min-h-screen bg-[#fdfbf7] flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-sm bg-[#fcf8f2] border border-[#e8dcc7] rounded-lg shadow-xl p-8"
      >
        <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#9c2727] text-white flex items-center justify-center shadow-md font-serif text-lg">
          ❤️
        </div>

        <h1 className="text-2xl font-serif text-[#4a3f35] italic mb-2">
          Una sorpresa privada
        </h1>
        <p className="text-sm text-[#6b5c4f] font-light leading-relaxed mb-6">
          Para abrir esta carta, confirma que eres tú.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <div>
            <label className="block text-xs font-serif text-[#6b5c4f] mb-1 italic">
              Tu nombre completo
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Escribe tu nombre y apellidos"
              required
              className="w-full px-4 py-3 rounded-md bg-white border border-[#d8c7b0] text-[#4a3f35] text-sm focus:outline-none focus:border-[#9c2727]"
            />
          </div>

          <div>
            <label className="block text-xs font-serif text-[#6b5c4f] mb-1 italic">
              ¿Qué día te escribí por primera vez?
            </label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-md bg-white border border-[#d8c7b0] text-[#4a3f35] text-sm focus:outline-none focus:border-[#9c2727]"
            />
          </div>

          {error && (
            <p className="text-xs text-[#9c2727] italic text-center mt-1">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full mt-2 bg-[#9c2727] hover:bg-[#7a1f1f] text-white py-3 rounded-full text-sm font-medium shadow-md transition-colors cursor-pointer"
          >
            Abrir carta
          </button>
        </form>
      </motion.div>
    </main>
  );
}