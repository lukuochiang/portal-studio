#!/usr/bin/env python3
"""生成 Bloom 站内统一风格的 SVG 插画（手作纸感版）。
运行：python3 tools/generate_art.py
升级点：陶土/橄榄双色体系 + 纸纹颗粒 + 手绘线条细节。
"""
from pathlib import Path
import math

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / 'assets' / 'images'
IMG.mkdir(parents=True, exist_ok=True)

CLAY, CLAY_D = '#B06A4C', '#8E4A31'
OLIVE, OLIVE_D = '#8C9C79', '#5F704F'
CREAM, INK = '#F4F0E6', '#30352C'
BLUSH, BLUSH_D = CLAY, CLAY_D
APRICOT, APRICOT_D = CLAY, CLAY_D
SAGE, SAGE_D = OLIVE, OLIVE_D
LILAC, LILAC_D = OLIVE, OLIVE_D
SKY, SKY_D = OLIVE, OLIVE_D
TONES = {
    'blush': (BLUSH, BLUSH_D), 'apricot': (APRICOT, APRICOT_D),
    'sage': (SAGE, SAGE_D), 'lilac': (LILAC, LILAC_D), 'sky': (SKY, SKY_D),
}


def head(w=800, h=600, bg=CREAM, tone=None):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img">'
            '<defs>'
            '<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/></filter>'
            '<linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">'
            '<stop offset="0" stop-color="#ffffff" stop-opacity=".38"/>'
            '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'
            '<filter id="soft"><feGaussianBlur stdDeviation="18"/></filter>'
            '</defs>'
            f'<rect width="{w}" height="{h}" fill="{bg}"/>'
            f'<rect width="{w}" height="{h}" filter="url(#grain)" opacity=".045"/>')


def tail():
    return '</svg>'


def glow(cx, cy, r=180, color=None):
    c = color or BLUSH
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r*.72}" fill="{c}" opacity=".14"/>'


def shadow(cx, cy, rx=180, ry=22):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#2F352C" opacity=".08" filter="url(#soft)"/>'


def balloon(x, y, color, dark, s=1.0, string=True, tilt=0):
    r = 40 * s
    out = (f'<g transform="translate({x} {y}) rotate({tilt})">'
           f'<ellipse cx="0" cy="0" rx="{r:.1f}" ry="{r*1.28:.1f}" fill="{color}"/>'
           f'<ellipse cx="0" cy="0" rx="{r:.1f}" ry="{r*1.28:.1f}" fill="url(#shine)"/>'
           f'<path d="M{-r*.62:.1f} {-r*.45:.1f} C{-r*.4:.1f} {-r*1.05:.1f} {r*.4:.1f} {-r*1.05:.1f} {r*.62:.1f} {-r*.45:.1f}" fill="#fff" opacity=".22"/>'
           f'<ellipse cx="{-r*.42:.1f}" cy="{-r*.55:.1f}" rx="{r*.18:.1f}" ry="{r*.3:.1f}" fill="#fff" opacity=".5" transform="rotate(-24 {-r*.42:.1f} {-r*.55:.1f})"/>'
           f'<path d="M0 {r*1.28:.1f} l-6 10 h12 z" fill="{dark}"/>')
    if string:
        out += (f'<path d="M0 {r*1.28+9:.1f} q 14 70 -6 140" stroke="{dark}" stroke-width="1.6" fill="none" opacity=".65"/>'
                f'<path d="M0 {r*1.28+9:.1f} q -14 70 8 140" stroke="{dark}" stroke-width="1.2" fill="none" opacity=".4"/>')
    out += '</g>'
    return out


def flower(x, y, color, dark, s=1.0, petals=6):
    r = 8 * s
    out = f'<g transform="translate({x} {y})">'
    for i in range(petals):
        a = 2 * math.pi * i / petals
        px, py = math.cos(a) * 15 * s, math.sin(a) * 15 * s
        out += (f'<ellipse cx="{px:.1f}" cy="{py:.1f}" rx="{r:.1f}" ry="{r*1.5:.1f}" fill="{color}" '
                f'transform="rotate({math.degrees(a):.0f} {px:.1f} {py:.1f})"/>')
    out += f'<circle r="{10*s:.1f}" fill="{dark}"/><circle r="{4*s:.1f}" fill="{CREAM}" opacity=".8"/>'
    out += '</g>'
    return out


