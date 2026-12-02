# Article visuals

`ArticleVisual` provides localized process guides, selectable communication routes and an illustrative charging curve. `content.json` holds Dutch and English labels, descriptions and optional guide links. Keep factual boundaries consistent with the surrounding article.

Each visual runs one finite discovery sequence when visible. Pointer, keyboard, focus and form interactions stop the sequence permanently for that mounted instance. Reduced-motion preferences prevent automatic progression. Controls remain usable without animation. Automatic previews suppress live-region announcements; manual selection restores them. Print output includes all step explanations.

Security routes distinguish the custom DC direct API, local OEM AC OCPP termination and blocked direct Internet forwarding. Legacy OCPP 1.6J applies only to existing customer-owned AC equipment. The detailed light/dark SVG references remain available from the security article.

`EnergyVisuals` supplies the capacity, day/storage and EMS-layer explorers; `EssDiagram` retains the approved exploded product image and enlargement controls. Each of the 39 article pairs has an explicit visual aid. The release verifier checks rendered coverage in both languages; `tests/visual-coverage.test.mjs` checks content completeness and matching locales.

Run the relevant checks from the repository root:

```sh
node --test apps/shared/tests/discovery.test.mjs apps/docs/tests/visual-coverage.test.mjs apps/docs/tests/energy-visuals.test.mjs
npm run build
npm run verify
```
