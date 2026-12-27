import { Link } from 'react-router-dom';
import ContactBlock from '@/components/ContactBlock';
import Objet3D from '@/components/Objet3D';
import PageMeta from '@/components/PageMeta';
import { useLocale, useLocalizedContent } from '@/i18n';
import { homeContent } from './home-content';

// Un objet 3D par porte ; pour ATL, le logo de la société rendu en relief.
const doorObjects = { career: 'escalier', projects: 'serveur' };
function DoorVisual({ kind }) {
  return <div className="landing-door__visual" aria-hidden="true">
    {doorObjects[kind]
      ? <Objet3D name={doorObjects[kind]} sizes="200px" />
      : <img className="objet-3d landing-door__logo" src="/objets-3d/logo-atl.webp" alt="" width="960" height="480" loading="lazy" decoding="async" />}
  </div>;
}

export default function HomePage() {
  const isFr = useLocale() === 'fr';
  const c = isFr ? homeContent.fr : homeContent.en;
  const t = useLocalizedContent();

  return <div className="solar-page landing-page">
    <PageMeta title={c.title} description={t.home.description} alternatePath={isFr ? '/en' : '/fr'} />

    <header className="landing-hero container">
      <div className="landing-hero__copy reveal">
        <h1>Antoine <span>Leflon</span></h1>
        <div className="landing-hero__intro">
          <p className="landing-hero__lead">{c.lead[0]}<em>{c.lead[1]}</em></p>
          <p className="landing-hero__status">{c.status}</p>
          <div className="landing-hero__actions">
            <Link className="landing-button landing-button--primary" to={c.primary[1]}>{c.primary[0]}</Link>
            <Link className="landing-button" to={c.secondary[1]}>{c.secondary[0]}</Link>
          </div>
        </div>
      </div>
      <div className="landing-portrait reveal">
        <svg className="landing-portrait__orbit" viewBox="0 0 100 100" aria-hidden="true"><path d="M8 58 A74 19 0 0 1 156 58" transform="rotate(-14 82 58)" /></svg>
        <span className="landing-portrait__sun orb" aria-hidden="true" />
        <svg className="landing-portrait__orbit is-front" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-14 82 58)"><path d="M8 58 A74 19 0 0 0 156 58" /><circle r="1.5" /></g></svg>
        <span className="landing-portrait__photo"><img src="/photoAntoine.jpg" srcSet="/photoAntoine-400.webp 400w, /photoAntoine-719.webp 719w" sizes="(max-width: 620px) 44vw, (max-width: 900px) 274px, 330px" alt={c.photoAlt} width="719" height="662" fetchpriority="high" /></span>
      </div>
    </header>

    <section className="landing-doors container" aria-labelledby="landing-doors-title">
      <header className="landing-heading reveal">
        <h2 id="landing-doors-title">{c.doorsTitle}</h2>
      </header>
      <div className="landing-doors__grid">
        {c.doors.map((door, index) => <Link key={door.key} className={`landing-door landing-door--${door.key} reveal`} to={door.to} style={{ '--i': index }}>
          <DoorVisual kind={door.key} />
          <div className="landing-door__body">
            <h3>{door.title}</h3>
            <p>{door.text}</p>
            <span className="landing-door__cta">{door.cta}</span>
          </div>
        </Link>)}
      </div>
    </section>

    <ContactBlock title={c.contactTitle} text={c.contactText} />
  </div>;
}
