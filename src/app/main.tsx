import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'
import './styles/base.css'
import { HomePage } from '@/pages/home'

const Router = ['http:', 'https:'].includes(window.location.protocol) ? BrowserRouter : MemoryRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <HomePage />
    </Router>
  </StrictMode>,
)
