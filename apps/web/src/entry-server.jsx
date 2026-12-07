// Rendu au build seulement : le texte de chaque page est écrit dans son HTML statique,
// pour les robots (dont ceux des IA) qui n'exécutent pas JavaScript.
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '@/App';

export function render(url) {
  return new Promise((resolve, reject) => {
    let html = '';
    const output = new PassThrough();
    output.setEncoding('utf8');
    output.on('data', chunk => { html += chunk; });
    // React 18 laisse parfois un octet nul quand un caractère accentué tombe en fin de tampon : on le retire.
    output.on('end', () => resolve(html.replaceAll('\u0000', '')));
    // onAllReady attend aussi les pages chargées à la demande (/news).
    const stream = renderToPipeableStream(<App Router={StaticRouter} location={url} />, {
      onAllReady: () => stream.pipe(output),
      onError: reject,
    });
  });
}
