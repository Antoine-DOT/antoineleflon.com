import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { useLocale } from '@/i18n';
import { pawnchContent } from './pawnch-content';
import './solar-pages.css';
import './atl-lab.css';
import './malun.css';
import './pawnch-project.css';

function Heading({ id, index, title, lead }) {
  return <header className="lab-heading reveal">
    <p className="solar-index">{index}</p>
    <h2 id={id}>{title}</h2>
    {lead && <p>{lead}</p>}
  </header>;
}

export default function PawnchProjectPage() {
  const isFr = useLocale() === 'fr';
  const c = isFr ? pawnchContent.fr : pawnchContent.en;

  return <div className="solar-page lab-page malun-page">
    <PageMeta title={c.title} description={c.description} alternatePath={isFr ? '/en/projects/pawnch' : '/fr/projets/pawnch'} />

    <header className="solar-page-intro lab-intro malun-intro container reveal">
      <div className="pawnch-title">
        <p className="solar-index">{c.index}</p>
        <div className="pawnch-title__brand">
          <img src="/pawnch-app/icon.png" alt={c.iconAlt} width="256" height="256" />
          <h1>貓拳<span>.</span></h1>
        </div>
      </div>
      <div className="lab-intro__copy">
        <p>{c.lead}</p>
        <p className="lab-live"><i aria-hidden="true" />{c.status}</p>
        <a className="solar-link" href="https://apps.apple.com/tw/app/id6836873362" target="_blank" rel="noopener noreferrer">{c.store}<ExternalLink size={16} aria-hidden="true" /></a>
        <Link className="solar-link" to="/pawnch">{c.support}<ExternalLink size={16} aria-hidden="true" /></Link>
        <Link className="solar-link" to="/pawnch/privacy">{c.privacy}<ExternalLink size={16} aria-hidden="true" /></Link>
      </div>
      <i aria-hidden="true" />
    </header>

    <section className="lab-specs container reveal" aria-label={isFr ? 'Repères clés' : 'Key facts'}>
      <dl>{c.specs.map(([value, label, detail]) => <div key={label}>
        <dt>{value}</dt>
        <dd><strong>{label}</strong>{detail}</dd>
      </div>)}</dl>
      <ul className="lab-stack">{c.stack.map(item => <li key={item}>{item}</li>)}</ul>
    </section>

    <section className="lab-section lab-band" aria-labelledby="pawnch-shots-heading">
      <div className="container">
        <Heading id="pawnch-shots-heading" index={c.shotsIndex} title={c.shotsTitle} />
        <ul className="malun-shots reveal">
          {c.shots.map(([name, alt]) => <li key={name}><img src={`/pawnch-app/${name}.jpg`} alt={alt} width="414" height="899" loading="lazy" decoding="async" /></li>)}
        </ul>
        <p className="malun-shots__note">{c.shotsNote}</p>
      </div>
    </section>

    <aside className="pawnch-cats container reveal" aria-label={c.catsLabel}>
      <img src="/pawnch-app/cat-proud.svg" alt={c.catAlt} width="120" height="90" />
      <img src="/pawnch-app/cat-love.svg" alt={c.catAlt} width="120" height="90" />
    </aside>

    <section className="lab-section container" aria-labelledby="pawnch-origin-heading">
      <Heading id="pawnch-origin-heading" index={c.originIndex} title={c.originTitle} />
      <ol className="lab-origin">
        {c.origin.map(([title, text]) => <li className="reveal" key={title}><i aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
    </section>

    <section className="lab-section lab-band" aria-labelledby="pawnch-loop-heading">
      <div className="container">
        <Heading id="pawnch-loop-heading" index={c.loopIndex} title={c.loopTitle} />
        <ol className="lab-rules">
          {c.loop.map(([title, text], index) => <li className="reveal" key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="lab-section container lab-choices" aria-labelledby="pawnch-choices-heading">
      <Heading id="pawnch-choices-heading" index={c.choicesIndex} title={c.choicesTitle} />
      <dl>{c.choices.map(([choice, reason]) => <div className="reveal" key={choice}><dt>{choice}</dt><dd>{reason}</dd></div>)}</dl>
    </section>

    <section className="lab-section lab-band" aria-labelledby="pawnch-build-heading">
      <div className="container">
        <Heading id="pawnch-build-heading" index={c.buildIndex} title={c.buildTitle} />
        <ol className="lab-rules">
          {c.build.map(([title, text], index) => <li className="reveal" key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="lab-section container" aria-labelledby="pawnch-ship-heading">
      <Heading id="pawnch-ship-heading" index={c.shipIndex} title={c.shipTitle} />
      <ol className="lab-steps lab-steps--deploy">
        {c.ship.map(([title, text], index) => <li className="reveal" key={title}>
          <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p>
        </li>)}
      </ol>
    </section>

    <nav className="lab-exit container" aria-label={isFr ? 'Suite' : 'Next'}>
      <Link className="solar-link" to={isFr ? '/fr/projets' : '/en/projects'}><ArrowLeft size={16} aria-hidden="true" />{c.back}</Link>
    </nav>
  </div>;
}
