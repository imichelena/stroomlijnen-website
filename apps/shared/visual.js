// Anchor targets stay below the actual header, including wrapped mobile navigation.
if (typeof window !== 'undefined') {
  const measureHeader = () => {
    const header = document.querySelector('header.site-header, header.mast, header.masthead, header.header, nav.navbar');
    if (!header) return;
    const measure = () => document.documentElement.style.setProperty('--sl-header-clearance', `${Math.ceil(header.getBoundingClientRect().height) + 24}px`);
    measure();
    new ResizeObserver(measure).observe(header);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', measureHeader, {once: true});
  else measureHeader();
}
