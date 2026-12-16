import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { loadEnv } from 'vite';
import { dirname, resolve } from 'node:path';
import { offerPaths } from '../src/language-routing.js';
import { offers } from '../src/pages/atl-offers-content.js';

const dist = resolve(import.meta.dirname, '../../../dist/apps/web');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const origin = 'https://antoineleflon.com';
const defaultImages = {
  fr: { src: `${origin}/og-antoine-leflon-fr.jpg`, width: 1200, height: 630 },
  en: { src: `${origin}/og-antoine-leflon-en.jpg`, width: 1200, height: 630 },
};

const routes = [
  { path: '/fr', language: 'fr', title: 'Antoine Leflon · Consultant cybersécurité GRC', description: 'Antoine Leflon, consultant cybersécurité GRC pour les grands comptes et les ESN : audits ISO 27001 et NIS2, analyses de risques EBIOS RM, appui RSSI, en régie ou au forfait.', alternate: '/en' },
  { path: '/en', language: 'en', title: 'Antoine Leflon · GRC cybersecurity consultant', description: 'Antoine Leflon, GRC cybersecurity consultant for large organisations and IT services firms: ISO 27001 and NIS2 audits, EBIOS RM risk analysis and CISO support.', alternate: '/fr' },
  { path: '/fr/projets', language: 'fr', title: 'Projets · Antoine Leflon', description: 'Une sélection de projets d’infrastructure et de développement réalisés par Antoine Leflon.', alternate: '/en/projects' },
  { path: '/en/projects', language: 'en', title: 'Projects · Antoine Leflon', description: 'Selected infrastructure, software and technical projects by Antoine Leflon.', alternate: '/fr/projets' },
  { path: '/fr/parcours', language: 'fr', title: 'Parcours · Antoine Leflon', description: 'Parcours d’Antoine Leflon : support IT en milieu industriel, cybersécurité et gouvernance en grand groupe, puis activité indépendante avec ATL Corporation.', alternate: '/en/experience' },
  { path: '/en/experience', language: 'en', title: 'Experience · Antoine Leflon', description: 'Antoine Leflon’s experience: IT support in heavy industry, cybersecurity and governance in a large group, then independent work with ATL Corporation.', alternate: '/fr/parcours' },
  { path: '/fr/projets/atl-lab', language: 'fr', title: 'ATL-Lab · Antoine Leflon', description: 'ATL-Lab, l’infrastructure personnelle d’Antoine Leflon : un serveur Proxmox segmenté, supervisé et déployé comme en entreprise. Ce site tourne dessus.', alternate: '/en/projects/atl-lab' },
  { path: '/en/projects/atl-lab', language: 'en', title: 'ATL-Lab · Antoine Leflon', description: 'ATL-Lab, Antoine Leflon’s personal infrastructure: a Proxmox server segmented, monitored and deployed like an enterprise system. This website runs on it.', alternate: '/fr/projets/atl-lab' },
  { path: '/fr/projets/malun', language: 'fr', title: 'Malun · Antoine Leflon', description: 'Malun, l’app iPhone d’Antoine Leflon pour apprendre le mandarin et préparer le TOCFL et le HSK : répétition espacée, quiz et thèmes.', alternate: '/en/projects/malun' },
  { path: '/en/projects/malun', language: 'en', title: 'Malun · Antoine Leflon', description: 'Malun, Antoine Leflon’s iPhone app to learn Mandarin and prepare the TOCFL and the HSK: spaced repetition, quizzes and topics.', alternate: '/fr/projets/malun' },
  { path: '/fr/projets/pawnch', language: 'fr', title: 'Pawnch · Antoine Leflon', description: 'Pawnch, l’app iPhone d’affirmations quotidiennes en mandarin traditionnel conçue pour Taïwan.', alternate: '/en/projects/pawnch' },
  { path: '/en/projects/pawnch', language: 'en', title: 'Pawnch · Antoine Leflon', description: 'Pawnch, an iPhone app for daily affirmations in traditional Chinese, made for Taiwan.', alternate: '/fr/projets/pawnch' },
  { path: '/atl', language: 'fr', title: 'Consultant cybersécurité GRC · ISO 27001, NIS2, EBIOS RM', description: 'Antoine Leflon, consultant cybersécurité GRC pour les grands comptes et les ESN : audits ISO 27001 et NIS2, analyses de risques EBIOS RM, appui RSSI. Missions en régie ou au forfait.', alternate: '/en/atl', image: { src: `${origin}/og-atl-fr-1200.jpg`, width: 1200, height: 630, alt: 'ATL Corporation · Conseil en cybersécurité' } },
  { path: '/en/atl', language: 'en', title: 'GRC cybersecurity consultant · ISO 27001, NIS2, EBIOS RM', description: 'Antoine Leflon, GRC cybersecurity consultant for large organisations and IT services firms: ISO 27001 and NIS2 audits, EBIOS RM risk analysis, CISO support. Time-and-materials or fixed-price.', alternate: '/atl', image: { src: `${origin}/og-atl-en-1200.jpg`, width: 1200, height: 630, alt: 'ATL Corporation · Cybersecurity consulting' } },
  { path: '/fr/mentions-legales', language: 'fr', title: 'Mentions légales · Antoine Leflon', description: 'Mentions légales et données personnelles du site antoineleflon.com.', alternate: '/en/legal-notice' },
  { path: '/en/legal-notice', language: 'en', title: 'Legal notice · Antoine Leflon', description: 'Legal notice and privacy information for antoineleflon.com.', alternate: '/fr/mentions-legales' },
];

