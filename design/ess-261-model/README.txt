STROOMLIJNEN ESS 261 - EDITABLE MASTER

Approved exploded illustration and graphite-frame model, 2 December 2026.
Open Stroomlijnen-ESS-261-Master.blend in Blender 4.5 LTS or newer.
Frame 1 is assembled; frame 90 is exploded. The five battery modules, MPPT,
PCS, cooling, optional integrated charger, enclosure and DC overlay are separate
named components. Official logo texture is packed into the Blender file.

Rebuild: Blender --background --python source/build_ess.py
Assembled render: append -- --assembled
Static GLB exports: Blender --background --python source/export_models.py

This is an editorial product model reconstructed from product references,
not OEM CAD. Highlighted DC links show functional topology, not cable routing.
The working envelope is 2140 high x 1195 front width x 1800 deep (mm).
The certificates give 2140 x 1800 x 1195 without axis names; width/depth follow
the approved deeper-than-wide image and remain a working interpretation.

Published bilingual diagrams: apps/docs/static/img/ess/.
Published bilingual brochures: apps/docs/static/brochures/.
The original charger image is reused unchanged from
 design/brochure-dimensions/dc-120-master.png.
The solar/building companion cutouts were generated with the built-in image_gen
using the recorded prompts; the battery itself is Blender geometry.
The complete local asset pack also retains the companion cutouts and compositor.

DOWNLOAD PDF SIZE
After composing brochure page 03, run:
 python source/optimize_brochure.py full-resolution.pdf download.pdf
This sizes only page-03 raster artwork to 300 dpi at its printed dimensions,
using JPEG quality 95 and retaining transparency masks. Labels, arrows, text
and other pages stay unchanged. Already-sized images are skipped to avoid
repeated recompression. Keep the original renders and editable master.
