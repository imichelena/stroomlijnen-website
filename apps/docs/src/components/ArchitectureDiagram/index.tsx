import React, {useRef, useState} from 'react';
import './styles.css';
import ArticleVisual from '../ArticleVisual';
export default function ArchitectureDiagram({name, title, description, nl=false}: {name:string; title:string; description:string; nl?:boolean}) {
 const base='/img/architecture/'+name;
 const dialog=useRef<HTMLDialogElement>(null);
 const [zoom,setZoom]=useState(false);
 const enlarge=()=>{setZoom(false);dialog.current?.showModal();};
 const images=<><img className="architecture-light" src={base+'-light.svg?revision=public-overview-4'} width="1400" height="1060" alt={description} loading="lazy" decoding="async" /><img className="architecture-dark" src={base+'.svg?revision=public-overview-4'} width="1400" height="1060" alt={description} loading="lazy" decoding="async" /></>;
 return <section className="architecture-section">
  <ArticleVisual topic={name==='01-security-architecture'?'security-layers':'security-protocols'} locale={nl?'nl':'en'} />
  <details className="architecture-reference"><summary>{nl?'Volledig referentiediagram en SVG-downloads':'Full reference diagram and SVG downloads'}</summary>
  <figure className="architecture-figure">
  <button type="button" className="architecture-scroll architecture-preview" aria-label={nl?'Vergroot: '+title:'Enlarge: '+title} aria-haspopup="dialog" onClick={enlarge}>{images}<span className="architecture-preview-cue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 12h8m-4-4v8"/></svg>{nl?'Bekijk de details':'Explore the details'}</span></button>
  <figcaption><strong>{title}</strong><p>{description}</p>
   <button type="button" className="button button--secondary" aria-haspopup="dialog" onClick={enlarge}>{nl?'Diagram vergroten':'Enlarge diagram'}</button>
   <p>{nl?'Het volledige diagram past in de pagina. Vergroot het voor details. De diagramlabels zijn in het Engels.':'The full diagram fits the page. Enlarge it to inspect the details.'}</p>
   <a href={base+'-light.svg?revision=public-overview-4'} target="_blank" rel="noopener noreferrer">{nl?'Open licht diagram (SVG)':'Open light diagram (SVG)'}</a>{' · '}
   <a href={base+'.svg?revision=public-overview-4'} target="_blank" rel="noopener noreferrer">{nl?'Open donker diagram (SVG)':'Open dark diagram (SVG)'}</a>
  </figcaption>
  <dialog ref={dialog} className="architecture-dialog" aria-label={title}>
   <div className="architecture-dialog-toolbar"><strong>{title}</strong><button type="button" onClick={()=>setZoom(!zoom)}>{zoom?(nl?'Passend maken':'Fit diagram'):(nl?'Inzoomen':'Zoom in')}</button><button type="button" onClick={()=>dialog.current?.close()}>{nl?'Sluiten':'Close'}</button></div>
   <div className={'architecture-dialog-canvas'+(zoom?' is-zoomed':'')} tabIndex={0} role="region" aria-label={nl?'Diagramdetails; gebruik de pijltjestoetsen om te scrollen':'Diagram details; use arrow keys to scroll'}>{images}</div>
  </dialog>
 </figure></details></section>;
}