// Pages d'offre d'ATL Corporation : titre, description et FAQ viennent du texte affiché sur la page.
for (const [key, paths] of Object.entries(offerPaths)) ['fr', 'en'].forEach((language, index) => {
  const offer = offers[key][language];
  const image = routes.find(route => route.path === (language === 'fr' ? '/atl' : '/en/atl')).image;
  routes.push({ path: paths[index], language, title: offer.title, description: offer.description, alternate: paths[1 - index], image, offer });
});

// /news (Patch & Coffee, en anglais) : une page statique par épisode, pour l'aperçu LinkedIn et les moteurs,
// seulement quand VITE_NEWS_ENABLED vaut true au build (même drapeau que les routes, voir src/App.jsx).
const env = loadEnv('production', resolve(import.meta.dirname, '..'), '');
const newsEnabled = env.VITE_NEWS_ENABLED === 'true';
const newsDir = resolve(import.meta.dirname, '../src/content/news');
const newsEntries = newsEnabled ? readdirSync(newsDir).filter(file => file.endsWith('.json')).sort()
  .map(file => JSON.parse(readFileSync(resolve(newsDir, file), 'utf8'))) : [];
if (newsEnabled) {
  routes.push({ path: '/news', language: 'en', title: 'Patch & Coffee · Weekly cyber news · Antoine Leflon', description: 'Every Monday: the vulnerabilities exploited over the weekend, the patch to apply and the sources to check.' });
  newsEntries.forEach((entry, index) => routes.push({ path: `/news/${entry.slug}`, language: 'en', title: `${entry.title} · Patch & Coffee #${String(index + 1).padStart(2, '0')}`, description: entry.items.map(item => item.product).join(', ') }));
}

