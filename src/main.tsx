import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './global.css'
import DocsApp from './docs/DocsApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DocsApp />
  </StrictMode>,
)