def stem(x1, y1, x2, y2, color=SAGE_D):
    return (f'<path d="M{x1} {y1} Q{(x1+x2)/2-20:.0f} {(y1+y2)/2:.0f} {x2} {y2}" '
            f'stroke="{color}" stroke-width="3.4" fill="none" stroke-linecap="round"/>')


def gift(x, y, color, dark, s=1.0):
    w = 100 * s
    return (f'<g transform="translate({x} {y})">'
            f'<rect x="{-w/2:.0f}" y="{-w/2:.0f}" width="{w:.0f}" height="{w:.0f}" rx="10" fill="{color}"/>'
            f'<rect x="{-w/2:.0f}" y="{-w/2:.0f}" width="{w:.0f}" height="{w*.24:.0f}" rx="8" fill="{dark}" opacity=".5"/>'
            f'<rect x="{-w*.09:.0f}" y="{-w/2:.0f}" width="{w*.18:.0f}" height="{w:.0f}" fill="{dark}" opacity=".4"/>'
            f'<path d="M0 {-w/2:.0f} C{-w*.5:.0f} {-w:.0f} {-w*.45:.0f} {-w*.3:.0f} 0 {-w/2:.0f} '
            f'C{w*.45:.0f} {-w*.3:.0f} {w*.5:.0f} {-w:.0f} 0 {-w/2:.0f}" fill="{dark}" opacity=".75"/>'
            f'<path d="M{-w*.2:.0f} {-w*.38:.0f} q {w*.2:.0f} {w*.12:.0f} {w*.4:.0f} 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".45"/>'
            f'</g>')


def candle(x, y, h, color, dark):
    return (f'<rect x="{x}" y="{y-h}" width="22" height="{h}" rx="7" fill="{color}" stroke="{dark}" stroke-width="1.6"/>'
            f'<path d="M{x+11} {y-h-6} q -15 -20 0 -38 q 15 18 0 38" fill="{dark}" opacity=".85"/>'
            f'<ellipse cx="{x+11}" cy="{y-h-16}" rx="4" ry="8" fill="{CREAM}" opacity=".9"/>')