// Fichiers de chaque page (découpage par route, voir src/App.jsx) : sa CSS est posée dans le <head>
// pour un premier affichage complet, son JS est préchargé pour l'hydratation.
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'));
const pageModules = [
  [/^\/(fr|en)$/, 'HomePage'], [/^\/(fr\/parcours|en\/experience)$/, 'CareerPage'], [/\/atl-lab$/, 'AtlLabPage'],
  [/\/malun$/, 'MalunPage'], [/\/pawnch$/, 'PawnchProjectPage'], [/^\/(en\/)?atl$/, 'AtlCommercialPage'],
  [/^\/(fr\/mentions-legales|en\/legal-notice)$/, 'LegalPage'], [/^\/(en\/)?atl\//, 'AtlOfferPage'], [/^\/news(\/|$)/, 'NewsPages'],
];
function pageAssets(path) {
  const page = pageModules.find(([pattern]) => pattern.test(path));
  if (!page) return '';
  const css = new Set(); const js = new Set();
  const walk = key => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry || js.has(chunk.file)) return;
    js.add(chunk.file); (chunk.css || []).forEach(file => css.add(file)); (chunk.imports || []).forEach(walk);
  };
  walk(`src/pages/${page[1]}.jsx`);
  if (!js.size) throw new Error(`Page introuvable dans le manifeste : ${page[1]}`);
  return [...[...css].map(file => `<link rel="stylesheet" crossorigin href="/${file}">`), ...[...js].map(file => `<link rel="modulepreload" crossorigin href="/${file}">`)].map(tag => `\t\t${tag}\n`).join('');
}

// Polices du haut de page (texte courant et grands titres) : préchargées dès le HTML, en parallèle de la CSS,
// au lieu d'être découvertes seulement une fois la CSS lue.
const fontFiles = readdirSync(resolve(dist, 'assets'));
const fontPreloads = ['barlow-latin-400-normal-', 'barlow-latin-600-normal-', 'barlow-condensed-latin-600-normal-', 'barlow-condensed-latin-700-normal-'].map(prefix => {
  const file = fontFiles.find(name => name.startsWith(prefix) && name.endsWith('.woff2'));
  if (!file) throw new Error(`Police introuvable : ${prefix}`);
  return `\t\t<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${file}">\n`;
}).join('');

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const replaceMeta = (html, attribute, key, value) => html.replace(new RegExp(`<meta data-react-helmet="true" ${attribute}="${key}" content="[^"]*" \\/>`), `<meta data-react-helmet="true" ${attribute}="${key}" content="${escape(value)}" />`);

// Données structurées (schema.org) : qui est derrière le site, et l'activité de conseil sur /atl.
const person = {
  '@type': 'Person', '@id': `${origin}/#antoine`, name: 'Antoine Leflon', url: origin, image: `${origin}/photoAntoine.jpg`,
  sameAs: ['https://www.linkedin.com/in/aleflon-cybersec/', 'https://github.com/Antoine-DOT', 'https://www.malt.fr/profile/antoineleflon1'],
  knowsAbout: ['Cybersecurity', 'GRC', 'ISO/IEC 27001', 'NIS2', 'EBIOS Risk Manager'], knowsLanguage: ['fr', 'en'],
};
const website = { '@type': 'WebSite', '@id': `${origin}/#site`, url: origin, name: 'Antoine Leflon', inLanguage: ['fr', 'en'], publisher: { '@id': person['@id'] } };

