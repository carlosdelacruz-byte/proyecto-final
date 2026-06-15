import { Link } from 'react-router'

const TarjetaEstudiante = ({ estudiante, alEliminar }) => {
  const { id, nombre, correo, carrera, ciudad, nota } = estudiante

  const colorNota = (nota) => {
    const n = Number(nota)
    if (n >= 18) return 'bg-green-100 text-green-800 border-green-200'
    if (n >= 14) return 'bg-[#eaf5ff] text-[#1236c1] border-[#b9daff]'
    if (n >= 11) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    return 'bg-red-100 text-red-800 border-red-200'
  }

  return (
    <article className="bg-white border border-[#b9daff] rounded-xl p-4 flex flex-col gap-3 hover:shadow-md hover:border-[#3e76ff] transition-all">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-[#0e1d58] text-base leading-tight truncate">{nombre}</h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{correo}</p>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full border shrink-0 ${colorNota(nota)}`}>
          {nota}/20
        </span>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <span className="bg-[#eaf5ff] text-[#183597] px-2 py-1 rounded-md truncate max-w-full">
          📚 {carrera}
        </span>
        <span className="bg-[#eaf5ff] text-[#183597] px-2 py-1 rounded-md">
          📍 {ciudad}
        </span>
      </div>

      <div className="flex gap-1.5 pt-1 border-t border-[#eaf5ff]">
        <Link
          to={`/estudiantes/${id}`}
          className="flex-1 text-center text-xs font-medium text-[#1c4cff] hover:bg-[#eaf5ff] py-2 rounded-lg transition-colors"
        >
          Ver
        </Link>
        <Link
          to={`/estudiantes/${id}/editar`}
          className="flex-1 text-center text-xs font-medium text-[#2048f1] hover:bg-[#d8ebff] py-2 rounded-lg transition-colors"
        >
          ✏️ Editar
        </Link>
        <button
          onClick={() => alEliminar(id)}
          className="flex-1 text-center text-xs font-medium text-red-600 hover:bg-red-50 py-2 rounded-lg transition-colors"
        >
          🗑️ Eliminar
        </button>
      </div>
    </article>
  )
}

export default TarjetaEstudiante
