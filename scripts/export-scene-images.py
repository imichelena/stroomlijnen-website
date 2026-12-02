"""One resize/encode from lossless masters; never re-encode web derivatives."""
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
for source in (ROOT / 'design/scene-masters').glob('*.png'):
    image = Image.open(source).convert('RGB')
    targets = [ROOT / 'apps/web/public/images/scenes']
    if source.stem.startswith('campus-'):
        targets.append(ROOT / 'apps/docs/static/images/scenes')
    if source.stem == 'hotel':
        targets.append(ROOT / 'apps/hospitality/assets')
    for width in (640, 960, 1536):
        resized = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
        for target in targets:
            resized.save(target / f'{source.stem}-{width}.webp', quality=94, method=6)
