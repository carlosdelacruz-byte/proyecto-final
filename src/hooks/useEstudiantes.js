import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import {
  obtenerEstudiantes,
  obtenerEstudiantePorId,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante
} from '../services/estudiantes'

export const useEstudiantes = () => {
  const [estudiantes, setEstudiantes] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    cargarEstudiantes()
  }, [])

  const cargarEstudiantes = () => {
    setCargando(true)
    setError(null)
    try {
      const datos = obtenerEstudiantes()
      setEstudiantes(datos)
    } catch (err) {
      setError('Error al cargar los estudiantes.')
      console.error(err)
    } finally {
      setCargando(false)
    }
  }

  const agregarEstudiante = (datos) => {
    try {
      crearEstudiante(datos)
      cargarEstudiantes()
      return true
    } catch (err) {
      setError('Error al crear el estudiante.')
      console.error(err)
      return false
    }
  }

  const editarEstudiante = (id, datos) => {
    try {
      actualizarEstudiante(id, datos)
      cargarEstudiantes()
      return true
    } catch (err) {
      setError('Error al actualizar el estudiante.')
      console.error(err)
      return false
    }
  }

  const borrarEstudiante = (id) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#1c4cff',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        try {
          eliminarEstudiante(id)
          cargarEstudiantes()
          Swal.fire({
            title: '¡Eliminado!',
            text: 'El estudiante fue eliminado correctamente.',
            icon: 'success',
            confirmButtonColor: '#1c4cff'
          })
        } catch (err) {
          setError('Error al eliminar el estudiante.')
          console.error(err)
        }
      }
    })
  }

  const buscarEstudiante = (id) => {
    return obtenerEstudiantePorId(id)
  }

  return {
    estudiantes,
    cargando,
    error,
    agregarEstudiante,
    editarEstudiante,
    borrarEstudiante,
    buscarEstudiante,
    cargarEstudiantes
  }
}
