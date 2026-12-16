import { Link } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { useLocale } from '@/i18n';
import { pawnchContent } from './pawnch-content';

export default function PawnchProjectPage() {
  const isFr = useLocale() === 'fr';
  const c = isFr ? pawnchContent.fr : pawnchContent.en;

  return <div className="appcase appcase--pawnch">
    <PageMeta title={c.title} description={c.description} alternatePath={isFr ? '/en/projects/pawnch' : '/fr/projets/pawnch'} />

    <header className="appcase-intro container">
      <div className="pawnch-title__brand">
        <img src="/pawnch-app/icon.png" alt={c.iconAlt} width="256" height="256" />
        <h1>貓拳<span>.</span></h1>
      </div>
      <div className="appcase-intro__copy">
        <p className="appcase-lead">{c.lead}</p>
        <p className="appcase-status">{c.status}</p>
        <div className="appcase-links">
          <a className="appcase-button" href="https://apps.apple.com/tw/app/id6836873362" target="_blank" rel="noopener noreferrer">{c.store}</a>
          <Link className="appcase-link" to="/pawnch">{c.support}</Link>
          <Link className="appcase-link" to="/pawnch/privacy">{c.privacy}</Link>
        </div>
      </div>
    </header>

    <section className="appcase-specs container" aria-label={isFr ? 'Repères clés' : 'Key facts'}>
      <dl>{c.specs.map(([value, label, detail]) => <div key={label}>
        <dt>{value}</dt>
        <dd><strong>{label}</strong>{detail}</dd>
      </div>)}</dl>
      <ul className="appcase-stack">{c.stack.map(item => <li key={item}>{item}</li>)}</ul>
    </section>

    <section className="appcase-section appcase-band" aria-labelledby="pawnch-shots-heading">
      <div className="container">
        <h2 id="pawnch-shots-heading">{c.shotsTitle}</h2>
        <ul className="appcase-shots appcase-shots--five">
          {c.shots.map(([name, alt]) => <li key={name}><img src={`/pawnch-app/${name}.webp`} alt={alt} width="440" height="956" loading="lazy" decoding="async" /></li>)}
        </ul>
        <p className="appcase-note">{c.shotsNote}</p>
      </div>
    </section>

    <aside className="pawnch-cats container" aria-label={c.catsLabel}>
      <img src="/pawnch-app/cat-proud.svg" alt={c.catAlt} width="120" height="90" />
      <img src="/pawnch-app/cat-love.svg" alt={c.catAlt} width="120" height="90" />
    </aside>

    <section className="appcase-section container" aria-labelledby="pawnch-origin-heading">
      <h2 id="pawnch-origin-heading">{c.originTitle}</h2>
      <ol className="appcase-columns">
        {c.origin.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
    </section>

    <section className="appcase-section appcase-band" aria-labelledby="pawnch-loop-heading">
      <div className="container">
        <h2 id="pawnch-loop-heading">{c.loopTitle}</h2>
        <ol className="appcase-rows">
          {c.loop.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="appcase-section container appcase-choices" aria-labelledby="pawnch-choices-heading">
      <h2 id="pawnch-choices-heading">{c.choicesTitle}</h2>
      <dl>{c.choices.map(([choice, reason]) => <div key={choice}><dt>{choice}</dt><dd>{reason}</dd></div>)}</dl>
    </section>

    <section className="appcase-section appcase-band" aria-labelledby="pawnch-build-heading">
      <div className="container">
        <h2 id="pawnch-build-heading">{c.buildTitle}</h2>
        <ol className="appcase-cells">
          {c.build.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="appcase-section container" aria-labelledby="pawnch-ship-heading">
      <h2 id="pawnch-ship-heading">{c.shipTitle}</h2>
      <ol className="appcase-steps">
        {c.ship.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
    </section>

    <nav className="appcase-exit container" aria-label={isFr ? 'Suite' : 'Next'}>
      <Link className="appcase-link" to={isFr ? '/fr/projets' : '/en/projects'}>{c.back}</Link>
    </nav>
  </div>;
}
