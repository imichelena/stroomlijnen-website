import React, {useId} from 'react';
import Icon from '../ArticleVisual/Icon';
import './styles.css';

type Kind = 'tour' | 'roaming' | 'installation' | 'protocol-stack' | 'certificate-tree' | 'capacity-example';
type Props = {kind: Kind; locale?: 'nl' | 'en'; measured?: boolean};

export default function ConceptDiagram({kind, locale='nl', measured=false}: Props) {
 const en=locale==='en';
 const id=useId();
 const title={
  tour:en?'Charging around the working day':'Laden rond de werkdag',
  roaming:en?'From charging card to invoice':'Van laadpas naar factuur',
  installation:en?'From intake to commissioning':'Van intake tot inbedrijfname',
  'protocol-stack':en?'The communication stack':'De communicatiestack',
  'certificate-tree':en?'A chain of trust':'Een keten van vertrouwen',
  'capacity-example':en?'The same connection, different headroom':'Dezelfde aansluiting, andere ruimte',
 }[kind];
 const node=(icon:string, label:string, detail?:string)=><><span className="concept-icon"><Icon name={icon}/></span><div><strong>{label}</strong>{detail&&<p>{detail}</p>}</div></>;
 const stages=en ? [
  ['account','Intake and data analysis','1–2 weeks'],
  ['invoice','Proposal and agreement','1–3 weeks'],
  ['invoice','Subsidy application','Before ordering; required above €25,000'],
  ['tools','Order and preparation','Planning agreed with you'],
  ['crate','Delivery','Timing agreed for your site'],
  ['plug','Installation and connection','1–3 days · by your own electrician'],
  ['check','Commissioning and testing','1–3 days'],
 ] : [
  ['account','Intake en data-analyse','1–2 weken'],
  ['invoice','Voorstel en overeenkomst','1–3 weken'],
  ['invoice','Subsidieaanvraag','Vóór de bestelling; verplicht boven € 25.000'],
  ['tools','Bestelling en voorbereiding','Planning in overleg met u'],
  ['crate','Levering','Afgestemd op uw locatie'],
  ['plug','Installatie en aansluiting','1–3 dagen · door uw installateur'],
  ['check','Inbedrijfname en test','1–3 dagen'],
 ];
 const stack=en ? [
  ['Application','ISO 15118-2 / -20 messages (SessionSetup, Authorize, …)'],
  ['Presentation','EXI · compact binary XML encoding'],
  ['Session','TLS · depending on protocol and authentication method'],
  ['Transport','TCP/IP'],
  ['Network','IPv6 link-local'],
  ['Data link','SLAC · which vehicle belongs to which charger'],
  ['Physical','HomePlug Green PHY (PLC) + Control Pilot (IEC 61851-1)'],
 ] : [
  ['Applicatie','ISO 15118-2 / -20 berichten (SessionSetup, Authorize, …)'],
  ['Presentatie','EXI · compacte binaire XML-codering'],
  ['Sessie','TLS · afhankelijk van protocol en authenticatiemethode'],
  ['Transport','TCP/IP'],
  ['Netwerk','IPv6 link-local'],
  ['Datalink','SLAC · welk voertuig hoort bij welke lader'],
  ['Fysiek','HomePlug Green PHY (PLC) + Control Pilot (IEC 61851-1)'],
 ];
 return <figure className={`concept-diagram concept-${kind}`} aria-labelledby={`${id}-title`}>
  <figcaption className="concept-heading" id={`${id}-title`}>{title}</figcaption>
  {kind==='tour'&&<ol className="concept-journey">
   <li>{node('building',en?'Home base':'Thuisbasis',en?'Leave with a full battery':'Met een volle accu vertrekken')}</li>
   <li>{node('charger',en?'Theatre / venue':'Theater / locatie',en?'Charge during get-in, show and get-out':'Laden tijdens opbouw, voorstelling en afbouw')}</li>
   <li>{node('battery',en?'Back to base':'Terug naar de thuisbasis',en?'Top up at home if needed':'Eventueel thuis bijladen')}</li>
  </ol>}
  {kind==='roaming'&&<div className="concept-roaming-stages">
   <div className="concept-roaming-pair"><div className="concept-node">{node('card',en?'Driver’s card':'Pas van de chauffeur','eMSP A')}</div><span className="concept-arrow" aria-hidden="true">→</span><div className="concept-node">{node('charger',en?'Charge point':'Laadpunt','CPO B')}</div></div>
   <div className="concept-roaming-pair concept-roaming-link"><div className="concept-node">{node('cloud','Backend CPO B')}</div><span className="concept-protocol"><strong>OCPI</strong><span aria-hidden="true">↔</span></span><div className="concept-node">{node('network','Backend eMSP A')}</div></div>
   <div className="concept-roaming-invoice">{node('invoice',en?'Invoice from eMSP A to the driver':'Factuur van eMSP A aan de chauffeur')}</div>
  </div>}
  {kind==='installation'&&<ol className="concept-timeline">{stages.map(([icon,label,detail],i)=><li key={label}><span className="concept-index" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{node(icon,label,detail)}</li>)}</ol>}
  {kind==='protocol-stack'&&<ol className="concept-stack">{stack.map(([label,detail],i)=><li key={label}><span className="concept-layer" aria-hidden="true">{7-i}</span><strong>{label}</strong><span>{detail}</span></li>)}</ol>}
  {kind==='certificate-tree'&&<div className="concept-trust-tree">
   <div className="concept-trust-root">{node('shield','V2G Root CA',en?'Trust anchor':'Vertrouwensanker')}</div>
   <ul className="concept-trust-branches"><li>{node('charger','CPO Sub-CA',en?'Charger certificate (EVSE)':'Certificaat van de lader (EVSE)')}</li><li>{node('car','eMSP Sub-CA',en?'Contract certificate in the vehicle':'Contractcertificaat in het voertuig')}</li></ul>
  </div>}
  {kind==='capacity-example'&&<div className="concept-capacity">
   <div className="concept-capacity-limit"><span className="concept-icon"><Icon name="grid"/></span><div><span>GTV</span><strong>270 <small>kW</small></strong></div></div>
   {[{used:220,free:50,label:en?(measured?'Measured evening peak':'Evening consumption'):(measured?'Gemeten avondpiek':'Avondverbruik')},{used:40,free:230,label:en?(measured?'Measured daytime demand':'Daytime'):(measured?'Gemeten overdag':'Overdag')}].map(row=><div className="concept-capacity-row" key={row.label}>
    <strong>{row.label}</strong><div className="concept-capacity-bar" aria-hidden="true"><span style={{width:`${row.used/270*100}%`}}/><span style={{width:`${row.free/270*100}%`}}/></div>
    <div className="concept-capacity-values"><span><i/>{row.used} kW {en?'used':'verbruik'}</span><span><i/>{row.free} kW {en?'headroom':'ruimte'}</span></div>
   </div>)}
  </div>}
 </figure>;
}
