import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { useEstudiantes } from '../hooks/useEstudiantes'

const PaginaDetalleEstudiante = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { buscarEstudiante, borrarEstudiante } = useEstudiantes()

  const [estudiante, setEstudiante] = useState(null)
  const [noEncontrado, setNoEncontrado] = useState(false)

  useEffect(() => {
    const encontrado = buscarEstudiante(id)
    if (!encontrado) {
      setNoEncontrado(true)
    } else {
      setEstudiante(encontrado)
    }
  }, [id])

  const etiquetaNota = (nota) => {
    const n = Number(nota)
    if (n >= 18) return { etiqueta: 'Excelente', color: 'bg-green-100 text-green-800 border-green-200' }
    if (n >= 14) return { etiqueta: 'Bueno', color: 'bg-[#eaf5ff] text-[#1236c1] border-[#b9daff]' }
    if (n >= 11) return { etiqueta: 'Regular', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' }
    return { etiqueta: 'Desaprobado', color: 'bg-red-100 text-red-800 border-red-200' }
  }

  const alEliminar = () => {
    borrarEstudiante(id)
    navigate('/estudiantes')
  }

  if (noEncontrado) {
    return (
      <div className="text-center py-16">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-[#0e1d58] mb-2">Estudiante no encontrado</h1>
        <p className="text-gray-500 text-sm mb-4">El ID indicado no corresponde a ningún registro.</p>
        <Link to="/estudiantes" className="text-[#1c4cff] hover:underline text-sm">
          Volver al listado
        </Link>
      </div>
    )
  }

  if (!estudiante) {
    return <p className="text-center text-gray-500 py-8">Cargando...</p>
  }

  const infoNota = etiquetaNota(estudiante.nota)

  return (
    <section className="max-w-2xl mx-auto">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-[#1c4cff] transition-colors">Inicio</Link>
        <span>/</span>
        <Link to="/estudiantes" className="hover:text-[#1c4cff] transition-colors">Estudiantes</Link>
        <span>/</span>
        <span className="text-[#0e1d58] font-medium truncate max-w-[160px]">{estudiante.nombre}</span>
      </nav>

      <article className="bg-white border border-[#b9daff] rounded-2xl overflow-hidden">

        <div className="bg-[#0e1d58] px-5 sm:px-6 py-7 sm:py-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#3e76ff] flex items-center justify-center text-white text-xl sm:text-2xl font-bold shrink-0">
              {estudiante.nombre.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h1 className="text-white text-xl sm:text-2xl font-bold truncate">{estudiante.nombre}</h1>
              <p className="text-white/70 text-sm truncate">{estudiante.correo}</p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Carrera</span>
            <span className="text-[#0e1d58] font-medium text-sm">📚 {estudiante.carrera}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Ciudad</span>
            <span className="text-[#0e1d58] font-medium text-sm">📍 {estudiante.ciudad}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Correo</span>
            <span className="text-[#0e1d58] font-medium text-sm break-all">{estudiante.correo}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Nota</span>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[#0e1d58] font-bold text-xl">{estudiante.nota}/20</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${infoNota.color}`}>
                {infoNota.etiqueta}
              </span>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex flex-col sm:flex-row gap-3">
          <Link
            to={`/estudiantes/${id}/editar`}
            className="flex-1 text-center bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            ✏️ Editar
          </Link>
          <button
            id="btn-eliminar-detalle"
            onClick={alEliminar}
            className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2.5 rounded-lg transition-colors text-sm border border-red-200"
          >
            🗑️ Eliminar
          </button>
          <Link
            to="/estudiantes"
            className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            ← Volver
          </Link>
        </div>
      </article>
    </section>
  )
}

export default PaginaDetalleEstudiante
