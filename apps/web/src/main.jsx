import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { preloadPages } from '@/App';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@/index.css';

// Page prérendue au build : on hydrate le HTML déjà affiché au lieu de le redessiner
// (le portrait et le texte restent en place, le LCP ne dépend plus du JavaScript).
const root = document.getElementById('root');
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, <App />);
else ReactDOM.createRoot(root).render(<App />);

// Les autres pages se téléchargent ensuite, navigateur libre : la navigation reste instantanée
// et le haut de page (portrait et son fondu) garde toute la bande passante.
const idle = window.requestIdleCallback || (callback => setTimeout(callback, 0));
window.addEventListener('load', () => setTimeout(() => idle(preloadPages), 1500), { once: true });
