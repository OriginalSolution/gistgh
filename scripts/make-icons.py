"""Draw the Breaking News Ghana app icons."""

import math
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

RED = (206, 17, 38, 255)
GOLD = (252, 209, 22, 255)
GREEN = (0, 107, 63, 255)
BLACK = (0, 0, 0, 255)


def star_points(cx: float, cy: float, outer: float, inner: float) -> list[tuple[float, float]]:
    points = []
    for index in range(10):
        radius = outer if index % 2 == 0 else inner
        angle = -math.pi / 2 + index * math.pi / 5
        points.append((cx + radius * math.cos(angle), cy + radius * math.sin(angle)))
    return points


def draw_flag(size: int, pad: float = 0) -> Image.Image:
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    inner = size - pad * 2
    top = pad
    band = inner / 3
    draw.rectangle((pad, top, pad + inner, top + band), fill=RED)
    draw.rectangle((pad, top + band, pad + inner, top + band * 2), fill=GOLD)
    draw.rectangle((pad, top + band * 2, pad + inner, top + inner), fill=GREEN)
    radius = inner * 0.18
    draw.polygon(star_points(size / 2, size / 2, radius, radius * 0.4), fill=BLACK)
    return image


def save(image: Image.Image, name: str) -> None:
    image.save(OUT / name, "PNG")
    print(OUT / name)


save(draw_flag(192), "icon-192.png")
save(draw_flag(512), "icon-512.png")
save(draw_flag(180), "apple-touch.png")
maskable = draw_flag(512, pad=64)
save(maskable, "icon-maskable.png")

og = Image.new("RGB", (1200, 630), GREEN)
draw = ImageDraw.Draw(og)
draw.rectangle((0, 0, 1200, 28), fill=RED)
draw.rectangle((0, 28, 1200, 56), fill=GOLD)
flag = draw_flag(280)
og.paste(flag, (80, 160), flag)
draw.text((420, 220), "Breaking News", fill="white")
draw.text((420, 320), "Ghana", fill=GOLD)
og_path = ROOT / "public" / "og.png"
og.save(og_path, "PNG")
print(og_path)
