import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useEstudiantes } from '../hooks/useEstudiantes'

const FORM_VACIO = {
  nombre: '',
  correo: '',
  carrera: '',
  ciudad: '',
  nota: ''
}

const CARRERAS = [
  'Ingeniería de Software',
  'Diseño Digital',
  'Redes y Comunicaciones',
  'Electrónica Industrial',
  'Administración de Empresas',
  'Contabilidad'
]

const PaginaNuevoEstudiante = () => {
  const [form, setForm] = useState(FORM_VACIO)
  const [errorEnvio, setErrorEnvio] = useState(null)
  const { agregarEstudiante } = useEstudiantes()
  const navigate = useNavigate()

  const alCambiar = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  const alEnviar = (event) => {
    event.preventDefault()
    setErrorEnvio(null)
    const exito = agregarEstudiante(form)
    if (exito) {
      navigate('/estudiantes')
    } else {
      setErrorEnvio('No se pudo guardar el estudiante. Intenta de nuevo.')
    }
  }

  return (
    <section className="max-w-2xl mx-auto">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-[#1c4cff] transition-colors">Inicio</Link>
        <span>/</span>
        <Link to="/estudiantes" className="hover:text-[#1c4cff] transition-colors">Estudiantes</Link>
        <span>/</span>
        <span className="text-[#0e1d58] font-medium">Nuevo</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[#0e1d58] mb-6">Registrar Nuevo Estudiante</h1>

      {errorEnvio && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
          ⚠️ {errorEnvio}
        </div>
      )}

      <form onSubmit={alEnviar} className="bg-white border border-[#b9daff] rounded-2xl p-5 sm:p-6 flex flex-col gap-5">

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-[#0e1d58]">Nombre completo *</span>
          <input
            id="input-nombre"
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={alCambiar}
            placeholder="Ej. María García"
            required
            className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-[#0e1d58]">Correo electrónico *</span>
          <input
            id="input-correo"
            type="email"
            name="correo"
            value={form.correo}
            onChange={alCambiar}
            placeholder="Ej. nombre@tecsup.edu.pe"
            required
            className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-[#0e1d58]">Carrera *</span>
            <select
              id="select-carrera"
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
              id="input-ciudad"
              type="text"
              name="ciudad"
              value={form.ciudad}
              onChange={alCambiar}
              placeholder="Ej. Lima"
              required
              className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-[#0e1d58]">Nota (0 – 20) *</span>
          <input
            id="input-nota"
            type="number"
            name="nota"
            value={form.nota}
            onChange={alCambiar}
            placeholder="Ej. 16"
            min="0"
            max="20"
            step="0.5"
            required
            className="border border-[#b9daff] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e76ff] focus:border-transparent"
          />
        </label>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            id="btn-guardar"
            type="submit"
            className="flex-1 bg-[#3e76ff] hover:bg-[#1c4cff] text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            Guardar Estudiante
          </button>
          <Link
            to="/estudiantes"
            className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-lg transition-colors text-sm"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  )
}

export default PaginaNuevoEstudiante
