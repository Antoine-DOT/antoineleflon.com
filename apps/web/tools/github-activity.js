// Activité GitHub d'Antoine, relue à chaque build (donc chaque lundi avec /news) depuis son graphe public,
// et écrite dans src/content/github-activity.generated.json (non versionné). Aucune requête vers GitHub
// depuis le navigateur des visiteurs. Si GitHub ne répond pas, on garde le dernier relevé connu.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const USER = 'Antoine-DOT';
const SINCE = '2026-08-01';
const dir = resolve(import.meta.dirname, '../src/content');
const output = resolve(dir, 'github-activity.generated.json');
const snapshot = resolve(dir, 'github-activity.json');

try {
  const response = await fetch(`https://github.com/users/${USER}/contributions`, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const html = await response.text();
  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    counts.set(id, /^No contributions/.test(text) ? 0 : Number((text.match(/^(\d[\d,]*)/) || [, '0'])[1].replaceAll(',', '')));
  }
  const days = [...html.matchAll(/<td\b[^>]*>/g)].map(([tag]) => ({
    date: tag.match(/data-date="([\d-]+)"/)?.[1], level: Number(tag.match(/data-level="(\d)"/)?.[1]), id: tag.match(/\bid="([^"]+)"/)?.[1],
  })).filter(day => day.date && day.date >= SINCE).sort((a, b) => a.date.localeCompare(b.date))
    .map(day => [day.date, day.level, counts.get(day.id) ?? 0]);
  if (days.length < 30) throw new Error(`graphe illisible (${days.length} jours)`);
  const data = { user: USER, since: SINCE, until: days.at(-1)[0], total: days.reduce((sum, day) => sum + day[2], 0), days };
  writeFileSync(output, `${JSON.stringify(data)}\n`);
  console.log(`Activité GitHub : ${data.total} contributions depuis le ${SINCE}`);
} catch (error) {
  if (!existsSync(output)) copyFileSync(snapshot, output);
  console.warn(`Activité GitHub non relue (${error.message}) : dernier relevé conservé.`);
}
