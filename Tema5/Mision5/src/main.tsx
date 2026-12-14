import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Antes de pintar: el tema que eligió el usuario o, si no eligió, el del sistema.
const temaGuardado = localStorage.getItem('tema')
const sistemaOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches
document.documentElement.classList.toggle(
  'dark',
  temaGuardado ? temaGuardado === 'oscuro' : sistemaOscuro,
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
