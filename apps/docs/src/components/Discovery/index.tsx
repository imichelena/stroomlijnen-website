import React, {useEffect, useRef, useState} from 'react';
import {createDiscovery, discoveryCopy} from '../../../../shared/discovery.mjs';

// Keep React renders separate from the preview lifecycle: changing a value must
// never start another preview after the visitor has taken control.
export function useDiscovery<T>(steps: T[], select: (step:T) => void) {
  const root = useRef<HTMLElement>(null);
  const controller = useRef<ReturnType<typeof createDiscovery> | undefined>(undefined);
  const latest = useRef(select);
  latest.current = select;
  const [state, setState] = useState('waiting');
  useEffect(() => {
    if (!root.current) return;
    const preview = createDiscovery(root.current, {
      steps, select: step => latest.current(step), onState: setState
    });
    controller.current = preview;
    return () => { preview.destroy(); controller.current = undefined; };
  }, [steps]);
  return {root, state, stop: () => controller.current?.stop()};
}

export function DiscoveryCue({state, stop, en}: {state:string; stop:()=>void; en:boolean}) {
  const copy = en ? discoveryCopy(true) : {hint: 'Kies een optie om de uitleg te bekijken', preview: 'De opties worden kort getoond', stop: 'Voorbeeld stoppen', stopped: 'Voorbeeld gestopt'};
  return <div className="sl-discovery-cue">
    <span>{state === 'running' ? copy.preview : copy.hint}</span>
    <button type="button" onClick={stop} hidden={state === 'done' || state === 'reduced'} disabled={state === 'manual'}>
      {state === 'manual' ? copy.stopped : copy.stop}
    </button>
  </div>;
}
