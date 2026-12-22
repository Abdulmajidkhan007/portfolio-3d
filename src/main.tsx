import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './theme/ThemeContext.tsx'

// The prerendered <head> tags are for crawlers and link previews (Telegram,
// Google). Once React runs, <Seo> renders its own, so the static ones go.
document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove())

// createRoot, not hydrateRoot: the prerendered markup is a snapshot for
// crawlers. Theme, intro and motion state are only known in the browser.
const root = document.getElementById('root')
if (!root) throw new Error('#root is missing from index.html')

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
