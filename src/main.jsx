import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Mark that scripting is active so scroll-reveal elements are only hidden
// while JS runs. With scripting off they render fully visible (NK Studio
// inspiration, kept accessible for reduced-motion and no-JS users).
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
