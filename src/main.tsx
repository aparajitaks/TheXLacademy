import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Base port of the reference style.css, then the shared rules it was missing,
// then the per-page scoped stylesheets.
import './styles/global.css';
import './styles/reference-extra.css';
import './styles/pages/_imports.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
