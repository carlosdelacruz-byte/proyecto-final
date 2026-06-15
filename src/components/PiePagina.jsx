const PiePagina = () => {
  const anio = new Date().getFullYear()

  return (
    <footer className="bg-[#0e1d58] text-white/70 text-sm mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          © {anio} <span className="text-white font-medium">GestiónEstudiantil</span>
        </p>
        <p className="text-white/50 text-xs text-center sm:text-right">
          Proyecto Final — Bootcamp Frontend · React + Vite + Tailwind CSS
        </p>
      </div>
    </footer>
  )
}

export default PiePagina
