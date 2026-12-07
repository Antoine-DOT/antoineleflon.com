import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BriefcaseBusiness, Check, ClipboardCheck, Download, Linkedin, Mail, Radar, ShieldCheck } from 'lucide-react';
import PageMeta from '@/components/PageMeta';
import { useLocale } from '@/i18n';
import { offerPaths } from '@/language-routing';
import { atlContent } from './atl-content';

const email = 'aleflonpro@gmail.com';
const malt = 'https://www.malt.fr/profile/antoineleflon1';
const linkedin = 'https://www.linkedin.com/in/aleflon-cybersec/';
const resume = '/Antoine_Leflon_RESUME2026.pdf';
const icons = [ClipboardCheck, ShieldCheck, BarChart3, Radar];
// Pages d'offre liées depuis /atl : cartes « Prestations » (dans l'ordre) et public « ESN et cabinets ».
const serviceOffers = [['iso27001', 'nis2'], ['ebios'], [], []];
const audienceOffers = [['subcontracting'], [], []];
const mailto = subject => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

export default function AtlCommercialPage() {
  const isFr = useLocale() === 'fr';
  const c = isFr ? atlContent.fr : atlContent.en;
  const offerLinks = keys => keys.length > 0 && <p className="atl-offer-links"><small>{c.moreLabel}</small>{keys.map(key => <Link className="text-link" key={key} to={offerPaths[key][isFr ? 0 : 1]}>{c.offerLinks[key]}<ArrowRight size={16} /></Link>)}</p>;
  const heroActions = useRef(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const target = heroActions.current;
    if (!target || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return <div className="atl-page solar-page atl-orbit-page">
    <PageMeta title={c.title} description={c.description} alternatePath={isFr ? '/en/atl' : '/atl'} image={{ src: `https://antoineleflon.com/og-atl-${isFr ? 'fr' : 'en'}-1200.jpg`, width: 1200, height: 630 }} imageAlt={c.brand} />

    <section className="atl-hero atl-solar-hero">
      <div className="container">
        <header className="atl-brand reveal" aria-label="ATL Corporation">
          <span className="atl-brand-subtitle">{c.brand}</span>
        </header>
        <div className="atl-hero-copy reveal">
          <h1 className="atl-hero-title atl-hero-title--grc">{c.heroTitle[0]}<em>{c.heroTitle[1]}</em></h1>
          <p className="atl-hero-intro">{c.heroLead}</p>
          <div className="atl-actions" ref={heroActions}>
            <a className="atl-button atl-button--primary" href={mailto(c.primarySubject)}><Mail aria-hidden="true" />{c.primaryCta}</a>
            <a className="atl-button" href={malt} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness aria-hidden="true" />{c.maltCta}</a>
          </div>
          <ul className="atl-reassurance">{c.reassurance.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
        </div>
        <div className="atl-solar-object" aria-hidden="true"><div className="atl-solar-disc"/><div className="atl-solar-arc"/><i/></div>
      </div>
    </section>

    <section className="atl-steps container" aria-labelledby="atl-audiences-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{c.audiencesEyebrow}</p>
        <h2 id="atl-audiences-title">{c.audiencesTitle}</h2>
      </header>
      <ul className="atl-missions-list atl-audience-list">{c.audiences.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><h3>{title}</h3><p>{text}</p>{offerLinks(audienceOffers[index])}</li>)}</ul>
    </section>

    <section className="atl-services container" aria-labelledby="atl-services-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{c.servicesEyebrow}</p>
        <h2 id="atl-services-title">{c.servicesTitle}</h2>
      </header>
      <div className="atl-service-grid atl-service-quadrants">
        {c.services.map(([title, promise, deliverables], index) => {const Icon = icons[index]; return <article className="atl-service-card reveal" key={title} style={{ '--i': index }}>
          <div className="atl-service-label"><span>0{index + 1}</span><Icon aria-hidden="true" /></div>
          <h3>{title}</h3>
          <strong>{promise}</strong>
          <div className="atl-examples"><small>{c.deliverableLabel}</small><ul>{deliverables.map((item, j) => <li key={item} style={{ '--j': j }}>{item}</li>)}</ul></div>
          {offerLinks(serviceOffers[index])}
        </article>;})}
      </div>
    </section>

    <section className="atl-steps container" aria-labelledby="atl-method-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{c.methodEyebrow}</p>
        <h2 id="atl-method-title">{c.methodTitle}</h2>
      </header>
      <ol className="atl-step-list atl-step-list--four">{c.method.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <p className="atl-pains-answer reveal">{c.methodNote}</p>
    </section>

    <section className="atl-pains container" aria-labelledby="atl-report-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{c.reportEyebrow}</p>
        <h2 id="atl-report-title">{c.reportTitle}</h2>
      </header>
      <ul className="atl-pain-list">{c.report.map((item, index) => <li className="reveal" key={item} style={{ '--i': index }}>{item}</li>)}</ul>
    </section>

    <section className="atl-missions" id="why" aria-labelledby="atl-why-title">
      <div className="container">
        <div className="atl-missions-intro reveal">
          <div>
            <p className="eyebrow">{c.whyEyebrow}</p>
          </div>
          <div>
            <h2 id="atl-why-title">{c.whyTitle}</h2>
            <p className="atl-missions-lead">{c.whyLead}</p>
          </div>
        </div>
        <ul className="atl-missions-list">{c.why.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><h3>{title}</h3><p>{text}</p></li>)}</ul>
        <div className="atl-actions reveal">
          <a className="atl-button atl-button--primary" href={mailto(c.primarySubject)}><Mail aria-hidden="true" />{c.primaryCta}</a>
          <a className="atl-button" href={resume} download><Download aria-hidden="true" />{c.cvCta}</a>
        </div>
      </div>
    </section>

    <section className="atl-trust container reveal" aria-labelledby="atl-trust-title">
      <div className="atl-trust-heading">
        <p className="eyebrow">{c.trustEyebrow}</p>
        <h2 id="atl-trust-title">{c.trustTitle}</h2>
        <div className="atl-trust-orbit"><img className="atl-trust-photo" src="/photoAntoine.jpg" srcSet="/photoAntoine-400.webp 400w, /photoAntoine-719.webp 719w" sizes="300px" alt={c.photoAlt} width="719" height="662" loading="lazy" /><span aria-hidden="true" /></div>
      </div>
      <div className="atl-trust-copy">
        {c.trustText.map(text => <p key={text}>{text}</p>)}
        <a className="text-link" href={isFr ? '/fr/parcours' : '/en/experience'}>{c.background}<ArrowRight size={17} /></a>
      </div>
    </section>

    <section className="atl-contact" id="contact">
      <div className="container reveal">
        <div className="atl-contact-heading">
          <p className="eyebrow">{c.contactEyebrow}</p>
          <h2>{c.contactTitle}</h2>
          <p>{c.contactText}</p>
        </div>
        <div className="atl-contact-links">
          <a href={mailto(c.primarySubject)}><Mail aria-hidden="true" /><span><small>{c.emailLabel}</small><strong>{email}</strong></span></a>
          <a href={malt} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness aria-hidden="true" /><span><small>{c.maltLabel}</small><strong>Malt</strong></span></a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /><span><small>{c.linkedinLabel}</small><strong>LinkedIn</strong></span></a>
        </div>
      </div>
    </section>

    <nav className={`atl-sticky-cta${showSticky ? ' is-visible' : ''}`} aria-label={isFr ? 'Contacter Antoine' : 'Contact Antoine'}>
      <a href={mailto(c.primarySubject)}><Mail aria-hidden="true" />{c.stickyEmail}</a>
      <a href={malt} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness aria-hidden="true" />{c.stickyMalt}</a>
    </nav>
  </div>;
}
