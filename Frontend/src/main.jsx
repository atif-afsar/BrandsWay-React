import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'
import { BOOTED_FROM_PRERENDER } from './utils/prerender.js'
import { preloadRoute } from './routes/preload.js'

const container = document.getElementById('root')
const tree = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
)

if (BOOTED_FROM_PRERENDER) {
  // The page's code loads first, so the first render matches the prerendered HTML.
  preloadRoute(window.location.pathname)
    .catch(() => {})
    .finally(() => {
      // React re-adds the page's <title>/meta/canonical itself. Removing the prerendered
      // copies (marked data-prerender) avoids duplicates and stale tags after in-app navigation.
      document.head.querySelectorAll('[data-prerender]').forEach((el) => el.remove())
      hydrateRoot(container, tree)
    })
} else {
  createRoot(container).render(tree)
}
