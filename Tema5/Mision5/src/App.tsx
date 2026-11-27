import Cabecera from './components/Cabecera.tsx'
import ComoFunciona from './components/ComoFunciona.tsx'
import Funciones from './components/Funciones.tsx'
import Hero from './components/Hero.tsx'

export default function App() {
  return (
    <>
      <Cabecera />
      <main>
        <Hero />
        <Funciones />
        <ComoFunciona />
      </main>
    </>
  )
}
