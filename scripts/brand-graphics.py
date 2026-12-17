"""Generate the original raster brand assets with Pillow and DejaVu Sans."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path(__file__).resolve().parents[1] / 'public'
FONT_DIR = Path('/usr/share/fonts/truetype/dejavu')


def font(size, bold=False):
    return ImageFont.truetype(str(FONT_DIR / ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')), size)


def mark(draw, x, y, size):
    def scale(points):
        return [(x + int(px * size / 80), y + int(py * size / 80)) for px, py in points]

    draw.rounded_rectangle((x, y, x + size - 1, y + size - 1), radius=size // 4, fill='#315ee3', outline='#90aaff', width=max(1, size // 40))
    for path in [[(29, 27), (16, 40), (29, 53)], [(51, 27), (64, 40), (51, 53)], [(45, 24), (35, 56)]]:
        draw.line(scale(path), fill='#ffffff', width=max(2, int(size * 0.07)), joint='curve')


icon = Image.new('RGB', (180, 180), '#080c16')
mark(ImageDraw.Draw(icon), 12, 12, 156)
icon.save(PUBLIC / 'apple-touch-icon.png', optimize=True)

social = Image.new('RGB', (1200, 630), '#0b1121')
draw = ImageDraw.Draw(social)
for x in range(694, 1200, 34):
    draw.line((x, 0, x, 630), fill='#1d2d53')
for y in range(0, 630, 34):
    draw.line((694, y, 1200, y), fill='#1d2d53')
mark(draw, 73, 67, 65)
draw.text((155, 80), 'Ezequiel Dev Studio', fill='#f3f6ff', font=font(30, True))
draw.text((73, 235), 'Tu negocio merece', fill='#f3f6ff', font=font(55, True))
draw.text((73, 312), 'tecnología a su medida.', fill='#97b7ff', font=font(55, True))
draw.text((73, 457), 'Desarrollo de software en México', fill='#bdcbe4', font=font(27))
mark(draw, 948, 210, 174)
social.save(PUBLIC / 'og.png', optimize=True)
