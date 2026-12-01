import React, {useMemo, useState} from 'react';
import {publications, themes, citation, bibtex, venueLine, isMe} from '../data/publications.js';

// Published, DOI-registered records only (see src/data/publications.js).
const groups = [
  {label: 'Journal articles', kind: 'journal'},
  {label: 'Conference papers', kind: 'conference'}
];

export default function PublicationLibrary() {
  const [query,setQuery]=useState(''), [kind,setKind]=useState('all'), [theme,setTheme]=useState('all'), [message,setMessage]=useState('');
  const data=useMemo(()=>publications.filter(p=>
    (kind==='all'||p.kind===kind) && (theme==='all'||p.theme===theme) &&
    [p.title,p.venue,p.authors.join(' '),p.doi,p.year].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  ),[query,kind,theme]);
  async function copy(p){try{await navigator.clipboard.writeText(citation(p));setMessage(`Citation copied: ${p.title}`)}catch{setMessage('Copy unavailable. Open the citation, then select and copy the text.')}}
  function download(p){const url=URL.createObjectURL(new Blob([bibtex(p)],{type:'application/x-bibtex;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`${p.id}.bib`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  return <div className="library-app">
    <div className="library-filters">
      <label>Search<input type="search" value={query} placeholder="Title, author, venue, DOI or year" onChange={e=>setQuery(e.target.value)}/></label>
      <label>Type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="all">All publications</option><option value="journal">Journal articles</option><option value="conference">Conference papers</option></select></label>
      <label>Topic<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="all">All topics</option>{themes.map(t=><option key={t.key} value={t.key}>{t.name}</option>)}</select></label>
    </div>
    <p className="count" aria-live="polite">{data.length} of {publications.length} publications</p><p className="copy-status" role="status">{message}</p>
    <div className="library-items">{groups.map(group=>{
      const items=data.filter(p=>p.kind===group.kind).sort((a,b)=>b.year-a.year);
      return items.length > 0 && <section className="publication-group" key={group.kind}><h2 className="group-title">{group.label}</h2>{items.map(p=>
        <article key={p.id}>
          <div className="library-meta"><span>{p.year}</span><span>{p.kind === 'journal' ? 'Journal article' : 'Conference paper'}</span></div>
          <h3><a href={`https://doi.org/${p.doi}`}>{p.title}</a></h3>
          <p className="authors">{p.authors.map((a,i)=><React.Fragment key={a}>{i>0?', ':''}{isMe(a)?<strong>{a}</strong>:a}</React.Fragment>)}</p>
          <p className="venue"><i>{venueLine(p)}</i> · {p.year}</p>
          <details className="citation-detail"><summary>Citation</summary><p className="citation">{citation(p)}</p></details>
          <div className="citation-actions"><a href={`https://doi.org/${p.doi}`}>doi:{p.doi}</a><button type="button" onClick={()=>copy(p)}>Copy citation</button><button type="button" onClick={()=>download(p)}>BibTeX</button></div>
        </article>)}</section>})}{data.length===0&&<div className="empty">No matching publications.</div>}</div>
  </div>;
}
