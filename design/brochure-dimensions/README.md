# Brochure measurement illustrations — 2 December 2026

## Approved brochure set

Both Dutch and English editions were reviewed together on 2 December. Keep the approved ESS page 02 flow diagram with flat grid/battery/building symbols, page 04 complete cabinet with emergency-stop inset, page 05 transport evidence and IP55 enclosure rating, and page 06 dimensioned original product view. The EMS retains the branded controller with our own charger and battery and the corrected grass-side AC charger placement on page 07. The DC brochure uses the manual-based 3D technical drawing described below.

The release build versions every PDF link from the PDF's content hash. Documentation links are versioned before MDX compilation, covering client navigation as well as static HTML. The release verifier checks both and requires all six published PDF files to match their current source files. PDF responses request revalidation at the Pages origin. The public custom domain was observed overriding this with a four-hour browser TTL; the content-versioned links are therefore the protection against stale downloads. Both language versions were downloaded from their new URLs and matched the reviewed source files byte for byte.

- `ess-261-original.jpeg` is the exact full-resolution product image extracted from the approved battery brochure. It is placed without retouching or changing its proportions. Dimension lines and labels are separate vector content in the PDF.
- `dc-120-master.png` is the earlier generated product view, retained as an archived asset. The current DC brochure page 05 instead uses the vector axonometric drawing in `scripts/redesign-dc-chassis-dimensions.py`. Cabinet, canopy and plinth are drawn proportionally from the manufacturer’s dimensioned chassis drawing; all labels remain crisp vector text.
- The EMS page 7 figure uses `../scene-masters/stage.png` directly, preserving the approved corrected AC charger positions and avoiding another image generation or lossy export.

## Dimension sources

The new GCC261K-125 UN 38.3 report TSZ26GE053A01-01 (page 3) and DGM sea-transport dossier SEKSZ202608213985PXY560001 list 2140 × 1800 × 1195 mm and 2.7 t. These replace the old brochure's 1450 × 2150 × 1330 mm / 2650 ± 50 kg at the user's request. The reports do not label axes. The illustration uses 2140 mm height, 1195 mm front width, 1800 mm depth following the user's clarification that the cabinet is deeper than wide and the close correspondence with the old 2150 mm height. A manufacturer-labelled installation drawing remains the authority for site planning; the image is not a scale engineering drawing.

The user confirms the 120 kW charger uses the 160 kW maximum-power chassis. The supplied **Attachment 3: 40–480 kW DC charger user manual**, figure 2.1.2 (100–180 kW cabinet, printed page 16 / PDF page 17), specifies overall width × depth × height **910 × 700 × 2000 mm**, cabinet width × depth **750 × 600 mm** with its top at **1800 mm**, and plinth width × depth **628 × 564 mm**. Figure 2.4.1 (printed page 26 / PDF page 27) specifies **900 mm front, 300 mm rear and 850 mm each side**. These supersede the earlier brochure dimensions and clearances. Page 04's overall-dimensions row agrees with the new page 05 drawing. The advertised charging output remains **120 kW**; 160 kW identifies the chassis, not an output upgrade. The original manufacturer manual remains authoritative for installation.

## ESS documentation cited

- TSZ26GE053A01-01: UN 38.3 report, Shenzhen Tiansu, 21 August 2026. Refers to internal battery-pack evidence TSZ26GE053A02-01; T.1–T.8 results apply at their stated pack/cell levels.
- TSZ26GE053A01-03: UN 38.3 test summary, Shenzhen Tiansu, 21 August 2026.
- SEKSZ202608213985PXY560001: Beijing DGM sea-transport classification, 24 August 2026; UN 3480 lithium-ion batteries, Class 9; IMDG Amendment 42-24; stated validity through 31 December 2026.
- TSZ26GE053A01-02: MSDS, Shenzhen Tiansu, 21 August 2026; stated validity through 31 December 2026.

These are cited as transport/testing/safety-information evidence, not interchangeable product certifications. Existing IEC/UL evidence retains its original scope. Full supplied reports are not republished.
