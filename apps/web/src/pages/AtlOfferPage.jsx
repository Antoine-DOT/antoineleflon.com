import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Check, Linkedin, Mail } from 'lucide-react';
import PageMeta from '@/components/PageMeta';
import { useLocale } from '@/i18n';
import { offerPaths } from '@/language-routing';
import { offers, offerUi } from './atl-offers-content';

const email = 'aleflonpro@gmail.com';
const malt = 'https://www.malt.fr/profile/antoineleflon1';
const linkedin = 'https://www.linkedin.com/in/aleflon-cybersec/';
const mailto = subject => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

// Une page par offre d'ATL Corporation (ISO 27001, NIS2, EBIOS RM, sous-traitance), même design que /atl.
export default function AtlOfferPage({ offer }) {
  const locale = useLocale();
  const isFr = locale === 'fr';
  const lang = isFr ? 0 : 1;
  const ui = offerUi[locale];
  const c = offers[offer][locale];
  const heroActions = useRef(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const target = heroActions.current;
    if (!target || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(target);
    return () => observer.disconnect();
  }, [offer]);

  return <div className="atl-page solar-page atl-orbit-page atl-offer-page">
    <PageMeta title={c.title} description={c.description} locale={locale} alternatePath={offerPaths[offer][1 - lang]} image={{ src: `https://antoineleflon.com/og-atl-${locale}-1200.jpg`, width: 1200, height: 630 }} imageAlt={ui.brand} />

    <section className="atl-hero atl-solar-hero">
      <div className="container">
        <header className="atl-brand reveal">
          <Link className="atl-offer-back" to={isFr ? '/atl' : '/en/atl'}><ArrowLeft aria-hidden="true" />{ui.back}</Link>
          <span className="atl-brand-subtitle">{c.service}</span>
        </header>
        <div className="atl-hero-copy reveal">
          <h1 className="atl-hero-title atl-hero-title--grc">{c.h1}</h1>
          <p className="atl-hero-intro">{c.lead}</p>
          <div className="atl-actions" ref={heroActions}>
            <a className="atl-button atl-button--primary" href={mailto(c.subject)}><Mail aria-hidden="true" />{ui.primaryCta}</a>
            <a className="atl-button" href={malt} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness aria-hidden="true" />{ui.maltCta}</a>
          </div>
          <ul className="atl-reassurance">{ui.reassurance.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
        </div>
        <div className="atl-solar-object" aria-hidden="true"><div className="atl-solar-disc"/><div className="atl-solar-arc"/><i/></div>
      </div>
    </section>

    <section className="atl-steps container" aria-labelledby="offer-for-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.forWhomEyebrow}</p>
        <h2 id="offer-for-title">{c.forWhomTitle}</h2>
      </header>
      <ul className="atl-missions-list atl-audience-list">{c.forWhom.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><h3>{title}</h3><p>{text}</p></li>)}</ul>
    </section>

    {c.special && <section className="atl-missions" aria-labelledby="offer-special-title">
      <div className="container">
        <div className="atl-missions-intro reveal">
          <div><p className="eyebrow">{c.special.eyebrow}</p></div>
          <div>
            <h2 id="offer-special-title">{c.special.title}</h2>
            <p className="atl-missions-lead">{c.special.lead}</p>
          </div>
        </div>
        <ul className="atl-missions-list">{c.special.items.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><h3>{title}</h3><p>{text}</p></li>)}</ul>
      </div>
    </section>}

    <section className="atl-steps atl-offer-scope container" aria-labelledby="offer-scope-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.scopeEyebrow}</p>
        <div><h2 id="offer-scope-title">{c.scopeTitle}</h2><p>{c.scopeLead}</p></div>
      </header>
      <ul className="atl-missions-list">{c.scope.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><h3>{title}</h3><p>{text}</p></li>)}</ul>
    </section>

    <section className="atl-steps container" aria-labelledby="offer-method-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.methodEyebrow}</p>
        <h2 id="offer-method-title">{c.methodTitle}</h2>
      </header>
      <ol className="atl-step-list atl-step-list--four">{c.method.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>

    <section className="atl-pains container" aria-labelledby="offer-deliverables-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.deliverablesEyebrow}</p>
        <h2 id="offer-deliverables-title">{ui.deliverablesTitle}</h2>
      </header>
      <ul className="atl-pain-list">{c.deliverables.map((item, index) => <li className="reveal" key={item} style={{ '--i': index }}>{item}</li>)}</ul>
    </section>

    <section className="atl-steps atl-offer-format container" aria-labelledby="offer-format-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.formatEyebrow}</p>
        <h2 id="offer-format-title">{ui.formatTitle}</h2>
      </header>
      <ul className="atl-missions-list atl-audience-list">{ui.format.map(([title, text], index) => <li className="reveal" key={title} style={{ '--i': index }}><h3>{title}</h3><p>{text}</p></li>)}</ul>
    </section>

    <section className="atl-trust container reveal" aria-labelledby="offer-proof-title">
      <div className="atl-trust-heading">
        <p className="eyebrow">{ui.proofEyebrow}</p>
        <h2 id="offer-proof-title">{ui.proofTitle}</h2>
        <div className="atl-trust-orbit"><img className="atl-trust-photo" src="/photoAntoine.jpg" srcSet="/photoAntoine-400.webp 400w, /photoAntoine-719.webp 719w" sizes="300px" alt={ui.photoAlt} width="719" height="662" loading="lazy" /><span aria-hidden="true" /></div>
      </div>
      <div className="atl-trust-copy">
        {c.proof.map(text => <p key={text}>{text}</p>)}
        <Link className="text-link" to={isFr ? '/fr/parcours' : '/en/experience'}>{ui.background}<ArrowRight size={17} /></Link>
      </div>
    </section>

    <section className="atl-steps container" aria-labelledby="offer-faq-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.faqEyebrow}</p>
        <h2 id="offer-faq-title">{ui.faqTitle}</h2>
      </header>
      <div className="atl-faq-list reveal">{c.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="atl-steps container" aria-labelledby="offer-related-title">
      <header className="atl-section-heading reveal">
        <p className="eyebrow">{ui.relatedEyebrow}</p>
        <h2 id="offer-related-title">{ui.relatedTitle}</h2>
      </header>
      <nav className="atl-offer-related reveal" aria-labelledby="offer-related-title">{Object.keys(offers).filter(key => key !== offer).map(key => {
        const [title, text] = offers[key][locale].card;
        return <Link key={key} to={offerPaths[key][lang]}><strong>{title}<ArrowRight aria-hidden="true" size={18} /></strong><span>{text}</span></Link>;
      })}</nav>
    </section>

    <section className="atl-contact" id="contact">
      <div className="container reveal">
        <div className="atl-contact-heading">
          <p className="eyebrow">{ui.contactEyebrow}</p>
          <h2>{c.contactTitle}</h2>
          <p>{c.contactText}</p>
        </div>
        <div className="atl-contact-links">
          <a href={mailto(c.subject)}><Mail aria-hidden="true" /><span><small>{ui.emailLabel}</small><strong>{email}</strong></span></a>
          <a href={malt} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness aria-hidden="true" /><span><small>{ui.maltLabel}</small><strong>Malt</strong></span></a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /><span><small>{ui.linkedinLabel}</small><strong>LinkedIn</strong></span></a>
        </div>
      </div>
    </section>

    <nav className={`atl-sticky-cta${showSticky ? ' is-visible' : ''}`} aria-label={ui.contactLabel}>
      <a href={mailto(c.subject)}><Mail aria-hidden="true" />{ui.stickyEmail}</a>
      <a href={malt} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness aria-hidden="true" />{ui.stickyMalt}</a>
    </nav>
  </div>;
}
