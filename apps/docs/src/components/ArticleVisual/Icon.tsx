import React from 'react';

// Small, consistent technical illustrations; no external icon or image requests.
export default function Icon({name}: {name:string}) {
 const drawings: Record<string, React.ReactNode> = {
  charger:<><rect x="19" y="7" width="26" height="50" rx="4"/><path d="M25 14h14v12H25zM26 50h12M45 25h5q6 0 6 7v12q0 7-6 7t-5-7V33M49 18l6 5v9h-5V23"/><path d="m33 31-5 8h7l-4 8"/></>,
  car:<><path d="m10 33 7-14h28l9 14v18H10zM15 33h34M21 19l-4 14M42 19l6 14M16 40h8M40 40h8M17 51v5M47 51v5"/><path d="m32 35-5 7h8l-4 7"/></>,
  battery:<><rect x="13" y="6" width="38" height="52" rx="4"/><path d="M19 16h26M19 24h26M19 44h26M19 51h26"/><path d="m34 27-9 10h10l-4 8"/></>,
  grid:<><path d="m24 7-9 50M40 7l9 50M24 7h16M12 20h40M8 32h48M21 20l22 12-25 12h28L24 57M43 20 21 32l25 12M12 20v8M52 20v8M8 32v8M56 32v8"/></>,
  solar:<><path d="m13 24-7 25h50l-7-25zM10 36h43M25 24l-3 25M39 24l3 25M26 49l-3 8M38 49l3 8M18 57h28"/><circle cx="43" cy="10" r="5"/><path d="M43 1v2M52 10h3M35 10h-3M49 4l2-2"/></>,
  building:<><path d="M12 57V13l25-6v50M37 24h15v33M7 57h50M20 20h9M20 29h9M20 38h9M20 47h9M43 32h4M43 41h4M43 50h4"/></>,
  shield:<><path d="m32 6 22 9v17c0 12-12 21-22 26C22 53 10 44 10 32V15z"/><rect x="23" y="28" width="18" height="15" rx="3"/><path d="M27 28v-5a5 5 0 0 1 10 0v5M32 34v4"/></>,
  cloud:<><path d="M17 48a12 12 0 1 1 1-24 16 16 0 0 1 31-1 13 13 0 1 1 1 25zM24 34h16M28 29l-5 5 5 5M36 40l5-6-5-5"/></>,
  card:<><rect x="7" y="17" width="43" height="30" rx="5"/><path d="M14 37h15M14 42h9M36 26q6 6 0 12M40 23q9 9 0 18M47 11q12 12 12 23"/><rect x="14" y="24" width="10" height="8" rx="2"/></>,
  account:<><circle cx="25" cy="19" r="10"/><path d="M6 52v-7c0-15 33-15 33 0v7z"/><path d="m43 23 14 6v11q0 12-14 18-5-2-8-5M43 38l4 4 8-9"/></>,
  invoice:<><path d="M14 6h25l11 11v41H14zM39 6v12h11M21 27h22M21 35h22M21 43h13M21 51h22"/></>,
  clock:<><circle cx="32" cy="32" r="24"/><path d="M32 16v17l12 7M32 8v4M56 32h-4M32 56v-4M8 32h4"/></>,
  meter:<><rect x="12" y="7" width="40" height="50" rx="5"/><path d="M19 17h26v15H19zM21 47v-6M29 47V37M37 47v-9M45 47V35"/></>,
  network:<><rect x="23" y="7" width="18" height="15" rx="2"/><rect x="5" y="41" width="18" height="15" rx="2"/><rect x="41" y="41" width="18" height="15" rx="2"/><path d="M32 22v10H14v9M32 32h18v9"/></>,
  plug:<><path d="m24 7 9 9M14 17l9 9M22 18l15-4 14 14-4 15-9 9-19-19zM39 51l-9 9M17 36 7 46M30 23l10 10"/></>,
  check:<><circle cx="32" cy="32" r="24"/><path d="m19 32 9 10 18-21"/></>,
  stop:<><path d="m21 7 22 0 14 14v22L43 57H21L7 43V21zM23 23l18 18M41 23 23 41"/></>,
  tools:<><path d="M42 7a14 14 0 0 0-17 17L9 40a8 8 0 0 0 12 12l16-16A14 14 0 0 0 55 18L43 30l-9-9z"/><circle cx="16" cy="46" r="2"/></>,
 };
 return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name] || drawings.network}</svg>;
}
