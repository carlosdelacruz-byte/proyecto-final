import { BrowserRouter, Routes, Route } from 'react-router'

import PlantillaBase from './layouts/PlantillaBase'
import PaginaInicio from './pages/PaginaInicio'
import PaginaEstudiantes from './pages/PaginaEstudiantes'
import PaginaNuevoEstudiante from './pages/PaginaNuevoEstudiante'
import PaginaDetalleEstudiante from './pages/PaginaDetalleEstudiante'
import PaginaEditarEstudiante from './pages/PaginaEditarEstudiante'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PlantillaBase />}>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/estudiantes" element={<PaginaEstudiantes />} />
          <Route path="/estudiantes/nuevo" element={<PaginaNuevoEstudiante />} />
          <Route path="/estudiantes/:id" element={<PaginaDetalleEstudiante />} />
          <Route path="/estudiantes/:id/editar" element={<PaginaEditarEstudiante />} />
        </Route>
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
