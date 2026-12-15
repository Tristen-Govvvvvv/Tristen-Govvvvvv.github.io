import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts (self-hosted through Fontsource, so nothing loads from Google at runtime)
import '@fontsource/oi/latin-400.css'
import '@fontsource/special-elite/latin-400.css'
import '@fontsource-variable/manrope/index.css'

// Global styles. Order matters: variables first, because the others use them.
import './styles/variables.css'
import './styles/global.css'
import './styles/typography.css'
import './styles/layout.css'
import './styles/components.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)