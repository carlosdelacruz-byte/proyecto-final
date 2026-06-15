import { Outlet } from 'react-router'
import BarraNavegacion from '../components/BarraNavegacion'
import PiePagina from '../components/PiePagina'

const PlantillaBase = () => {
  return (
    <>
      <BarraNavegacion />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Outlet />
      </main>
      <PiePagina />
    </>
  )
}

export default PlantillaBase