def scene(tone, kind):
    light, dark = TONES[tone]
    s = head(tone=tone) + glow(400, 250, 260, light) + glow(650, 480, 170, APRICOT) + shadow(400, 520)
    if kind == 'balloons':
        s += balloon(235, 245, light, dark, 1.25, tilt=-8)
        s += balloon(360, 200, SAGE, SAGE_D, 1.0, tilt=4)
        s += balloon(475, 255, dark, dark, 1.1, tilt=-3)
        s += balloon(585, 205, SKY, SKY_D, .95, tilt=9)
        s += balloon(410, 310, APRICOT, APRICOT_D, .8, tilt=2)
        s += '<path d="M160 530 Q400 490 640 530" stroke="' + dark + '" stroke-width="2" fill="none" opacity=".45"/>'
        s += flower(680, 470, dark, dark, .8) + stem(680, 520, 680, 470)
    elif kind == 'flowers':
        s += stem(300, 520, 255, 250) + stem(360, 520, 385, 225) + stem(425, 520, 485, 280) + stem(390, 520, 330, 300)
        s += flower(255, 250, light, dark, 1.5) + flower(385, 225, CREAM, dark, 1.2) + flower(485, 280, dark, dark, 1.0) + flower(330, 300, APRICOT, APRICOT_D, .9)
        s += f'<path d="M245 470 h200 l-18 95 h-164 z" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        s += f'<path d="M250 485 h190" stroke="{dark}" stroke-width="1.5" opacity=".4"/>'
    elif kind == 'gifts':
        s += gift(280, 360, light, dark, 1.1)
        s += gift(480, 400, CREAM, dark, .85)
        s += gift(390, 250, dark, dark, .7)
        s += gift(560, 270, APRICOT, APRICOT_D, .55)
        s += f'<path d="M180 500 q220 -40 440 0" stroke="{dark}" stroke-width="1.6" fill="none" opacity=".4"/>'
    elif kind == 'party':
        s += f'<rect x="150" y="360" width="500" height="160" rx="18" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        s += f'<rect x="160" y="370" width="480" height="140" rx="14" fill="{light}" opacity=".55"/>'
        s += flower(300, 405, light, dark, .8) + flower(490, 405, dark, dark, .7)
        s += gift(240, 330, CREAM, dark, .5) + gift(560, 330, light, dark, .45)
        s += candle(380, 390, 70, dark, dark) + candle(420, 390, 55, light, dark)
    elif kind == 'holidays':
        s += f'<circle cx="400" cy="290" r="140" fill="{light}" opacity=".7"/>'
        s += stem(400, 440, 400, 210, dark)
        for i in range(6):
            y = 235 + i * 38
            s += f'<path d="M400 {y} q -65 -18 -75 -62 q 65 10 75 62 M400 {y} q 65 -18 75 -62 q -65 10 -75 62" fill="{dark}" opacity=".6"/>'
        s += f'<circle cx="400" cy="210" r="18" fill="{CREAM}" stroke="{dark}" stroke-width="1.5"/>'
        s += balloon(180, 250, light, dark, .8) + balloon(620, 260, dark, dark, .75)
    elif kind == 'candles':
        s += f'<rect x="240" y="340" width="320" height="140" rx="16" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        s += candle(290, 400, 95, light, dark) + candle(385, 400, 135, dark, dark) + candle(480, 400, 75, APRICOT, APRICOT_D)
        s += flower(340, 385, light, dark, .6) + flower(440, 385, dark, dark, .55)
    elif kind == 'picnic':
        s += f'<rect x="110" y="360" width="580" height="180" rx="18" fill="{light}" opacity=".75"/>'
        for x in range(130, 680, 64):
            s += f'<path d="M{x} 360 v180" stroke="{dark}" stroke-width="2" opacity=".35"/>'
        for y in (400, 460, 520):
            s += f'<path d="M110 {y} h580" stroke="{dark}" stroke-width="2" opacity=".35"/>'
        s += gift(270, 345, CREAM, dark, .5) + flower(510, 400, dark, dark, .9)
        s += balloon(610, 260, light, dark, .7)
    elif kind == 'note':
        s += f'<rect x="270" y="220" width="260" height="190" rx="12" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        for i in range(4):
            s += f'<path d="M305 {275+i*30} h190" stroke="{dark}" stroke-width="2" opacity=".4"/>'
        s += flower(530, 215, light, dark, .9) + stem(530, 260, 530, 215)
        s += balloon(210, 260, APRICOT, APRICOT_D, .7)
    s += (f'<path d="M120 130 q16 -12 32 0 M648 118 q16 -12 32 0" stroke="{dark}" stroke-width="1.5" fill="none" opacity=".28"/>'
          f'<circle cx="700" cy="150" r="2.5" fill="{dark}" opacity=".3"/>'
          f'<circle cx="110" cy="300" r="2" fill="{dark}" opacity=".25"/>')
    return s + tail()


def write(name, tone, kind):
    (IMG / name).write_text(scene(tone, kind), encoding='utf-8')


# 分类图
write('cat-balloons.svg', 'blush', 'balloons')
write('cat-flowers.svg', 'sage', 'flowers')
write('cat-gifts.svg', 'apricot', 'gifts')
write('cat-party.svg', 'lilac', 'party')
write('cat-holidays.svg', 'sky', 'holidays')
# 场景图
write('occ-birthday.svg', 'blush', 'balloons')
write('occ-anniversary.svg', 'lilac', 'candles')
write('occ-graduation.svg', 'sky', 'flowers')
write('occ-holiday.svg', 'sage', 'holidays')
write('occ-just-because.svg', 'apricot', 'note')
# 灵感图
for name, tone, kind in [
    ('idea-balloon-garland.svg', 'blush', 'balloons'),
    ('idea-balloon-bouquet.svg', 'apricot', 'balloons'),
    ('idea-garden-posy.svg', 'sage', 'flowers'),
    ('idea-dried-flowers.svg', 'apricot', 'flowers'),
    ('idea-ribbon-gifts.svg', 'blush', 'gifts'),
    ('idea-gift-box.svg', 'lilac', 'gifts'),
    ('idea-table-setting.svg', 'lilac', 'party'),
    ('idea-candle-dinner.svg', 'apricot', 'candles'),
    ('idea-picnic.svg', 'sage', 'picnic'),
    ('idea-winter.svg', 'sky', 'holidays'),
    ('idea-graduation.svg', 'sky', 'flowers'),
    ('idea-everyday.svg', 'blush', 'note'),
]:
    write(name, tone, kind)
# 主视觉 / OG
(IMG / 'hero.svg').write_text(scene('blush', 'balloons'), encoding='utf-8')
(IMG / 'og.svg').write_text(scene('blush', 'gifts'), encoding='utf-8')
print('Generated', len(list(IMG.glob('*.svg'))), 'SVGs')
