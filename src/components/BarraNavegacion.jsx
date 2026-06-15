import { useState } from 'react'
import { NavLink } from 'react-router'

const BarraNavegacion = () => {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const claseNavLink = ({ isActive }) =>
    isActive
      ? 'bg-white text-[#0e1d58] font-semibold px-4 py-2 rounded-lg transition-colors text-sm'
      : 'text-white/80 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-colors text-sm'

  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header className="bg-[#0e1d58] shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">

          <NavLink to="/" onClick={cerrarMenu} className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-[#3e76ff] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">GE</span>
            </div>
            <span className="text-white font-bold text-base sm:text-lg tracking-tight">
              GestiónEstudiantil
            </span>
          </NavLink>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={claseNavLink}>
              Inicio
            </NavLink>
            <NavLink to="/estudiantes" className={claseNavLink}>
              Estudiantes
            </NavLink>
            <NavLink
              to="/estudiantes/nuevo"
              className="bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold px-4 py-2 rounded-lg transition-colors ml-2 text-sm"
            >
              + Nuevo
            </NavLink>
          </nav>

          <button
            id="btn-menu-movil"
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Abrir menú"
          >
            {menuAbierto ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {menuAbierto && (
          <nav className="md:hidden mt-3 pb-2 flex flex-col gap-1 border-t border-white/10 pt-3">
            <NavLink to="/" end className={claseNavLink} onClick={cerrarMenu}>
              Inicio
            </NavLink>
            <NavLink to="/estudiantes" className={claseNavLink} onClick={cerrarMenu}>
              Estudiantes
            </NavLink>
            <NavLink
              to="/estudiantes/nuevo"
              className="bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm text-center mt-1"
              onClick={cerrarMenu}
            >
              + Nuevo Estudiante
            </NavLink>
          </nav>
        )}
      </div>
    </header>
  )
}

export default BarraNavegacion
