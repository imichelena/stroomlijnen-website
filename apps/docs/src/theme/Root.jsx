import React, { useEffect } from 'react';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Umami analytics — anonymous, self-hosted (wiki #781).
// Docusaurus generates the HTML shell, so the beacons are injected via the
// theme Root wrapper instead of static <script> tags.
// script.js = pageview tracker; recorder.js = session replay + heatmaps
// (recorder fetches its config from the collector; toggled per-website in
// Umami settings → Replay).
const UMAMI_WEBSITE_ID = 'b049fbbe-5649-4332-84dd-1a25298987c3';
const UMAMI_SCRIPTS = [
  { id: 'stm-umami', src: 'https://collect.stroomlijnen.nl/script.js' },
  { id: 'stm-umami-recorder', src: 'https://collect.stroomlijnen.nl/recorder.js' },
];

export default function Root({ children }) {
  useEffect(() => {
    if (!ExecutionEnvironment.canUseDOM) return;
    UMAMI_SCRIPTS.forEach(({ id, src }) => {
      if (document.getElementById(id)) return;
      const script = document.createElement('script');
      script.id = id;
      script.defer = true;
      script.src = src;
      script.setAttribute('data-website-id', UMAMI_WEBSITE_ID);
      document.head.appendChild(script);
    });
  }, []);
  return <>{children}</>;
}
