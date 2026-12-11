import React, { useEffect } from 'react';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Umami analytics — anonymous, self-hosted (wiki #781).
// Docusaurus generates the HTML shell, so the beacon is injected via the
// theme Root wrapper instead of a static <script> tag.
const UMAMI_SRC = 'https://collect.stroomlijnen.nl/script.js';
const UMAMI_WEBSITE_ID = 'b049fbbe-5649-4332-84dd-1a25298987c3';

export default function Root({ children }) {
  useEffect(() => {
    if (!ExecutionEnvironment.canUseDOM) return;
    if (document.getElementById('stm-umami')) return;
    const script = document.createElement('script');
    script.id = 'stm-umami';
    script.defer = true;
    script.src = UMAMI_SRC;
    script.setAttribute('data-website-id', UMAMI_WEBSITE_ID);
    document.head.appendChild(script);
  }, []);
  return <>{children}</>;
}