function structuredData(route, canonical) {
  const page = { '@type': 'WebPage', '@id': canonical, url: canonical, name: route.title, description: route.description, inLanguage: route.language, isPartOf: { '@id': website['@id'] }, about: { '@id': person['@id'] } };
  const graph = [person, website, page];
  if (route.path.endsWith('/atl')) graph.push({ '@type': 'ProfessionalService', '@id': `${origin}/atl#service`, name: 'ATL Corporation', url: canonical, description: route.description, image: route.image.src, founder: { '@id': person['@id'] }, knowsAbout: person.knowsAbout, availableLanguage: person.knowsLanguage });
  if (route.offer) graph.push(
    { '@type': 'Service', '@id': `${canonical}#service`, name: route.offer.service, serviceType: route.offer.service, description: route.description, url: canonical, provider: { '@type': 'ProfessionalService', '@id': `${origin}/atl#service`, name: 'ATL Corporation', url: `${origin}/atl`, founder: { '@id': person['@id'] } } },
    { '@type': 'FAQPage', '@id': `${canonical}#faq`, url: canonical, inLanguage: route.language, mainEntity: route.offer.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
  );
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

function render(route, body) {
  const canonical = `${origin}${route.path}`;
  const altLanguage = route.language === 'fr' ? 'en' : 'fr';
  const image = route.image || defaultImages[route.language];
  const imageAlt = image.alt || (route.language === 'fr'
    ? 'Antoine Leflon, consultant cybersécurité GRC'
    : 'Antoine Leflon, GRC cybersecurity consultant');
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${route.language}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(route.title)}</title>`)
    .replace(/<link data-react-helmet="true" rel="canonical" href="[^"]*" \/>/, `<link data-react-helmet="true" rel="canonical" href="${canonical}" />`);
  html = replaceMeta(html, 'name', 'description', route.description);
  html = replaceMeta(html, 'property', 'og:title', route.title);
  html = replaceMeta(html, 'property', 'og:description', route.description);
  html = replaceMeta(html, 'property', 'og:url', canonical);
  html = replaceMeta(html, 'property', 'og:locale', route.language === 'fr' ? 'fr_FR' : 'en_US');
  html = replaceMeta(html, 'property', 'og:image', image.src);
  html = replaceMeta(html, 'property', 'og:image:width', String(image.width));
  html = replaceMeta(html, 'property', 'og:image:height', String(image.height));
  html = replaceMeta(html, 'property', 'og:image:alt', imageAlt);
  html = replaceMeta(html, 'name', 'twitter:title', route.title);
  html = replaceMeta(html, 'name', 'twitter:description', route.description);
  html = replaceMeta(html, 'name', 'twitter:image', image.src);
  html = html.replace('</head>', () => `\t\t<script type="application/ld+json">${structuredData(route, canonical)}</script>\n\t</head>`);
  if (body) html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const assets = pageAssets(route.path);
  html = html.replace(/(\t*<link rel="stylesheet"[^>]*>\n)/, (_, main) => fontPreloads + main + assets);
  if (!route.alternate) return html;
  return html.replace('</head>', `\t\t<link rel="alternate" hreflang="${route.language}" href="${canonical}" />\n\t\t<link rel="alternate" hreflang="${altLanguage}" href="${origin}${route.alternate}" />\n\t\t<link rel="alternate" hreflang="x-default" href="${origin}/en" />\n\t</head>`);
}

// Un rendu raté ne doit pas bloquer la publication : la page part alors sans texte statique, comme avant.
writeFileSync(resolve(import.meta.dirname, '../../../dist/ssr/package.json'), '{"type":"module"}');
const server = await import(resolve(import.meta.dirname, '../../../dist/ssr/entry-server.js'));
const renderBody = path => server.render(path).catch(error => { console.warn(`Prérendu ignoré pour ${path} : ${error.message}`); return ''; });

for (const route of routes) {
  const output = resolve(dist, route.path.slice(1), 'index.html');
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, render(route, await renderBody(route.path)));
}

writeFileSync(resolve(dist, 'index.html'), render(routes[1]));

// Vraie page 404 : nginx la sert avec le code 404 pour toute adresse inconnue (error_page, voir infrastructure/nginx).
const notFound = { path: '/404', language: 'en', title: 'Page not found · Antoine Leflon', description: 'The requested page could not be found.' };
writeFileSync(resolve(dist, '404.html'), render(notFound, await renderBody('/404'))
  .replace(/<link data-react-helmet="true" rel="canonical" href="[^"]*" \/>/, '<meta name="robots" content="noindex" />'));

if (newsEnabled) {
  const sitemapPath = resolve(dist, 'sitemap.xml');
  const urls = routes.filter(route => route.path.startsWith('/news')).map(route => `  <url><loc>${origin}${route.path}</loc></url>`).join('\n');
  writeFileSync(sitemapPath, readFileSync(sitemapPath, 'utf8').replace('</urlset>', `${urls}\n</urlset>`));
}
