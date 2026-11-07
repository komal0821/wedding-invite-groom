import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import 'lenis/dist/lenis.css'
import './styles/base.css'
import './styles/components.css'
import './sections/hero.css'
import './sections/sections.css'
import './sections/celebrations.css'
import './sections/finale.css'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
