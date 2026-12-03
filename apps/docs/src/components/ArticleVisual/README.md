# Article visuals

`ArticleVisual` provides localized process guides, selectable communication routes and an illustrative charging curve. `content.json` holds Dutch and English labels, descriptions and optional guide links. Keep factual boundaries consistent with the surrounding article.

Visual refresh, 3 December 2026: diagrams share a cartoon illustration family with navy outlines, pale faces, shallow cel shading and small contact shadows. `Icon.tsx` provides editable SVG concepts and seven optimized transparent equipment illustrations under `static/img/icons/`: CCS2 connector, meter, distribution board, DC charger, AC charger, ESS cabinet and EMS controller. The product icons follow our own hardware silhouettes. `dc`, `ac`, `ess` and `ems` identify those products; `charger` and `battery` remain generic for customer-owned equipment and vehicle batteries. The matching vehicles use Model 3 sedan, Sprinter high-roof van and Volvo FH cab-over silhouettes for passenger, fleet and logistics examples. They remain simplified cartoon illustrations. Do not mix product photographs into illustrated flow nodes. The four downloadable light/dark architecture SVGs also embed this approved icon family; equipment images are embedded as data URIs so downloads work independently of the website.

The first-session guide pairs the DC charger icon with the active step illustration. A separately expandable, labelled capture of the real welcome screen remains a photographic reference; its interface has not been redesigned or translated into a fictional screenshot. The app redesign belongs to a separate task.

Dimensional step transitions, moving route markers and energy-allocation transitions explain the active selection. Automatic movement is limited to the discovery sequence and respects reduced-motion and manual takeover. Static technical references retain their full labels, downloadable SVGs and enlargement controls.

`ConceptDiagram` replaces remaining ASCII presentation diagrams with responsive journey, installation, roaming, protocol-stack, certificate-tree and headroom views. Literal formulas, response data and pseudocode stay as code. The existing sequence diagrams retain their factual messages inside a scoped, scrollable visual frame.

Each visual runs one finite discovery sequence when visible. Pointer, keyboard, focus and form interactions stop the sequence permanently for that mounted instance. Reduced-motion preferences prevent automatic progression. Controls remain usable without animation. Automatic previews suppress live-region announcements; manual selection restores them. Print output includes all step explanations.

Security routes distinguish the custom DC direct API, local OEM AC OCPP termination and blocked direct Internet forwarding. Legacy OCPP 1.6J applies only to existing customer-owned AC equipment. The detailed light/dark SVG references remain available from the security article.

`EnergyVisuals` supplies the capacity, day/storage and EMS-layer explorers; `EssDiagram` retains the approved exploded product image and enlargement controls. Each of the 39 article pairs has an explicit visual aid. The release verifier checks rendered coverage in both languages; `tests/visual-coverage.test.mjs` checks content completeness and matching locales.

Run the relevant checks from the repository root:

```sh
node --test apps/shared/tests/discovery.test.mjs apps/docs/tests/visual-coverage.test.mjs apps/docs/tests/energy-visuals.test.mjs
npm run build
npm run verify
```
