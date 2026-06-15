import { Link } from 'react-router'

const PaginaNoEncontrada = () => {
  return (
    <section className="flex flex-col items-center justify-center py-20 sm:py-24 text-center px-4">
      <p className="text-7xl sm:text-8xl font-black text-[#b9daff] mb-4">404</p>
      <h1 className="text-xl sm:text-2xl font-bold text-[#0e1d58] mb-2">
        Página no encontrada
      </h1>
      <p className="text-gray-500 text-sm mb-8 max-w-sm">
        La ruta que intentas visitar no existe. Verifica la URL o regresa al inicio.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Link
          to="/"
          className="bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm text-center"
        >
          Ir al Inicio
        </Link>
        <Link
          to="/estudiantes"
          className="bg-white border border-[#b9daff] hover:bg-[#eaf5ff] text-[#0e1d58] font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm text-center"
        >
          Ver Estudiantes
        </Link>
      </div>
    </section>
  )
}

export default PaginaNoEncontrada
