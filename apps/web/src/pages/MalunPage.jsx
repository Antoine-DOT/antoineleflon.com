import { Link } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { useLocale } from '@/i18n';
import { malunContent } from './malun-content';

export default function MalunPage() {
  const isFr = useLocale() === 'fr';
  const c = isFr ? malunContent.fr : malunContent.en;
  const shotDir = isFr ? '/malun/fr' : '/malun';

  return <div className="appcase">
    <PageMeta title={c.title} description={c.description} alternatePath={isFr ? '/en/projects/malun' : '/fr/projets/malun'} />

    <header className="appcase-intro container">
      <h1>Malun<span>.</span></h1>
      <div className="appcase-intro__copy">
        <p className="appcase-lead">{c.lead}</p>
        <p className="appcase-status">{c.status}</p>
        <div className="appcase-links">
          <a className="appcase-button" href="https://apps.apple.com/app/id6828634809" target="_blank" rel="noopener noreferrer">{c.store}</a>
          <a className="appcase-link" href="https://malun.app" target="_blank" rel="noopener noreferrer">{c.open}</a>
          <a className="appcase-link" href="https://malun.app/blog/" target="_blank" rel="noopener noreferrer">{c.blog}</a>
        </div>
      </div>
    </header>

    <section className="appcase-specs container" aria-label={isFr ? 'Chiffres clés' : 'Key figures'}>
      <dl>{c.specs.map(([value, label, detail]) => <div key={label}>
        <dt>{value}</dt>
        <dd><strong>{label}</strong>{detail}</dd>
      </div>)}</dl>
      <ul className="appcase-stack">{c.stack.map(item => <li key={item}>{item}</li>)}</ul>
    </section>

    <section className="appcase-section appcase-band" aria-labelledby="malun-shots-heading">
      <div className="container">
        <h2 id="malun-shots-heading">{c.shotsTitle}</h2>
        <ul className="appcase-shots">
          {c.shots.map(([name, alt]) => <li key={name}><img src={`${shotDir}/${name}.webp`} alt={alt} width="440" height="956" loading="lazy" decoding="async" /></li>)}
        </ul>
        <p className="appcase-note">{c.shotsNote}</p>
      </div>
    </section>

    <section className="appcase-section container" aria-labelledby="malun-origin-heading">
      <h2 id="malun-origin-heading">{c.originTitle}</h2>
      <ol className="appcase-columns">
        {c.origin.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
    </section>

    <section className="appcase-section appcase-band" aria-labelledby="malun-loop-heading">
      <div className="container">
        <h2 id="malun-loop-heading">{c.loopTitle}</h2>
        <ol className="appcase-rows">
          {c.loop.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="appcase-section container appcase-choices" aria-labelledby="malun-choices-heading">
      <h2 id="malun-choices-heading">{c.choicesTitle}</h2>
      <dl>{c.choices.map(([choice, reason]) => <div key={choice}><dt>{choice}</dt><dd>{reason}</dd></div>)}</dl>
    </section>

    <section className="appcase-section appcase-band" aria-labelledby="malun-build-heading">
      <div className="container">
        <h2 id="malun-build-heading">{c.buildTitle}</h2>
        <ol className="appcase-cells">
          {c.build.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="appcase-section container" aria-labelledby="malun-ship-heading">
      <h2 id="malun-ship-heading">{c.shipTitle}</h2>
      <ol className="appcase-steps">
        {c.ship.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
    </section>

    <nav className="appcase-exit container" aria-label={isFr ? 'Suite' : 'Next'}>
      <Link className="appcase-link" to={isFr ? '/fr/projets' : '/en/projects'}>{c.back}</Link>
      <Link className="appcase-link appcase-link--strong" to={isFr ? '/fr/projets/atl-lab' : '/en/projects/atl-lab'}>{c.bridge}</Link>
    </nav>
  </div>;
}
