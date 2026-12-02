import React, {useId, useMemo, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import {useDiscovery, DiscoveryCue} from '../Discovery';
import Icon from './Icon';
import content from './content.json';
import './styles.css';

type Text = {nl:string; en:string};
type Node = {icon:string; label:Text};
type Step = {icon:string; label:Text; text:Text; nodes?:Node[]; href?:string; blocked?:boolean};
type Visual = {title:Text; note:Text; kind?:string; steps:Step[]};

export default function ArticleVisual({topic, locale}: {topic:string; locale?:string}) {
 const {i18n}=useDocusaurusContext();
 const en=(locale || i18n.currentLocale)==='en';
 const lang=en?'en':'nl';
 const id=useId();
 const visual=(content as Record<string,Visual>)[topic];
 const [active,setActive]=useState(0);
 const preview=useMemo(()=>visual.steps.map((_,i)=>(i+1)%visual.steps.length),[visual]);
 const discovery=useDiscovery(preview,setActive);
 const selected=visual.steps[active];
 const route=selected.nodes;
 return <figure ref={discovery.root} className="doc-visual" data-doc-visual={topic} data-active-step={active} aria-labelledby={`${id}-title`}>
  <div className="doc-visual-heading"><span>{en?'Explore the explanation':'Bekijk stap voor stap'}</span><strong id={`${id}-title`}>{visual.title[lang]}</strong></div>
  <DiscoveryCue state={discovery.state} stop={discovery.stop} en={en}/>
  {visual.kind==='curve' && <svg className="doc-visual-curve" viewBox="0 0 640 220" role="img" aria-label={en?'Illustrative charging curve: power rises, holds, tapers, then stops.':'Illustratieve laadcurve: vermogen stijgt, blijft stabiel, neemt af en stopt.'}>
   <path className="curve-grid" d="M55 25V175H610M55 75H610M55 125H610"/>
   <path className="curve-area" d="M65 175 140 50 315 50 510 140 560 175Z"/>
   <path className="curve-line" d="M65 175 140 50 315 50 510 140 560 175"/>
   <circle className="curve-point" cx={[105,230,420,560][active]} cy={[108,50,98,175][active]} r="8"/>
   <text x="55" y="17">{en?'Power (illustrative)':'Vermogen (illustratief)'}</text><text x="550" y="205">{en?'Time':'Tijd'}</text>
  </svg>}
  <div className={`doc-visual-options ${route?'is-routes':'is-flow'}`} role="group" aria-label={en?'Choose an option to explore':'Kies een optie om te bekijken'}>
   {visual.steps.map((step,index)=><button type="button" key={index} aria-pressed={active===index} aria-controls={`${id}-detail`} onClick={()=>{discovery.stop();setActive(index);}}>
    <span className="doc-visual-icon"><Icon name={step.icon}/></span><span>{step.label[lang]}</span>
   </button>)}
  </div>
  {route && <div className="doc-visual-route" data-blocked={selected.blocked || undefined} aria-label={en?'Selected communication path':'Geselecteerd communicatiepad'}>
   {route.map((node,index)=><React.Fragment key={`${active}-${index}`}>
    {index>0 && <span className="doc-visual-connector" aria-hidden="true"><i/></span>}
    <div className="doc-visual-node"><Icon name={node.icon}/><strong>{node.label[lang]}</strong></div>
   </React.Fragment>)}
  </div>}
  <div id={`${id}-detail`} className="doc-visual-detail" aria-live="polite" aria-atomic="true"><strong>{selected.label[lang]}</strong><p>{selected.text[lang]}</p>
   {selected.href && <Link to={`${en?'/en':''}/docs/${selected.href}`}>{en?'Read the guide':'Lees de uitleg'}</Link>}
  </div>
  <figcaption>{visual.note[lang]}</figcaption>
  <ol className="doc-visual-print">{visual.steps.map((step,index)=><li key={index}><strong>{step.label[lang]}</strong> — {step.text[lang]}</li>)}</ol>
 </figure>;
}
