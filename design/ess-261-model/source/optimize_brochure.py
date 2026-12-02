"""Optimize the ESS page-03 render images for download without changing vectors.
Usage: python optimize_brochure.py source.pdf output.pdf
Requires PyMuPDF and Pillow. Full-resolution source artwork stays untouched.
Already appropriately sized images are skipped to avoid repeated recompression.
"""
from pathlib import Path
from io import BytesIO
import argparse
import json
import math
from PIL import Image
import pymupdf as fitz


def optimize(source, output, dpi=300, quality=95):
    source, output = Path(source), Path(output)
    if source.resolve() == output.resolve():
        raise ValueError('Use a separate output path; retain the input master.')
    doc = fitz.open(source)
    text_before = [page.get_text() for page in doc]
    page = doc[2]
    shared = {image[0] for p in doc if p.number != 2 for image in p.get_images(full=True)}
    changes = []
    for item in list(page.get_images(full=True)):
        xref, smask, width, height, *_ = item
        if xref in shared:
            continue
        rects = page.get_image_rects(xref)
        if not rects:
            continue
        max_width = max(rect.width for rect in rects)
        max_height = max(rect.height for rect in rects)
        ratio = min(1, max(max_width * dpi / 72 / width,
                           max_height * dpi / 72 / height))
        if ratio >= 1 / 1.05:
            continue
        target = (math.ceil(width * ratio), math.ceil(height * ratio))
        pixels = fitz.Pixmap(doc, xref)
        if smask:
            pixels = fitz.Pixmap(pixels, fitz.Pixmap(doc, smask))
        image = Image.open(BytesIO(pixels.tobytes('png'))).convert('RGBA')
        image = image.resize(target, Image.Resampling.LANCZOS)
        jpeg, mask = BytesIO(), BytesIO()
        image.convert('RGB').save(jpeg, format='JPEG', quality=quality,
                                  subsampling=0, optimize=True)
        image.getchannel('A').save(mask, format='PNG', optimize=True)
        # Same replacement pattern as PyMuPDF's Page.replace_image, with a mask.
        new_xref = page.insert_image(page.rect, stream=jpeg.getvalue(), mask=mask.getvalue())
        # A PDF soft mask must use DeviceGray; an ICCBased gray mask is rejected
        # by Poppler even though MuPDF renders it. RGB JPEG data is standard sRGB.
        doc.xref_set_key(new_xref, 'ColorSpace', '/DeviceRGB')
        mask_type, mask_ref = doc.xref_get_key(new_xref, 'SMask')
        if mask_type == 'xref':
            doc.xref_set_key(int(mask_ref.split()[0]), 'ColorSpace', '/DeviceGray')
        doc.xref_copy(new_xref, xref)
        doc.update_stream(page.get_contents()[-1], b' ')
        page._image_info = None
        changes.append({'original_pixels': [width, height], 'embedded_pixels': target})
    output.parent.mkdir(parents=True, exist_ok=True)
    doc.save(output, garbage=4, deflate=True, deflate_images=True,
             deflate_fonts=True, use_objstms=1)
    result = fitz.open(output)
    assert len(result) == len(doc)
    assert [page.get_text() for page in result] == text_before
    return {'input_bytes': source.stat().st_size, 'output_bytes': output.stat().st_size,
            'dpi': dpi, 'jpeg_quality': quality, 'changed_images': changes}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source')
    parser.add_argument('output')
    args = parser.parse_args()
    print(json.dumps(optimize(args.source, args.output), indent=2))
