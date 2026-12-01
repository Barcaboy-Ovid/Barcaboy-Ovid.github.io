import React, {useMemo, useState} from 'react';
import records from '../research.json';
import {additionalPublications} from './additionalPublications.js';
import {bibliographic, citation, bibtex} from './bibliography.js';

const displayText = value => value?.replaceAll("—", " – ");
// Only publisher-verified published records and the accepted article are listed; unpublished manuscripts are not.
const allPublications = [...records.publications, ...additionalPublications].filter(p => p.status === 'Published' || p.status === 'Accepted');
const groups = [
  {label: 'Accepted for publication', matches: p => p.status === 'Accepted'},
  {label: 'Journal articles', matches: p => p.status === 'Published' && p.kind === 'Journal article'},
  {label: 'Conference proceedings', matches: p => p.status === 'Published' && p.kind === 'Conference proceeding'}
];

export default function PublicationLibrary() {
  const [query,setQuery]=useState(''), [status,setStatus]=useState('all'), [theme,setTheme]=useState('all'), [message,setMessage]=useState('');
  const data=useMemo(()=>allPublications.filter(p=>{
    const b=p.bib || bibliographic[p.id];
    return (status==='all'||p.status.toLowerCase()===status) && (theme==='all'||p.theme===theme) && [p.title,p.venue,p.authors,p.summary,b?.doi].join(' ').toLowerCase().includes(query.trim().toLowerCase());
  }),[query,status,theme]);
  async function copy(p,b){try{await navigator.clipboard.writeText(citation(p,b));setMessage(`Citation copied: ${displayText(p.title)}`)}catch{setMessage('Copy unavailable. Open Full citation, then select and copy the text manually.')}}
  function download(p,b){const url=URL.createObjectURL(new Blob([bibtex(p,b)],{type:'application/x-bibtex;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`${p.id}.bib`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  return <div className="library-app">
    <div className="library-filters">
      <label>Search research<input type="search" value={query} placeholder="Title, author, DOI, methods…" onChange={e=>setQuery(e.target.value)}/></label>
      <label>Publication status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option><option value="published">Published</option><option value="accepted">Accepted</option></select></label>
      <label>Research area<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="all">All research</option>{records.themes.map(t=><option key={t.key} value={t.key}>{t.name}</option>)}</select></label>
    </div>
    <p className="count" aria-live="polite">{data.length} record{data.length!==1?'s':''} / selected research</p><p className="copy-status" role="status">{message}</p>
    <div className="library-items">{groups.map(group=>{
      const items=data.filter(group.matches).sort((a,b)=>b.year-a.year);
      return items.length > 0 && <section className="publication-group" key={group.label}><h2 className="group-title">{group.label}</h2>{items.map(p=>{
        const b=p.bib || bibliographic[p.id];
        return <article key={p.id}><div className="library-meta"><span>{p.year}</span><span>{p.kind}</span><span className={`chip ${p.status.toLowerCase()}`}>{p.status}</span></div>
          <h3>{p.url?<a href={b?`https://doi.org/${b.doi}`:p.url}>{displayText(p.title)} ↗</a>:p.title}</h3>
          {b?<><p className="authors">{b.authors.map((a,i)=><React.Fragment key={a}>{i>0?', ':''}{/^(Anto|A\.) Ovid$/.test(a)?<strong>{a}</strong>:a}</React.Fragment>)}</p>
            <details className="citation-detail"><summary>Full citation</summary><p className="citation">{displayText(citation(p,b))}</p></details>{p.summary && <p>{p.summary}</p>}
            <div className="citation-actions"><a href={`https://doi.org/${b.doi}`}>DOI: {b.doi} ↗</a><button type="button" onClick={()=>copy(p,b)}>Copy citation</button><button type="button" onClick={()=>download(p,b)}>Download BibTeX</button></div></>
            :<><p className="venue">{p.venue}</p><p>{p.summary}</p><p className="pending">Accepted for publication. Volume, pages and DOI will be added when the article is published.</p></>}
        </article>})}</section>})}{data.length===0&&<div className="empty">No matching records. Try another term or status.</div>}</div>
  </div>;
}
