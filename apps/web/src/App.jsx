import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import SiteLayout from '@/components/SiteLayout';
// CSS de toutes les pages, chargée d'emblée et dans l'ordre d'avant le découpage du JS : le rendu ne change pas.
import '@/pages/solar-pages.css';
import '@/components/contact-block.css';
import '@/pages/home.css';
import '@/pages/legal.css';
import '@/pages/atl-lab.css';
import '@/pages/career.css';
import '@/pages/malun.css';
import '@/pages/pawnch-project.css';
import '@/pages/atl-offer.css';
import { NotFoundPage, ProjectsPage } from '@/pages/SitePages';
import { preferredLocale } from '@/i18n';
import { normalizePath, offerPaths } from '@/language-routing';

// Une page = un fichier JS (et sa CSS) chargé à la demande. Au build, le HTML prérendu de chaque
// route référence déjà sa CSS et son JS (tools/generate-route-metadata.js), sans attendre le bundle.
const pages = {
  home: () => import('@/pages/HomePage'),
  atl: () => import('@/pages/AtlCommercialPage'),
  offer: () => import('@/pages/AtlOfferPage'),
  legal: () => import('@/pages/LegalPage'),
  pawnch: () => import('@/pages/PawnchPage'),
  lab: () => import('@/pages/AtlLabPage'),
  career: () => import('@/pages/CareerPage'),
  malun: () => import('@/pages/MalunPage'),
  pawnchProject: () => import('@/pages/PawnchProjectPage'),
};
export const preloadPages = () => Object.values(pages).forEach(load => load());
const HomePage = lazy(pages.home);
const AtlCommercialPage = lazy(pages.atl);
const AtlOfferPage = lazy(pages.offer);
const LegalPage = lazy(pages.legal);
const PawnchPage = lazy(pages.pawnch);
const AtlLabPage = lazy(pages.lab);
const CareerPage = lazy(pages.career);
const MalunPage = lazy(pages.malun);
const PawnchProjectPage = lazy(pages.pawnchProject);

// Section /news masquée tant que VITE_NEWS_ENABLED n'est pas à true au build : ni route ni code en production.
const NEWS_ENABLED=import.meta.env.VITE_NEWS_ENABLED==='true';
const NewsIndexPage=NEWS_ENABLED?lazy(()=>import('@/pages/NewsPages').then(m=>({default:m.NewsIndexPage}))):null;
const NewsArticlePage=NEWS_ENABLED?lazy(()=>import('@/pages/NewsPages').then(m=>({default:m.NewsArticlePage}))):null;

function LanguageEntry() {
  let storage;
  try { storage = window.localStorage; } catch { storage = undefined; }
  const locale = preferredLocale(storage, navigator.languages || [navigator.language]);
  return <Navigate to={`/${locale}`} replace />;
}

function LegacyLabRoute() {
  let storage;
  try { storage = window.localStorage; } catch { storage = undefined; }
  const locale = preferredLocale(storage, navigator.languages || [navigator.language]);
  return <Navigate to={locale === 'fr' ? '/fr/projets/atl-lab' : '/en/projects/atl-lab'} replace />;
}

function LegacyMalunRoute() {
  let storage;
  try { storage = window.localStorage; } catch { storage = undefined; }
  const locale = preferredLocale(storage, navigator.languages || [navigator.language]);
  return <Navigate to={locale === 'fr' ? '/fr/projets/malun' : '/en/projects/malun'} replace />;
}

function AtlRoute() {
  const { pathname, search, hash } = useLocation();
  // /atl/ (barre finale) est la même page : la rediriger ferait jeter le HTML prérendu à l'hydratation (saut de mise en page).
  if (normalizePath(pathname) !== '/atl') return <Navigate to={`/atl${search}${hash}`} replace />;
  return <AtlCommercialPage />;
}

export default function App({ Router = BrowserRouter, ...routerProps }) {
  return <Router {...routerProps}><Routes>
    <Route path="/" element={<LanguageEntry />} />
    <Route element={<SiteLayout />}>
      <Route path="fr" element={<HomePage />} /><Route path="en" element={<HomePage />} />
      <Route path="fr/projets" element={<ProjectsPage />} /><Route path="en/projects" element={<ProjectsPage />} />
      <Route path="fr/parcours" element={<CareerPage />} /><Route path="en/experience" element={<CareerPage />} />
      <Route path="fr/atl" element={<Navigate to="/atl" replace />} /><Route path="en/atl" element={<AtlCommercialPage />} />
      <Route path="projects" element={<Navigate to="/en/projects" replace />} /><Route path="experience" element={<Navigate to="/en/experience" replace />} />
      <Route path="about" element={<Navigate to="/en" replace />} /><Route path="skills" element={<Navigate to="/en/experience" replace />} />
      <Route path="fr/projets/atl-lab" element={<AtlLabPage />} /><Route path="en/projects/atl-lab" element={<AtlLabPage />} />
      <Route path="projects/atl-lab" element={<LegacyLabRoute />} />
      <Route path="fr/mentions-legales" element={<LegalPage />} /><Route path="en/legal-notice" element={<LegalPage />} />
      <Route path="fr/projets/malun" element={<MalunPage />} /><Route path="en/projects/malun" element={<MalunPage />} />
      <Route path="fr/projets/pawnch" element={<PawnchProjectPage />} /><Route path="en/projects/pawnch" element={<PawnchProjectPage />} />
      <Route path="projects/malun" element={<LegacyMalunRoute />} />
      <Route path="projects/hanzi-learning-app" element={<LegacyMalunRoute />} />
      <Route path="pawnch" element={<PawnchPage doc="support" />} /><Route path="pawnch/privacy" element={<PawnchPage doc="privacy" />} /><Route path="pawnch/terms" element={<PawnchPage doc="terms" />} />
      <Route path="atl" caseSensitive={false} element={<AtlRoute />} />
      {Object.entries(offerPaths).flatMap(([offer, paths]) => paths.map(path => <Route key={path} path={path.slice(1)} element={<AtlOfferPage offer={offer} />} />))}
      {NEWS_ENABLED&&<><Route path="news" element={<NewsIndexPage />} /><Route path="news/:slug" element={<NewsArticlePage />} /></>}
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes></Router>;
}
