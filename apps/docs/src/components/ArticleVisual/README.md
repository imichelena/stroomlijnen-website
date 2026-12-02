# Article visuals

`ArticleVisual` provides localized process guides, selectable communication routes and an illustrative charging curve. `content.json` holds Dutch and English labels, descriptions and optional guide links. Keep factual boundaries consistent with the surrounding article.

Visual refresh, 3 December 2026: the shared icon library contains 20 editable dimensional SVG illustrations with coordinated navy, steel and sage materials, bevels and contact shadows. Each instance has unique gradient/filter IDs. Product nodes use approved AC, DC and EMS renders under `static/img/products`; generic vehicle batteries remain generic, and legacy customer equipment is not depicted as new Stroomlijnen stock. Never regenerate approved hardware just to resize it.

The first-session guide pairs the approved DC charger render with the active step illustration. A separately expandable, labelled capture of the real welcome screen is available as a reference; its interface has not been redesigned or translated into a fictional screenshot. The app redesign belongs to a separate task.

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
