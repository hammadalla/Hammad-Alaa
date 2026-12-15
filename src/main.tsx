import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import 'lenis/dist/lenis.css';
import './theme/active/theme.css';
import './styles/global.css';
import './styles/v3.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root container missing');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// The H1 is painted by now; let the boot screen go (it also has its own 1.2s cap).
requestAnimationFrame(() => {
  requestAnimationFrame(() => window.__portfolioBootReady?.());
});
