// A single, finite preview per mounted explorer. Never clicks controls or moves focus.
export function createDiscovery(root, {steps, select, onState = () => {}, delay = 2400}) {
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
  let state = 'waiting', index = 0, visible = false, destroyed = false, timer;
  const live = [...root.querySelectorAll('[aria-live], [role="status"]')].map(node => [node, node.getAttribute('aria-live')]);
  const clear = () => { win.clearTimeout(timer); timer = undefined; };
  const announce = value => {
    state = value;
    root.dataset.discovery = value;
    for (const [node, original] of live) {
      if (value === 'running') node.setAttribute('aria-live', 'off');
      else if (original === null) node.removeAttribute('aria-live');
      else node.setAttribute('aria-live', original);
    }
    onState(value);
  };
  const stop = () => {
    if (destroyed || ['manual', 'done', 'reduced'].includes(state)) return;
    clear(); announce('manual'); observer?.disconnect();
  };
  const schedule = () => {
    clear();
    if (destroyed || !visible || doc.hidden || motion.matches || ['manual', 'done', 'reduced'].includes(state)) return;
    timer = win.setTimeout(() => {
      if (index >= steps.length) { announce('done'); observer?.disconnect(); return; }
      announce('running');
      select(steps[index++]);
      schedule();
    }, delay);
  };
  const observer = 'IntersectionObserver' in win ? new win.IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.15;
    schedule();
  }, {threshold: 0.15}) : null;
  const events = ['pointerdown', 'click', 'keydown', 'focusin', 'input', 'change'];
  events.forEach(event => root.addEventListener(event, stop, {capture:true}));
  const visibility = () => schedule();
  const preference = () => { if (motion.matches) { clear(); announce('reduced'); observer?.disconnect(); } };
  doc.addEventListener('visibilitychange', visibility);
  motion.addEventListener('change', preference);
  if (motion.matches) announce('reduced');
  else {
    announce('waiting');
    if (observer) observer.observe(root); else { visible = true; schedule(); }
  }
  return {
    stop,
    get state() { return state; },
    destroy() {
      destroyed = true;
      clear(); observer?.disconnect();
      events.forEach(event => root.removeEventListener(event, stop, {capture:true}));
      doc.removeEventListener('visibilitychange', visibility);
      motion.removeEventListener('change', preference);
      for (const [node, original] of live) {
        if (original === null) node.removeAttribute('aria-live'); else node.setAttribute('aria-live', original);
      }
      delete root.dataset.discovery;
    }
  };
}

export const discoveryCopy = en => ({
  hint: en ? 'Try the controls to explore' : 'Probeer de bediening en ontdek',
  preview: en ? 'Previewing the options' : 'Bekijk de mogelijkheden',
  stop: en ? 'Stop preview' : 'Voorbeeld stoppen',
  stopped: en ? 'Preview stopped' : 'Voorbeeld gestopt'
});

export function attachDiscovery(root, options) {
  if (!root || root.dataset.discovery) return;
  const copy = discoveryCopy(root.ownerDocument.documentElement.lang.startsWith('en'));
  const cue = root.ownerDocument.createElement('div');
  cue.className = 'sl-discovery-cue';
  const text = root.ownerDocument.createElement('span');
  const button = root.ownerDocument.createElement('button');
  button.type = 'button'; button.textContent = copy.stop;
  cue.append(text, button); root.prepend(cue);
  const controller = createDiscovery(root, {...options, onState(state) {
    text.textContent = state === 'running' ? copy.preview : copy.hint;
    button.hidden = ['done', 'reduced'].includes(state);
    button.disabled = state === 'manual';
    button.textContent = state === 'manual' ? copy.stopped : copy.stop;
    options.onState?.(state);
  }});
  button.addEventListener('click', controller.stop);
  return controller;
}
