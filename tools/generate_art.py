#!/usr/bin/env python3
"""生成 Bloom 站内统一风格的 SVG 插画。
运行：python3 tools/generate_art.py
所有插画使用同一组柔和色板与圆角语言，便于保持视觉一致。
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / 'assets' / 'images'
IMG.mkdir(parents=True, exist_ok=True)

# 统一色板
BLUSH = '#F3D9DA'
BLUSH_D = '#DBAFB2'
APRICOT = '#F2D9C4'
APRICOT_D = '#D9B394'
SAGE = '#D8E2D0'
SAGE_D = '#A9BEA0'
LILAC = '#E7DDEC'
LILAC_D = '#C3AFCF'
SKY = '#DEE9EC'
SKY_D = '#AFC7CE'
CREAM = '#FBF6F0'
INK = '#5B4F4A'
SHADOW = 'rgba(91,79,74,0.10)'

TONES = {
    'blush': (BLUSH, BLUSH_D), 'apricot': (APRICOT, APRICOT_D),
    'sage': (SAGE, SAGE_D), 'lilac': (LILAC, LILAC_D), 'sky': (SKY, SKY_D),
}


def head(w=800, h=600, bg=CREAM):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img">'
            f'<defs>'
            f'<linearGradient id="soft" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="#ffffff" stop-opacity=".75"/>'
            f'<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'
            f'<filter id="blur"><feGaussianBlur stdDeviation="18"/></filter>'
            f'</defs>'
            f'<rect width="{w}" height="{h}" fill="{bg}"/>')


def tail():
    return '</svg>'


def blob(cx, cy, color, blur=True):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="120" ry="80" fill="{color}" opacity=".45"'
            + (' filter="url(#blur)"' if blur else '') + '/>')


def balloon(x, y, color, dark, s=1.0, string=True):
    r = 42 * s
    out = (f'<g transform="translate({x} {y})">'
           f'<ellipse cx="0" cy="0" rx="{r:.0f}" ry="{r*1.22:.0f}" fill="{color}"/>'
           f'<path d="M {-r*.55:.0f} {-r*.35:.0f} C {-r*.35:.0f} {-r*.9:.0f} {r*.35:.0f} {-r*.9:.0f} {r*.55:.0f} {-r*.35:.0f}" fill="#fff" opacity=".28"/>'
           f'<path d="M0 {r*1.2:.0f} l-7 12 h14 z" fill="{dark}"/>')
    if string:
        out += f'<path d="M0 {r*1.22+10:.0f} q 10 60 -4 120" stroke="{dark}" stroke-width="1.6" fill="none" opacity=".6"/>'
    out += '</g>'
    return out


def flower(x, y, color, dark, s=1.0, petals=6):
    r = 9 * s
    out = f'<g transform="translate({x} {y})">'
    for i in range(petals):
        import math
        a = 2 * math.pi * i / petals
        px, py = math.cos(a) * 16 * s, math.sin(a) * 16 * s
        out += f'<ellipse cx="{px:.1f}" cy="{py:.1f}" rx="{r:.1f}" ry="{r*1.5:.1f}" fill="{color}" transform="rotate({math.degrees(a):.0f} {px:.1f} {py:.1f})"/>'
    out += f'<circle r="{11*s:.1f}" fill="{dark}"/>'
    out += '</g>'
    return out


def stem(x1, y1, x2, y2, color=SAGE_D):
    return (f'<path d="M{x1} {y1} Q{(x1+x2)/2:.0f} {(y1+y2)/2:.0f} {x2} {y2}" '
            f'stroke="{color}" stroke-width="3" fill="none" stroke-linecap="round"/>')


def gift(x, y, color, dark, s=1.0):
    w = 110 * s
    return (f'<g transform="translate({x} {y})">'
            f'<rect x="{-w/2:.0f}" y="{-w/2:.0f}" width="{w:.0f}" height="{w:.0f}" rx="10" fill="{color}"/>'
            f'<rect x="{-w/2:.0f}" y="{-w/2:.0f}" width="{w:.0f}" height="{w*.22:.0f}" rx="8" fill="{dark}" opacity=".55"/>'
            f'<rect x="{-w*.08:.0f}" y="{-w/2:.0f}" width="{w*.16:.0f}" height="{w:.0f}" fill="{dark}" opacity=".45"/>'
            f'<path d="M0 {-w/2:.0f} q -40 -40 -26 -10 q 10 12 26 10 M0 {-w/2:.0f} q 40 -40 26 -10 q -10 12 -26 10" fill="{dark}"/>'
            f'</g>')


def base_scene(tone, kind, variant=0):
    light, dark = TONES[tone]
    s = head()
    s += blob(150, 150, light)
    s += blob(650, 420, dark)
    if kind == 'balloons':
        s += balloon(250, 250, light, dark, 1.1)
        s += balloon(360, 190, CREAM, dark, .9)
        s += balloon(470, 260, dark, dark, 1.0)
        s += balloon(580, 210, light, dark, .85)
        s += '<path d="M180 520 Q400 460 620 520" stroke="' + dark + '" stroke-width="2" fill="none" opacity=".5"/>'
    elif kind == 'flowers':
        s += stem(300, 520, 260, 260) + stem(360, 520, 390, 240) + stem(420, 520, 470, 290)
        s += flower(260, 260, light, dark, 1.3) + flower(390, 240, CREAM, dark, 1.1) + flower(470, 290, dark, dark, .9)
        s += f'<path d="M250 480 h180 l-20 90 h-140 z" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
    elif kind == 'gifts':
        s += gift(290, 350, light, dark, 1.0)
        s += gift(470, 390, CREAM, dark, .75)
        s += gift(390, 250, dark, dark, .6)
    elif kind == 'party':
        s += f'<rect x="160" y="360" width="480" height="150" rx="18" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        s += f'<rect x="170" y="370" width="460" height="130" rx="14" fill="{light}" opacity=".5"/>'
        s += flower(320, 400, light, dark, .7) + flower(480, 400, dark, dark, .6)
        s += gift(250, 330, CREAM, dark, .45) + gift(550, 330, light, dark, .4)
    elif kind == 'holidays':
        s += f'<circle cx="400" cy="300" r="130" fill="{light}" opacity=".65"/>'
        s += stem(400, 430, 400, 220, dark)
        for i in range(5):
            y = 250 + i * 42
            s += f'<path d="M400 {y} q -60 -20 -70 -60 q 60 10 70 60 M400 {y} q 60 -20 70 -60 q -60 10 -70 60" fill="{dark}" opacity=".65"/>'
        s += f'<circle cx="400" cy="220" r="16" fill="{CREAM}"/>'
    elif kind == 'candles':
        s += f'<rect x="250" y="340" width="300" height="130" rx="14" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        for i, h in enumerate([90, 130, 70]):
            x = 310 + i * 90
            s += f'<rect x="{x}" y="{400-h}" width="20" height="{h}" rx="6" fill="{light}" stroke="{dark}" stroke-width="1.5"/>'
            s += f'<path d="M{x+10} {400-h-8} q -14 -18 0 -34 q 14 16 0 34" fill="{dark}"/>'
    elif kind == 'picnic':
        s += f'<rect x="120" y="360" width="560" height="170" rx="16" fill="{light}" opacity=".7"/>'
        for x in range(140, 660, 60):
            s += f'<path d="M{x} 360 v170" stroke="{dark}" stroke-width="2" opacity=".4"/>'
        s += gift(280, 340, CREAM, dark, .5) + flower(500, 400, dark, dark, .8)
    elif kind == 'note':
        s += f'<rect x="280" y="230" width="240" height="180" rx="12" fill="{CREAM}" stroke="{dark}" stroke-width="2"/>'
        for i in range(4):
            s += f'<path d="M310 {280+i*30} h180" stroke="{dark}" stroke-width="2" opacity=".45"/>'
        s += flower(520, 220, light, dark, .8)
    return s + tail()


def write(name, tone, kind):
    (IMG / name).write_text(base_scene(tone, kind), encoding='utf-8')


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
write('idea-balloon-garland.svg', 'blush', 'balloons')
write('idea-balloon-bouquet.svg', 'apricot', 'balloons')
write('idea-garden-posy.svg', 'sage', 'flowers')
write('idea-dried-flowers.svg', 'apricot', 'flowers')
write('idea-ribbon-gifts.svg', 'blush', 'gifts')
write('idea-gift-box.svg', 'lilac', 'gifts')
write('idea-table-setting.svg', 'lilac', 'party')
write('idea-candle-dinner.svg', 'apricot', 'candles')
write('idea-picnic.svg', 'sage', 'picnic')
write('idea-winter.svg', 'sky', 'holidays')
write('idea-graduation.svg', 'sky', 'flowers')
write('idea-everyday.svg', 'blush', 'note')

# 主视觉 & OG
(IMG / 'hero.svg').write_text(base_scene('blush', 'balloons') + '', encoding='utf-8')
(IMG / 'og.svg').write_text(base_scene('blush', 'gifts'), encoding='utf-8')

print('Generated', len(list(IMG.glob('*.svg'))), 'SVGs in', IMG)
