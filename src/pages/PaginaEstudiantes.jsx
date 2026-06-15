import { useState } from 'react'
import { Link } from 'react-router'
import { useEstudiantes } from '../hooks/useEstudiantes'
import TarjetaEstudiante from '../components/TarjetaEstudiante'

const PaginaEstudiantes = () => {
  const { estudiantes, cargando, error, borrarEstudiante } = useEstudiantes()
  const [busqueda, setBusqueda] = useState('')

  const filtrados = estudiantes.filter(s =>
    s.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    s.carrera.toLowerCase().includes(busqueda.toLowerCase()) ||
    s.ciudad.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0e1d58]">Lista de Estudiantes</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {estudiantes.length} estudiante{estudiantes.length !== 1 ? 's' : ''} registrado{estudiantes.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link
          to="/estudiantes/nuevo"
          className="bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm self-start sm:self-auto shrink-0"
        >
          + Nuevo Estudiante
        </Link>
      </div>

      <input
        id="busqueda-estudiantes"
        type="text"
        placeholder="Buscar por nombre, carrera o ciudad..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full border border-[#b9daff] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent bg-white text-[#0e1d58] placeholder-gray-400"
      />

      {cargando && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-4xl mb-3">⏳</p>
          <p className="text-sm">Cargando estudiantes...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
          ⚠️ {error}
        </div>
      )}

      {!cargando && !error && filtrados.length === 0 && (
        <div className="text-center py-12">
          <p className="text-5xl mb-4">🎓</p>
          <p className="text-gray-500 font-medium text-sm">
            {busqueda ? 'No se encontraron estudiantes con ese criterio.' : 'No hay estudiantes registrados.'}
          </p>
          {!busqueda && (
            <Link
              to="/estudiantes/nuevo"
              className="inline-block mt-4 bg-[#3e76ff] text-white font-semibold px-5 py-2 rounded-lg hover:bg-[#1c4cff] transition-colors text-sm"
            >
              Registrar primer estudiante
            </Link>
          )}
        </div>
      )}

      {!cargando && !error && filtrados.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtrados.map(estudiante => (
            <TarjetaEstudiante
              key={estudiante.id}
              estudiante={estudiante}
              alEliminar={borrarEstudiante}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default PaginaEstudiantes
