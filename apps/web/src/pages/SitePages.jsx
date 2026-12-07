import { ArrowDown, ArrowRight, ExternalLink, MousePointerClick } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { useLocale, useLocalizedContent } from '@/i18n';
import './solar-pages.css';
import './pawnch-project.css';

const useT=()=>useLocalizedContent();
const Chips=({items})=><div className="chips">{items.map(x=><span key={x}>{x}</span>)}</div>;
const Intro=({eyebrow,title,lead,className=''})=><header className={`page-intro container reveal ${className}`}><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1></div><div><p className="lead">{lead}</p></div></header>;
const Flow=({steps,className=''})=><div className={`flow ${className}`}>{steps.map((step,index)=><div className="flow-item" key={step}><span>{String(index+1).padStart(2,'0')}</span><strong>{step}</strong>{index<steps.length-1&&<ArrowRight aria-hidden="true"/>}</div>)}</div>;

function MalunTile(){const isFr=useLocale()==='fr';const [flipped,setFlipped]=useState(false);return <>
  <button type="button" className={`learning-slab${flipped?' is-flipped':''}`} onClick={()=>setFlipped(value=>!value)} aria-pressed={flipped} aria-label={isFr?'Retourner la carte : 學, xué, learn':'Flip the card: 學, xué, learn'}>
    <span className="learning-slab__flip" aria-hidden="true">
      <span className="learning-slab__face"><strong>學</strong><i/></span>
      <span className="learning-slab__face learning-slab__face--back"><span className="learning-slab__answer"><small>xué</small><strong>Learn</strong></span><i/></span>
    </span>
  </button>
  <button type="button" className={`visual-pill learning-hint${flipped?' is-flipped':''}`} tabIndex={-1} aria-hidden="true" onClick={()=>setFlipped(value=>!value)}><MousePointerClick/>{flipped?(isFr?'Cliquez pour revenir':'Click to flip back'):(isFr?'Cliquez sur la carte':'Click the card')}</button>
</>}

function LabCore({to,title}){const isFr=useLocale()==='fr';return <Link to={to} className="orbit-project__visual orbit-project__visual--link" aria-label={`${isFr?'Explorer':'Explore'} ${title}`}>
  <svg className="system-streams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M21 26 L50 50"/><path d="M85 35 L50 50"/><path d="M44 83 L50 50"/></svg>
  <div className="system-orbit system-orbit--wide" aria-hidden="true"/><div className="system-orbit system-orbit--tight" aria-hidden="true"/>
  <div className="system-core" aria-hidden="true"><i className="system-core__magma"/><i className="system-core__shade"/><span>ATL</span></div>
  <i className="system-node system-node--one" aria-hidden="true"/><i className="system-node system-node--two" aria-hidden="true"/><i className="system-node system-node--three" aria-hidden="true"/>
  <span className="visual-pill system-cta" aria-hidden="true">{isFr?'Explorer le lab':'Explore the lab'}<ArrowRight/></span>
</Link>}

function PawnchVisual(){const isFr=useLocale()==='fr';return <div className="orbit-project__visual pawnch-card-art">
  <img className="pawnch-card-art__icon" src="/pawnch-app/icon.png" alt={isFr?'Icône de l’app Pawnch':'Pawnch app icon'} width="256" height="256"/>
  <img className="pawnch-card-art__cat" src="/pawnch-app/cat-proud.svg" alt={isFr?'Le chat de Pawnch':'The Pawnch cat'} width="120" height="90"/>
</div>}

function ProjectFeature({project,to,label,type,index}){return <article className={`orbit-project orbit-project--${type} reveal`}>
  {type==='atl'?<LabCore to={to} title={project.title}/>:type==='pawnch'?<PawnchVisual/>:<div className="orbit-project__visual"><MalunTile/><div className="learning-sequence" aria-hidden="true"><span>Study</span><b/><span>Review</span><b/><span>Progress</span></div></div>}
  <div className="orbit-project__copy"><div className="orbit-project__meta"><span>0{index}</span><p>{project.kicker}</p></div><h2>{project.title}</h2><p className={`orbit-project__status is-${type}`}><i aria-hidden="true"/>{project.status}</p><p className="orbit-project__description">{project.text}</p><ul className="orbit-project__facts">{project.facts.map(fact=><li key={fact}>{fact}</li>)}</ul><Chips items={project.tags}/><Link className="solar-link" to={to}>{label}<ArrowRight size={17}/></Link></div>
</article>}

