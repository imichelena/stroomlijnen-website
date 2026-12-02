import {createDiscovery} from '../../../shared/discovery.mjs';

// A finite, visibility-aware tour. Reader interaction takes over permanently.
export function initSecureNetwork(root) {
  if (root.dataset.networkReady) return;
  root.dataset.networkReady = 'true';
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  const buttons = [...root.querySelectorAll('[data-overlay-step]')];
  const panels = [...root.querySelectorAll('[data-overlay-panel]')];
  const cue = root.querySelector('[data-overlay-cue]');
  const pause = root.querySelector('[data-overlay-pause]');
  root.querySelectorAll('[data-overlay-controls]').forEach(el => {el.hidden = false;});
  const select = stage => {
    root.dataset.stage = stage;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.overlayStep === stage)));
    panels.forEach(panel => {panel.hidden = panel.dataset.overlayPanel !== stage;});
  };
  const controller = createDiscovery(root, {
    steps: ['site', 'tunnel', 'blocked'], delay: 3800, select,
    onState(state) {
      cue.textContent = root.dataset[state === 'running' ? 'preview' : state === 'manual' ? 'stopped' : state === 'done' ? 'done' : 'hint'];
      pause.hidden = ['manual','done','reduced'].includes(state);
    }
  });
  const handlers = buttons.map(button => {
    const listener = () => {controller.stop(); select(button.dataset.overlayStep);};
    button.addEventListener('click', listener);
    return [button,listener];
  });
  pause.addEventListener('click', controller.stop);
  const observer = 'IntersectionObserver' in win ? new win.IntersectionObserver(entries => {
    root.dataset.visible = String(entries[0].isIntersecting && entries[0].intersectionRatio >= .15);
  }, {threshold:.15}) : null;
  if (observer) observer.observe(root); else root.dataset.visible = 'true';
  const visibility = () => {root.dataset.pageVisible = String(!doc.hidden);};
  visibility(); doc.addEventListener('visibilitychange',visibility);
  const destroy = () => {
    controller.destroy(); observer?.disconnect();
    doc.removeEventListener('visibilitychange',visibility);
    pause.removeEventListener('click',controller.stop);
    handlers.forEach(([button,listener]) => button.removeEventListener('click',listener));
    win.removeEventListener('pagehide',pagehide);
    delete root.dataset.networkReady;
  };
  const pagehide = event => {if (!event.persisted) destroy();};
  win.addEventListener('pagehide',pagehide);
  return {select,controller,destroy};
}
