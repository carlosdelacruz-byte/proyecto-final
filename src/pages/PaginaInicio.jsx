import { Link } from 'react-router'
import { useEstudiantes } from '../hooks/useEstudiantes'

const PaginaInicio = () => {
  const { estudiantes, cargando } = useEstudiantes()

  const totalEstudiantes = estudiantes.length

  const promedioNotas = estudiantes.length > 0
    ? (estudiantes.reduce((acc, s) => acc + Number(s.nota), 0) / estudiantes.length).toFixed(1)
    : '—'

  const aprobados = estudiantes.filter(s => Number(s.nota) >= 11).length

  const conteoCarreras = estudiantes.reduce((acc, s) => {
    acc[s.carrera] = (acc[s.carrera] || 0) + 1
    return acc
  }, {})

  const carreraMasComun = Object.keys(conteoCarreras).length > 0
    ? Object.entries(conteoCarreras).sort((a, b) => b[1] - a[1])[0][0]
    : '—'

  const estadisticas = [
    { etiqueta: 'Total de Estudiantes', valor: totalEstudiantes, icono: '🎓' },
    { etiqueta: 'Promedio de Notas', valor: promedioNotas, icono: '📊' },
    { etiqueta: 'Aprobados', valor: aprobados, icono: '✅' },
    { etiqueta: 'Carrera más cursada', valor: carreraMasComun, icono: '📚', pequeño: true },
  ]

  return (
    <section className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0e1d58] mb-2">
          Bienvenido al Sistema de Gestión
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Administra el registro de estudiantes del bootcamp. Agrega, edita y consulta la información fácilmente.
        </p>
      </div>

      {cargando ? (
        <p className="text-center text-gray-500 py-8">Cargando estadísticas...</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {estadisticas.map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-[#b9daff] rounded-xl p-4 sm:p-5 flex flex-col gap-1"
            >
              <span className="text-xl sm:text-2xl">{stat.icono}</span>
              <span className={`font-bold text-[#0e1d58] leading-tight ${stat.pequeño ? 'text-sm sm:text-base' : 'text-2xl sm:text-3xl'}`}>
                {stat.valor}
              </span>
              <span className="text-xs sm:text-sm text-gray-500">{stat.etiqueta}</span>
            </div>
          ))}
        </div>
      )}

      <div className="bg-[#0e1d58] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <h2 className="text-white text-lg sm:text-xl font-bold mb-1">
            ¿Listo para gestionar estudiantes?
          </h2>
          <p className="text-white/70 text-sm">
            Accede al listado completo o registra un nuevo estudiante.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Link
            to="/estudiantes"
            className="bg-white text-[#0e1d58] font-semibold px-5 py-2.5 rounded-lg hover:bg-[#eaf5ff] transition-colors text-sm text-center"
          >
            Ver Estudiantes
          </Link>
          <Link
            to="/estudiantes/nuevo"
            className="bg-[#3e76ff] text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-[#1c4cff] transition-colors text-sm text-center"
          >
            + Nuevo Estudiante
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PaginaInicio
