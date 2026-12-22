/**
 * Build-time renderer for the prerender step (scripts/prerender.mjs). It is
 * bundled by `vite build --ssr` and never shipped to the browser.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { ThemeProvider } from './theme/ThemeContext'
import { ALL_ROUTES } from './routes'
import { seoFor, seoHeadHtml } from './seo'

export interface PrerenderPage {
  path: string
  lang: string
  head: string
  html: string
}

export function prerender(): PrerenderPage[] {
  return ALL_ROUTES.map((route) => ({
    path: route.path,
    lang: route.lang,
    head: seoHeadHtml(seoFor(route.page, route.lang)),
    html: renderToString(
      <StrictMode>
        <StaticRouter location={route.path}>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </StaticRouter>
      </StrictMode>,
    ),
  }))
}
