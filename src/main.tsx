import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root')!;
const page = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (root.hasChildNodes() && !new URLSearchParams(location.search).has('preview')) {
  hydrateRoot(root, page);
} else {
  createRoot(root).render(page);
}
