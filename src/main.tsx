import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './animations/gsap.config'
import App from './App'
import '@/styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
