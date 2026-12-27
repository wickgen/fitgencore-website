import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Prevent browsers from restoring stale scroll offsets on refresh
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// Automatically reload once if a lazy chunk fails to load after a fresh deployment
window.addEventListener('vite:preloadError', () => {
  window.location.reload();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
