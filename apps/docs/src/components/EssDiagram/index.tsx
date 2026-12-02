import React, {useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useDiscovery, DiscoveryCue} from '../Discovery';
import '../ArchitectureDiagram/styles.css';
import './styles.css';

const enlargePreview = [true, false];

export default function EssDiagram({locale='nl'}: {locale?: 'nl' | 'en'}) {
  const nl = locale === 'nl';
  const src = useBaseUrl(`/img/ess/ess-261-dc-bus-${locale}.png`);
  const title = nl ? 'Binnenin de ESS 261' : 'Inside the ESS 261';
  const description = nl
    ? 'Explosietekening van de ESS 261 met vijf batterijmodules, MPPT linksboven, PCS en koeling onderaan en een gedeelde DC-bus. Zonnestroom komt binnen via de MPPT; de PCS voedt het gebouw en de Stroomlijnen-lader via AC. Geïntegreerd DC-laden is optioneel.'
    : 'Exploded ESS 261 showing five battery modules, upper-left MPPT, lower PCS and cooling, and a shared DC bus. Solar enters through the MPPT; the PCS supplies the building and Stroomlijnen charger through AC. Integrated DC charging is optional.';
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const discovery = useDiscovery(enlargePreview, setHighlight);
  const enlarge = () => { discovery.stop(); setZoom(false); dialog.current?.showModal(); };
  const picture = <img src={src} width="1800" height="1150" alt={description} loading="lazy" decoding="async" />;

  return <figure ref={discovery.root} className="architecture-figure ess-energy-figure">
    <DiscoveryCue state={discovery.state} stop={discovery.stop} en={!nl} />
    <button className="ess-energy-image" type="button" onClick={enlarge} aria-label={nl ? 'ESS-diagram vergroten' : 'Enlarge ESS diagram'}>{picture}</button>
    <figcaption>
      <strong>{title}: {nl ? 'directe zonnestroom, een gedeelde DC-bus en AC-voeding voor de locatie.' : 'direct solar input, a shared DC bus and AC power for the site.'}</strong>
      <p><button type="button" className="button button--secondary" data-discovery-highlight={highlight ? true : undefined} onClick={enlarge}>{nl ? 'Diagram vergroten' : 'Enlarge diagram'}</button>{' '}
      <a href={src} target="_blank" rel="noopener noreferrer">{nl ? 'Open afbeelding op volledig formaat' : 'Open full-size image'}</a></p>
    </figcaption>
    <dialog ref={dialog} className="architecture-dialog" aria-label={title}>
      <div className="architecture-dialog-toolbar"><strong>{title}</strong>
        <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? (nl ? 'Passend maken' : 'Fit diagram') : (nl ? 'Inzoomen' : 'Zoom in')}</button>
        <button type="button" onClick={() => dialog.current?.close()}>{nl ? 'Sluiten' : 'Close'}</button>
      </div>
      <div className={'architecture-dialog-canvas' + (zoom ? ' is-zoomed' : '')} tabIndex={0} role="region" aria-label={nl ? 'Diagramdetails; gebruik de pijltjestoetsen om te scrollen' : 'Diagram details; use arrow keys to scroll'}>{picture}</div>
    </dialog>
  </figure>;
}
