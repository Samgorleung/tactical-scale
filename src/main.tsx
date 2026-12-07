import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { PrivacyPage, TermsPage } from './pages/LegalPages.tsx';

const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';

const page =
  normalizedPath === '/privacy' ? (
    <PrivacyPage />
  ) : normalizedPath === '/terms' ? (
    <TermsPage />
  ) : (
    <App />
  );

const rootElement = document.getElementById('root')!;
const prerenderedRoute = rootElement.getAttribute('data-prerender-route');
const tree = <StrictMode>{page}</StrictMode>;

if (rootElement.hasChildNodes() && prerenderedRoute === normalizedPath) {
  hydrateRoot(rootElement, tree);
} else {
  createRoot(rootElement).render(tree);
}
