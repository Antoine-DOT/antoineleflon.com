import { ArrowLeft, ArrowRight, ExternalLink, PlayCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { NotFoundPage } from '@/pages/SitePages';
import './solar-pages.css';
import './news.css';

// Soft Solar 🪶 : la DA Solar du site, adoucie pour un contenu à lire. Une entrée par lundi, générée par la chaîne
// Patch & Coffee (en anglais depuis le 03/11) (src/content/news/AAAA-MM-JJ.json). Le numéro d'épisode suit l'ordre chronologique des entrées.
const chronological=Object.values(import.meta.glob('../content/news/*.json',{eager:true,import:'default'})).sort((a,b)=>a.date.localeCompare(b.date));
const issues=chronological.map((entry,index)=>({...entry,issue:index+1})).reverse();
// Dates écrites à la main, au format en-GB de Chrome : identiques au prérendu (Node) et dans le navigateur.
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const parts=value=>{const [y,m,d]=value.split('-').map(Number);return {y,m:m-1,d,wd:new Date(Date.UTC(y,m-1,d)).getUTCDay()};};
const longDate=value=>{const {y,m,d,wd}=parts(value);return `${DAYS[wd]} ${d} ${MONTHS[m]} ${y}`;};
const shortDate=value=>{const {m,d}=parts(value);return `${d} ${m===8?'Sept':MONTHS[m].slice(0,3)}`;};
const issueLabel=issue=>`#${String(issue).padStart(2,'0')}`;
const rank=index=>String(index+1).padStart(2,'0');
const cvss=value=>String(value);

function Facts({item}){return <ul className="news-facts" aria-label="At a glance">
  {item.exploited&&<li className="is-hot">Exploited</li>}<li>CVSS {cvss(item.cvss)}</li><li>Patch available</li>
</ul>}

const Cup=()=><svg viewBox="0 0 24 24"><path className="news-orbit__steam" d="M9 2.5c-1.2 1.5 1.2 2.5 0 4M13 2.5c-1.2 1.5 1.2 2.5 0 4"/><path d="M4 9h13v4.5a6.5 6.5 0 0 1-6.5 6.5A6.5 6.5 0 0 1 4 13.5z"/><path className="news-orbit__handle" d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5"/></svg>;
// Patch & Coffee : un petit soleil Solar et trois tasses en orbite, qui restent droites en tournant.
function Orbit(){return <span className="news-orbit" aria-hidden="true"><span className="news-orbit__sun"/>
  {['a','b','c'].map(k=><span key={k} className={`news-orbit__ring is-${k}`}><i><Cup/></i></span>)}</span>}

export function NewsIndexPage(){const [latest,...archive]=issues;
  return <div className="solar-page news-page"><PageMeta title="Patch & Coffee · Weekly cyber news · Antoine Leflon" description="Every Monday: the vulnerabilities exploited over the weekend, the patch to apply and the sources to check." locale="en"/>
    <header className="news-intro container"><Orbit/><p className="solar-index">Patch &amp; Coffee ☕ · every Monday</p><h1>News<span>.</span></h1>
      <p>The vulnerabilities exploited over the weekend, the patch to apply and the sources to check.</p></header>
    {latest&&<section className="news-latest container" aria-labelledby="news-latest-title">
      <p className="news-kicker">This week · {issueLabel(latest.issue)} · {longDate(latest.date)}</p>
      <h2 id="news-latest-title"><Link to={`/news/${latest.slug}`}>{latest.title}</Link></h2>
      <ol className="news-brief">{latest.items.map((item,index)=><li key={item.cves.join()}><span className="news-num">{rank(index)}</span><strong>{item.product}</strong><Facts item={item}/></li>)}</ol>
      <Link className="solar-link" to={`/news/${latest.slug}`}>Read the episode<ArrowRight size={16}/></Link>
    </section>}
    {archive.length>0&&<section className="news-archive container" aria-labelledby="news-archive-title"><h2 id="news-archive-title" className="news-kicker">Previous episodes</h2>
      <ul>{archive.map(entry=><li key={entry.slug}><Link to={`/news/${entry.slug}`}><span className="news-num">{issueLabel(entry.issue)}</span><time dateTime={entry.date}>{shortDate(entry.date)}</time><strong>{entry.title}</strong><small>{entry.items.map(item=>item.product).join(' · ')}</small></Link></li>)}</ul>
    </section>}
  </div>}

export function NewsArticlePage(){const {slug}=useParams();const position=issues.findIndex(item=>item.slug===slug);if(position<0)return <NotFoundPage/>;
  const entry=issues[position],newer=issues[position-1],older=issues[position+1];
  return <div className="solar-page news-page"><PageMeta title={`${entry.title} · Patch & Coffee ${issueLabel(entry.issue)}`} description={entry.items.map(item=>item.product).join(', ')} locale="en"/>
    <header className="news-article-intro container"><Orbit/><Link className="solar-link news-back" to="/news"><ArrowLeft size={16}/>All episodes</Link>
      <p className="news-kicker">Patch &amp; Coffee · {issueLabel(entry.issue)} · {longDate(entry.date)}</p><h1>{entry.title}</h1>
      <ol className="news-brief">{entry.items.map((item,index)=><li key={item.cves.join()}><a href={`#vuln-${index+1}`}><span className="news-num">{rank(index)}</span><strong>{item.product}</strong></a><Facts item={item}/></li>)}</ol>
      {entry.video&&<a className="solar-link" href={entry.video} target="_blank" rel="noreferrer"><PlayCircle size={16}/>Watch the video on LinkedIn</a>}
    </header>
    <div className="news-items container">{entry.items.map((item,index)=><article key={item.cves.join()} id={`vuln-${index+1}`} className="news-item">
      <span className="news-num news-item__rank">{rank(index)}</span>
      <div className="news-item__body"><h2>{item.product}</h2><Facts item={item}/><p>{item.summary}</p>
        <dl className="news-sheet">
          <div><dt>CVE</dt><dd className="news-mono">{item.cves.join(' · ')}</dd></div>
          <div><dt>Patch</dt><dd><a href={item.patch.url} target="_blank" rel="noreferrer">{item.patch.label}<ExternalLink size={14}/></a></dd></div>
          <div><dt>Sources</dt><dd>{item.sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</dd></div>
        </dl></div>
    </article>)}</div>
    <aside className="news-advice container"><p className="news-kicker">Tip of the week</p><blockquote>{entry.advice}</blockquote></aside>
    <nav className="news-pager container" aria-label="Other episodes">
      {older?<Link to={`/news/${older.slug}`}><ArrowLeft size={16}/><span><small>{issueLabel(older.issue)}</small>{older.title}</span></Link>:<span/>}
      {newer&&<Link to={`/news/${newer.slug}`} className="is-next"><span><small>{issueLabel(newer.issue)}</small>{newer.title}</span><ArrowRight size={16}/></Link>}
    </nav>
  </div>}