// Activité GitHub depuis août 2026, relevée au build (tools/github-activity.js) : rien n'est demandé à GitHub par le visiteur.
const activityFiles=import.meta.glob('../content/github-activity*.json',{eager:true,import:'default'});
const activity=activityFiles['../content/github-activity.generated.json']||activityFiles['../content/github-activity.json'];
const MONTHS={fr:['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const LONG_MONTHS={fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const thousands=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function CodeActivity({isFr}){
  if(!activity?.days?.length)return null;
  const lang=isFr?'fr':'en';const day=d=>{const [y,m,dd]=d.split('-').map(Number);return {y,m:m-1,d:dd,wd:new Date(Date.UTC(y,m-1,dd)).getUTCDay()};};
  const first=day(activity.days[0][0]).wd;const cells=activity.days.map(([date,level,count],i)=>({date,level,count,col:Math.floor((i+first)/7),row:(i+first)%7}));
  const weeks=cells.at(-1).col+1;const size=11,gap=3,left=0,top=16;const width=weeks*(size+gap);
  const labels=cells.filter(c=>day(c.date).d===1||c===cells[0]).map(c=>({col:c.col,text:MONTHS[lang][day(c.date).m]}));
  const until=day(activity.until);const since=day(activity.since);
  const label=n=>isFr?`${n} contribution${n>1?'s':''}`:`${n} contribution${n===1?'':'s'}`;
  return <section className="code-activity container reveal" aria-labelledby="code-activity-title">
    <div className="code-activity__head"><div><p className="solar-index">{isFr?'Activité de code':'Code activity'}</p><h2 id="code-activity-title">{thousands(activity.total)} contributions <span>{isFr?`depuis ${LONG_MONTHS.fr[since.m]} ${since.y}`:`since ${LONG_MONTHS.en[since.m]} ${since.y}`}</span></h2></div>
      <a className="solar-link" href={`https://github.com/${activity.user}`} target="_blank" rel="noopener noreferrer">GitHub<ArrowRight size={16}/></a></div>
    <figure className="code-activity__graph"><svg viewBox={`0 0 ${width} ${top+7*(size+gap)}`} style={{maxWidth:`${width*1.6}px`}} role="img" aria-label={isFr?`Graphe des contributions GitHub, ${thousands(activity.total)} depuis ${LONG_MONTHS.fr[since.m]} ${since.y}`:`GitHub contribution graph, ${thousands(activity.total)} since ${LONG_MONTHS.en[since.m]} ${since.y}`}>
      {labels.map(l=><text key={l.col} x={left+l.col*(size+gap)} y={10}>{l.text}</text>)}
      {cells.map(c=><rect key={c.date} className={`is-level-${c.level}`} x={left+c.col*(size+gap)} y={top+c.row*(size+gap)} width={size} height={size} rx={2.5}><title>{`${label(c.count)} · ${day(c.date).d} ${MONTHS[lang][day(c.date).m]}`}</title></rect>)}
    </svg><figcaption><span>{isFr?`Relevé du ${until.d} ${LONG_MONTHS.fr[until.m]} ${until.y}`:`As of ${until.d} ${LONG_MONTHS.en[until.m]} ${until.y}`}</span><span className="code-activity__legend" aria-hidden="true">{isFr?'Moins':'Less'}{[0,1,2,3,4].map(l=><i key={l} className={`is-level-${l}`}/>)}{isFr?'Plus':'More'}</span></figcaption></figure>
  </section>;
}

export function ProjectsPage(){const t=useT();const locale=useLocale();const isFr=locale==='fr';return <div className="solar-page projects-orbit-page"><PageMeta title={`${t.projects.title} · Antoine Leflon`} description={t.projects.description} alternatePath={isFr?'/en/projects':'/fr/projets'}/><header className="solar-page-intro projects-intro container reveal"><div><p className="solar-index">01 / {isFr?'Projets sélectionnés':'Selected work'}</p><h1>{t.projects.title}<span>.</span></h1></div><p>{t.projects.lead}</p></header><section className="orbit-projects container" aria-label={isFr?'Projets sélectionnés':'Selected projects'}><ProjectFeature project={t.projects.atl} to={isFr?'/fr/projets/atl-lab':'/en/projects/atl-lab'} label={t.ui.caseStudy} type="atl" index="1"/><ProjectFeature project={t.projects.hanzi} to={isFr?'/fr/projets/malun':'/en/projects/malun'} label={t.projects.hanzi.exploreLabel} type="malun" index="2"/><ProjectFeature project={t.projects.pawnch} to={isFr?'/fr/projets/pawnch':'/en/projects/pawnch'} label={t.projects.pawnch.exploreLabel} type="pawnch" index="3"/></section>
  <CodeActivity isFr={isFr}/>
  <nav className="projects-exit container" aria-label={isFr?'Suite':'Next'}><Link className="solar-link" to={isFr?'/fr/parcours':'/en/experience'}>{isFr?'Voir mon parcours':'See my experience'}<ArrowRight size={16}/></Link><Link className="projects-bridge" to={isFr?'/atl':'/en/atl'}>{isFr?'Ce savoir-faire, je le mets au service des entreprises avec ATL':'I bring this know-how to businesses with ATL'}<ArrowRight aria-hidden="true"/></Link></nav></div>}

export function NotFoundPage(){const locale=useLocale();const isFr=locale==='fr';const copy=isFr?{title:'Page introuvable',description:'La page demandée est introuvable.',eyebrow:'Erreur 404',text:'Cette page n’existe pas ou a été déplacée.',home:'Retour à l’accueil',projects:'Voir les projets'}:{title:'Page not found',description:'The requested page could not be found.',eyebrow:'Error 404',text:'The page you are looking for does not exist or may have moved.',home:'Back to Home',projects:'View Projects'};return <><PageMeta title={`${copy.title} · Antoine Leflon`} description={copy.description} noindex/><section className="not-found container reveal"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}.</h1><p>{copy.text}</p><div><Link className="button primary" to={isFr?'/fr':'/en'}>{copy.home}</Link><Link className="text-link" to={isFr?'/fr/projets':'/en/projects'}>{copy.projects}<ArrowRight size={17}/></Link></div></section></>}
