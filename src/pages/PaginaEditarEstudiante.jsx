import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { useEstudiantes } from '../hooks/useEstudiantes'

const CARRERAS = [
  'Ingeniería de Software',
  'Diseño Digital',
  'Redes y Comunicaciones',
  'Electrónica Industrial',
  'Administración de Empresas',
  'Contabilidad'
]

const PaginaEditarEstudiante = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { buscarEstudiante, editarEstudiante } = useEstudiantes()

  const [form, setForm] = useState(null)
  const [noEncontrado, setNoEncontrado] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState(null)

  useEffect(() => {
    const estudiante = buscarEstudiante(id)
    if (!estudiante) {
      setNoEncontrado(true)
    } else {
      setForm(estudiante)
    }
  }, [id])

  const alCambiar = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  const alEnviar = (event) => {
    event.preventDefault()
    setErrorEnvio(null)
    const exito = editarEstudiante(id, form)
    if (exito) {
      navigate(`/estudiantes/${id}`)
    } else {
      setErrorEnvio('No se pudo actualizar el estudiante.')
    }
  }

  if (noEncontrado) {
    return (
      <div className="text-center py-16">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-[#0e1d58] mb-2">Estudiante no encontrado</h1>
        <Link to="/estudiantes" className="text-[#1c4cff] hover:underline text-sm">
          Volver al listado
        </Link>
      </div>
    )
  }

  if (!form) {
    return <p className="text-center text-gray-500 py-8">Cargando...</p>
  }

  return (
    <section className="max-w-2xl mx-auto">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-[#1c4cff] transition-colors">Inicio</Link>
        <span>/</span>
        <Link to="/estudiantes" className="hover:text-[#1c4cff] transition-colors">Estudiantes</Link>
        <span>/</span>
        <Link to={`/estudiantes/${id}`} className="hover:text-[#1c4cff] transition-colors truncate max-w-[120px]">{form.nombre}</Link>
        <span>/</span>
        <span className="text-[#0e1d58] font-medium">Editar</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[#0e1d58] mb-6">Editar Estudiante</h1>

      {errorEnvio && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
          ⚠️ {errorEnvio}
        </div>
      )}

      <form onSubmit={alEnviar} className="bg-white border border-[#b9daff] rounded-2xl p-5 sm:p-6 flex flex-col gap-5">

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-[#0e1d58]">Nombre completo *</span>
          <input
            id="edit-nombre"
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={alCambiar}
            required
            className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-[#0e1d58]">Correo electrónico *</span>
          <input
            id="edit-correo"
            type="email"
            name="correo"
            value={form.correo}
            onChange={alCambiar}
            required
            className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-[#0e1d58]">Carrera *</span>
            <select
              id="edit-carrera"
              name="carrera"
              value={form.carrera}
              onChange={alCambiar}
              required
              className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent bg-white"
            >
              <option value="">Selecciona una carrera</option>
              {CARRERAS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-[#0e1d58]">Ciudad *</span>
            <input
              id="edit-ciudad"
              type="text"
              name="ciudad"
              value={form.ciudad}
              onChange={alCambiar}
              required
              className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-[#0e1d58]">Nota (0 – 20) *</span>
          <input
            id="edit-nota"
            type="number"
            name="nota"
            value={form.nota}
            onChange={alCambiar}
            min="0"
            max="20"
            step="0.5"
            required
            className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
          />
        </label>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            id="btn-actualizar"
            type="submit"
            className="flex-1 bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            Actualizar
          </button>
          <Link
            to={`/estudiantes/${id}`}
            className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  )
}

export default PaginaEditarEstudiante
