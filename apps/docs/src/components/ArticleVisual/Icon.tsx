import React, {useId} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

// One illustrated family: navy outlines, light faces and shallow cel shading.
// Specific products stay separate from generic and customer-owned equipment.
const equipment:Record<string,string> = {
 plug:'ccs2-connector', meter:'electricity-meter', distribution:'distribution-board',
 dc:'dc-charger', ac:'ac-charger', ess:'ess-cabinet', ems:'ems-controller', bastion:'ems-controller',
};

export default function Icon({name}: {name:string}) {
 const base=useBaseUrl('/img/icons/');
 const id='di'+useId().replace(/[^a-zA-Z0-9]/g,'');
 const ink='#18343d', paper='#fffefa', pale='#dce8e7', side='#8da8b2', teal='#719aa4', sage='#b2cf8a';
 const line={fill:'none',stroke:ink,strokeWidth:2.8,strokeLinecap:'round' as const,strokeLinejoin:'round' as const};
 const face={...line,fill:paper}, shade={...line,fill:pale}, edge={...line,fill:side};
 const fine={...line,strokeWidth:2};
 const drawings:Record<string,React.ReactNode>={
  card:<><rect x="14" y="25" width="72" height="50" rx="8" {...edge}/><rect x="9" y="20" width="72" height="50" rx="7" {...face}/><path d="M10 32h70v10H10z" fill={teal}/><rect x="20" y="48" width="15" height="11" rx="2" {...shade}/><path d="M59 48q8 6 0 12m6-17q13 11 0 22" {...fine}/></>,
  invoice:<><path d="M27 13h35l16 16v57H27z" {...edge}/><path d="M20 8h36l16 16v57H20z" {...face}/><path d="M56 8v16h16" {...shade}/><path d="M31 36h28M31 45h28M31 54h17M31 67h12" {...fine}/><circle cx="68" cy="69" r="16" {...shade} fill={sage}/><path d="m61 69 5 5 10-11" {...line}/></>,
  clock:<><circle cx="51" cy="49" r="35" {...edge}/><circle cx="46" cy="44" r="35" {...shade}/><circle cx="46" cy="44" r="28" {...face}/><path d="M46 22v22l14 9M46 20v3M70 44h-3M46 68v-3M22 44h3" {...line}/><circle cx="46" cy="44" r="3" fill={teal}/></>,
  battery:<><rect x="35" y="10" width="26" height="8" rx="2" {...edge}/><rect x="24" y="20" width="49" height="63" rx="7" {...edge}/><rect x="18" y="16" width="49" height="63" rx="7" {...face}/><rect x="27" y="26" width="31" height="43" rx="3" {...shade}/><path d="m45 31-12 20h11l-4 14 15-22H44z" fill={teal} stroke={ink} strokeWidth="1.7" strokeLinejoin="round"/></>,
  shield:<><path d="m50 12 30 11v22c0 20-17 36-30 43-14-7-30-23-30-43V23z" {...edge}/><path d="m44 7 30 11v22c0 20-17 36-30 43-14-7-30-23-30-43V18z" {...shade}/><path d="m44 15 22 8v17c0 15-12 28-22 35-10-7-22-20-22-35V23z" fill={paper}/><path d="M35 39v-9a9 9 0 0 1 18 0v9" {...line} strokeWidth="4"/><rect x="29" y="38" width="30" height="25" rx="5" {...shade} fill={teal}/><circle cx="44" cy="48" r="3" fill={ink}/><path d="M44 48v7" {...fine}/></>,
  account:<><path d="M18 82V69c0-14 14-24 29-24s29 10 29 24v13z" {...edge}/><path d="M13 77V65c0-14 14-24 29-24s29 10 29 24v12z" {...shade}/><path d="M20 64v13h44V64" fill={teal}/><circle cx="45" cy="25" r="17" {...edge}/><circle cx="41" cy="22" r="17" {...face}/><circle cx="72" cy="67" r="17" {...shade} fill={sage}/><path d="m64 67 6 6 10-12" {...line}/></>,
  check:<><circle cx="51" cy="49" r="33" {...edge}/><circle cx="46" cy="44" r="33" {...shade} fill={sage}/><circle cx="46" cy="44" r="26" fill={paper}/><path d="m31 44 10 11 22-25" {...line} strokeWidth="5"/></>,
  stop:<><path d="M33 15h28l20 20v28L61 83H33L13 63V35z" {...edge}/><path d="M28 10h28l20 20v28L56 78H28L8 58V30z" {...shade} fill="#e6bbb0"/><path d="m29 31 25 25m0-25L29 56" {...line} strokeWidth="5"/></>,
  cloud:<><path d="M24 78C4 78 1 49 19 43c0-24 29-33 42-16 21-4 35 19 22 34 8 8 2 17-11 17z" {...edge}/><path d="M20 71C0 71-3 42 15 36c0-24 29-33 42-16 21-4 35 19 22 34 8 8 2 17-11 17z" {...face}/><path d="M22 50h34l-7-7m7 7-7 7M65 60H35l7 7m-7-7 7-7" {...fine} stroke={teal}/></>,
  network:<><path d="M48 38v14H17v12m31-12h31v12" {...line}/><rect x="27" y="12" width="46" height="26" rx="5" {...edge}/><rect x="23" y="8" width="46" height="26" rx="5" {...shade}/><path d="M32 17h27M32 25h15" {...fine}/><circle cx="59" cy="25" r="2" fill={teal}/><rect x="5" y="65" width="30" height="23" rx="4" {...edge}/><rect x="1" y="61" width="30" height="23" rx="4" {...face}/><rect x="65" y="65" width="30" height="23" rx="4" {...edge}/><rect x="61" y="61" width="30" height="23" rx="4" {...face}/><path d="M8 70h16M8 77h9M68 70h16M68 77h9" {...fine}/></>,
  solar:<><path d="M34 59v24M66 59v24M23 85h54" {...line} strokeWidth="4"/><path d="m21 19 58 0 12 47H9z" {...edge}/><path d="m17 14 58 0 12 47H5z" {...shade} fill={teal}/><path d="M21 19h49l9 36H13z" fill={ink}/><path d="m36 19-4 36M53 19l4 36M17 31h57M15 43h62" stroke={pale} strokeWidth="1.7"/></>,
  grid:<><path d="M43 10h10l23 76H20z" {...shade}/><path d="M43 12 70 82H26l27-70M37 33l26 29H29l30-29M29 63l40 20M67 63 26 83" {...fine}/><path d="M24 31h48M13 52h70" {...line} strokeWidth="5"/><path d="M24 32v9m48-9v9M14 53v9m68-9v9" stroke={teal} strokeWidth="5"/><path d="M13 87h70" {...line}/></>,
  building:<><path d="M69 18 85 28v57H69z" {...edge}/><rect x="13" y="18" width="56" height="67" rx="2" {...face}/><path d="M13 18 29 8h56v20L69 18z" {...shade}/><path d="M14 18h55" {...line}/>{[29,46].map(y=><g key={y}>{[23,47].map(x=><rect key={x} x={x} y={y} width="13" height="10" rx="1" {...shade} fill={teal}/>)}</g>)}<rect x="33" y="65" width="17" height="20" {...shade}/><path d="M9 85h80" {...line}/></>,
  crate:<><path d="m12 30 53-10 21 12v45L33 88 12 76z" {...edge}/><path d="m9 23 53-10 22 12-53 11z" {...shade}/><path d="m9 23 22 13v47L9 70z" {...edge}/><path d="m31 36 53-11v45L31 83z" {...face}/><path d="m46 33 0 46m23-51v46M18 29v47" {...fine}/><path d="m12 42 16 9m-16 9 16 9m6-20 47-9m-47 25 47-9" {...fine}/></>,
  car:<><circle cx="27" cy="71" r="11" {...edge}/><path d="M10 53 24 31q3-5 10-5h26q5 0 8 4l12 15 7 7v17q0 5-5 5H15q-6 0-6-6z" {...shade}/><path d="M24 46 32 32h25l11 14z" {...shade} fill={teal}/><path d="M48 32v14M11 53h64q8 0 12 5M18 61h14M74 61h9" {...fine}/><path d="M38 52v19M55 56h6" {...fine}/><circle cx="27" cy="72" r="10" {...face}/><circle cx="27" cy="72" r="4" fill={side}/><circle cx="72" cy="72" r="10" {...face}/><circle cx="72" cy="72" r="4" fill={side}/><path d="M40 68h16" {...fine}/></>,
  van:<><path d="M13 24q0-6 6-6h42q7 0 11 7l13 22 6 6v20H13z" {...edge}/><path d="M7 28q0-7 7-7h43q7 0 11 7l12 22 8 6v18H7z" {...face}/><path d="M8 64h79v10H8z" fill={pale}/><path d="M56 31h8l11 19H56z" {...shade} fill={teal}/><path d="M49 25v45M13 28h29v30H13zM57 58h7M81 58h6M10 73h77" {...fine}/><path d="M20 42v6M35 42v6" {...fine}/><circle cx="23" cy="74" r="10" {...face}/><circle cx="23" cy="74" r="4" fill={side}/><circle cx="73" cy="74" r="10" {...face}/><circle cx="73" cy="74" r="4" fill={side}/></>,
  truck:<><path d="M10 22 17 16h44v49H10z" {...edge}/><rect x="5" y="22" width="50" height="43" rx="2" {...face}/><path d="M10 28h39M10 57h39M55 65h36v9H8v-9z" {...shade}/><path d="M58 34h17q5 0 7 5l9 18v12H58z" {...edge}/><path d="M55 38h17q4 0 6 4l10 18v13H55z" {...face}/><path d="M62 43h10l8 14H62z" {...shade} fill={teal}/><path d="M63 63h7M84 64h4M55 69h33" {...fine}/><circle cx="18" cy="75" r="8" {...face}/><circle cx="18" cy="75" r="3" fill={side}/><circle cx="36" cy="75" r="8" {...face}/><circle cx="36" cy="75" r="3" fill={side}/><circle cx="76" cy="75" r="9" {...face}/><circle cx="76" cy="75" r="3.5" fill={side}/></>,
  charger:<><path d="M65 12 75 20v65H65z" {...edge}/><rect x="20" y="12" width="45" height="73" rx="5" {...face}/><rect x="28" y="22" width="29" height="22" rx="3" {...shade} fill={teal}/><path d="m44 25-8 10h8l-4 7" {...fine}/><path d="M75 41c16 0 16 40 4 40-12 0-11-18-8-23" {...line} strokeWidth="4"/><path d="m68 48 7 3-3 10-7-3z" {...shade}/><path d="M33 57h18M33 65h18M16 86h64" {...line}/></>,
  tools:<><path d="M62 15c-20-8-34 9-27 24L12 62c-13 13 3 29 16 16l23-23c17 6 31-8 25-26L63 41 52 30z" {...edge}/><path d="M57 9c-20-8-34 9-27 24L7 56c-13 13 3 29 16 16l23-23c17 6 31-8 25-26L58 35 47 24z" {...shade}/><circle cx="17" cy="63" r="5" {...face}/></>,
 };
 return <svg className="doc-dimensional-icon" data-illustration={name} viewBox="0 0 96 100" fill="none" aria-hidden="true" focusable="false">
  {equipment[name] ? <image href={`${base}${equipment[name]}.webp`} x="0" y="0" width="96" height="100" preserveAspectRatio="xMidYMid meet"/> : <>
   <defs><filter id={`${id}-shadow`} x="-40%" y="-100%" width="180%" height="300%"><feGaussianBlur stdDeviation="2"/></filter></defs>
   <ellipse cx="48" cy="91" rx="30" ry="3" fill={ink} opacity=".14" filter={`url(#${id}-shadow)`}/>
   <g strokeLinejoin="round">{drawings[name] || drawings.network}</g>
  </>}
 </svg>;
}
