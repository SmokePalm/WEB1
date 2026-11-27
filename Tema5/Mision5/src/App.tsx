import Cabecera from './components/Cabecera.tsx'
import ComoFunciona from './components/ComoFunciona.tsx'
import Funciones from './components/Funciones.tsx'
import Hero from './components/Hero.tsx'
import Llamada from './components/Llamada.tsx'
import Opiniones from './components/Opiniones.tsx'
import Pie from './components/Pie.tsx'
import Preguntas from './components/Preguntas.tsx'

export default function App() {
  return (
    <>
      <Cabecera />
      <main>
        <Hero />
        <Funciones />
        <ComoFunciona />
        <Opiniones />
        <Preguntas />
        <Llamada />
      </main>
      <Pie />
    </>
  )
}
