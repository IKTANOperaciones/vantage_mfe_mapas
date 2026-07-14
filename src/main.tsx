import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './theme.css'
import App from './App'

/**
 * Entry point standalone del MFE.
 * Se usa cuando el MFE corre solo (npm run dev en su puerto).
 * Al ser cargado por el orquestador via Module Federation, se importa
 * directamente App desde '/App' (el expose configurado en vite.config).
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
