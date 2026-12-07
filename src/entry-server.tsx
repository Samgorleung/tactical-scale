import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { PrivacyPage, TermsPage } from './pages/LegalPages.tsx';

export type PrerenderRoute = '/' | '/privacy' | '/terms';

const ROUTE_META: Record<PrerenderRoute, { title: string; description: string }> = {
  '/': {
    title: 'Tactical Scale | Pragmatic Project Delivery & Applied AI Engineering',
    description:
      'Independent digital transformation, project delivery, and applied AI consultancy based in Greater London. Bridging enterprise governance with rapid technical execution across cloud transformation, agentic AI workflows, and regulatory delivery.',
  },
  '/privacy': {
    title: 'Privacy Policy | Tactical Scale',
    description:
      'UK GDPR and PECR Privacy Policy for Tat Shun Leung (Sam Leung) trading as Tactical Scale (tactical-scale.com), Greater London, United Kingdom.',
  },
  '/terms': {
    title: 'Terms of Use | Tactical Scale',
    description:
      'Website Terms of Use for tactical-scale.com operated by Tat Shun Leung (Sam Leung) trading as Tactical Scale, governed by the laws of England and Wales.',
  },
};

export function render(route: PrerenderRoute): {
  html: string;
  title: string;
  description: string;
} {
  const component =
    route === '/privacy' ? (
      <PrivacyPage />
    ) : route === '/terms' ? (
      <TermsPage />
    ) : (
      <App />
    );

  return {
    html: renderToString(<StrictMode>{component}</StrictMode>),
    ...ROUTE_META[route],
  };
}
