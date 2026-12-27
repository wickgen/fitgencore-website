import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Force manual scroll restoration to prevent browser from restoring scroll position on refresh
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// Reset scroll to top before unloading/refreshing the page
window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

// Automatically reload if a dynamic asset fails to load due to a new deployment
window.addEventListener('vite:preloadError', () => {
  window.location.reload();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
