const DATOS_INICIALES = [
  {
    id: crypto.randomUUID(),
    nombre: 'María García',
    correo: 'maria.garcia@tecsup.edu.pe',
    carrera: 'Ingeniería de Software',
    ciudad: 'Lima',
    nota: '17'
  },
  {
    id: crypto.randomUUID(),
    nombre: 'Carlos Rodríguez',
    correo: 'carlos.rodriguez@tecsup.edu.pe',
    carrera: 'Diseño Digital',
    ciudad: 'Arequipa',
    nota: '15'
  },
  {
    id: crypto.randomUUID(),
    nombre: 'Lucía Flores',
    correo: 'lucia.flores@tecsup.edu.pe',
    carrera: 'Redes y Comunicaciones',
    ciudad: 'Trujillo',
    nota: '19'
  },
  {
    id: crypto.randomUUID(),
    nombre: 'Diego Mamani',
    correo: 'diego.mamani@tecsup.edu.pe',
    carrera: 'Ingeniería de Software',
    ciudad: 'Cusco',
    nota: '14'
  },
  {
    id: crypto.randomUUID(),
    nombre: 'Ana Torres',
    correo: 'ana.torres@tecsup.edu.pe',
    carrera: 'Electrónica Industrial',
    ciudad: 'Lima',
    nota: '18'
  }
]

const CLAVE_STORAGE = 'proyecto_final_estudiantes'

export const obtenerEstudiantes = () => {
  const guardado = localStorage.getItem(CLAVE_STORAGE)
  if (!guardado) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(DATOS_INICIALES))
    return DATOS_INICIALES
  }
  return JSON.parse(guardado)
}

export const obtenerEstudiantePorId = (id) => {
  const estudiantes = obtenerEstudiantes()
  return estudiantes.find(s => s.id === id) || null
}

export const crearEstudiante = (datos) => {
  const estudiantes = obtenerEstudiantes()
  const nuevo = { ...datos, id: crypto.randomUUID() }
  const actualizado = [...estudiantes, nuevo]
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actualizado))
  return nuevo
}

export const actualizarEstudiante = (id, datos) => {
  const estudiantes = obtenerEstudiantes()
  const actualizado = estudiantes.map(s => s.id === id ? { ...s, ...datos } : s)
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actualizado))
  return actualizado.find(s => s.id === id)
}

export const eliminarEstudiante = (id) => {
  const estudiantes = obtenerEstudiantes()
  const actualizado = estudiantes.filter(s => s.id !== id)
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actualizado))
  return true
}
