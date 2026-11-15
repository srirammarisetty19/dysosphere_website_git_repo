"""
Build the FINAL press-ready CMYK PDFs for the DysoSphere V1 business card.

Why a separate builder: the SVG->PDF pipeline (cairosvg) only writes RGB. Printers
convert RGB to CMYK with their own defaults, which turns the background into an
uncontrolled 4-colour black and builds grey text from C+M+Y+K (blurry on press).
This builder writes every object directly in DeviceCMYK with hand-picked values:

  Background     Rich black C60 M40 Y40 K100 (TAC 240%, under the 300% coated limit)
  White text     C0 M0 Y0 K0 -> pure knockout (paper shows through)
  Grey text      K-only tints (one plate = cannot mis-register = always sharp)
  QR modules     K100 only on a paper-white tile (maximum scan contrast)
  Brand blues    Two-plate C+M builds, nudged ~5% more saturated because
                 soft-touch / velvet lamination slightly mutes colour
  Glow effects   Pre-blended opaque colours (no PDF transparency to flatten)
  Boxes          TrimBox 3.5 x 2 in, BleedBox +3 mm, crop marks in registration colour

Output (brand/business-cards/print_final/):
  DysoSphere_Cards_PRESS_CMYK.pdf          5 pages: front + 4 backs (bleed + crop marks)
  DysoSphere_Front_SPOT_UV_MASK.pdf        optional Spot UV layer (K100 = gloss)
  DysoSphere_<Name>_PRESS_CMYK.pdf         2 pages per person: front + back
  preview_*.png                            on-screen approximation of the CMYK file
"""

import json
import math
import os
import re

import fitz

from ttc_extract import extract_ttc_faces

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "print_final")
os.makedirs(OUT, exist_ok=True)

DATA = json.load(open(os.path.join(HERE, "card_data.json")))
FACES = extract_ttc_faces("/System/Library/Fonts/HelveticaNeue.ttc")
FONT_REG = FACES[0]  # Helvetica Neue Regular
FONT_BOLD = FACES[1]  # Helvetica Neue Bold
F_REG = fitz.Font(fontbuffer=FONT_REG)
F_BOLD = fitz.Font(fontbuffer=FONT_BOLD)

# ---------------------------------------------------------------- geometry (pt)
TRIM_W, TRIM_H = 252.0, 144.0  # 3.5 x 2.0 in = 88.9 x 50.8 mm
BLEED = 9.0  # 0.125 in = 3.175 mm
SLUG = 14.0  # space for crop marks outside the bleed
PAGE_W, PAGE_H = TRIM_W + 2 * SLUG, TRIM_H + 2 * SLUG  # 280 x 172 pt
OX, OY = SLUG, SLUG  # card (0,0) on the page


def P(x, y):
    return fitz.Point(OX + x, OY + y)


# ---------------------------------------------------------------- CMYK palette (0..1)
def cmyk(c, m, y, k):
    return (c / 100.0, m / 100.0, y / 100.0, k / 100.0)


RICH_BLACK = cmyk(60, 40, 40, 100)
PAPER = cmyk(0, 0, 0, 0)  # knockout white
NAME_WHITE = PAPER  # name: brightest element
GREY_PRIMARY = cmyk(0, 0, 0, 15)  # founder's email/mobile, front tagline (~#C9D0DA)
GREY_COMPANY = cmyk(0, 0, 0, 30)  # company email/web (~#AEB6C2)
GREY_MUTED = cmyk(0, 0, 0, 45)  # QR caption (~#8A93A1)
BRAND_BLUE_TEXT = cmyk(75, 45, 0, 0)  # role + front proof line (~#4C8DFF)
DS_BLUE = cmyk(88, 55, 0, 0)  # DS monogram (~#2F6FEF)
ARC_STOPS = [  # arc gradient (lower-left -> upper-right)
    (0.00, cmyk(90, 62, 0, 0)),  # ~#2563EB
    (0.55, cmyk(72, 8, 0, 0)),  # ~#38BDF8
    (1.00, cmyk(58, 0, 8, 0)),  # ~#5EE7F5
]
AMBIENT_STOPS = [  # radial halo behind the logo: (t, colour, opacity)
    (0.00, cmyk(90, 62, 0, 0), 0.20),
    (0.60, cmyk(80, 18, 0, 0), 0.05),
    (1.00, cmyk(80, 18, 0, 0), 0.00),
]
QR_DARK = cmyk(0, 0, 0, 100)
REGISTRATION = cmyk(100, 100, 100, 100)  # crop marks only (outside the trim)
SPOT_UV = cmyk(0, 0, 0, 100)


def mix(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(4))


def over(col, alpha, under):
    """Opaque equivalent of painting `col` at `alpha` over `under`."""
    return mix(under, col, alpha)


def stops_at(stops, t):
    t = max(0.0, min(1.0, t))
    for i in range(len(stops) - 1):
        t0, c0 = stops[i][0], stops[i][1]
        t1, c1 = stops[i + 1][0], stops[i + 1][1]
        if t <= t1:
            return mix(c0, c1, (t - t0) / (t1 - t0) if t1 > t0 else 0)
    return stops[-1][1]


# ---------------------------------------------------------------- helpers
def fill_rect(page, x0, y0, x1, y1, color, radius=None):
    sh = page.new_shape()
    r = fitz.Rect(OX + x0, OY + y0, OX + x1, OY + y1)
    if radius:
        sh.draw_rect(r, radius=radius / min(r.width, r.height))
    else:
        sh.draw_rect(r)
    sh.finish(fill=color, color=None, width=0)
    sh.commit()


def text(page, x, y, s, size, color, bold=False, anchor="start"):
    font = F_BOLD if bold else F_REG
    name = "HNB" if bold else "HNR"
    w = font.text_length(s, fontsize=size)
    if anchor == "middle":
        x -= w / 2
    elif anchor == "end":
        x -= w
    page.insert_text(P(x, y), s, fontsize=size, fontname=name, color=color)
    return w


def register_fonts(page):
    page.insert_font(fontname="HNR", fontbuffer=FONT_REG)
    page.insert_font(fontname="HNB", fontbuffer=FONT_BOLD)


def set_boxes(page):
    page.set_mediabox(fitz.Rect(0, 0, PAGE_W, PAGE_H))
    page.set_bleedbox(fitz.Rect(OX - BLEED, OY - BLEED, OX + TRIM_W + BLEED, OY + TRIM_H + BLEED))
    page.set_trimbox(fitz.Rect(OX, OY, OX + TRIM_W, OY + TRIM_H))


def crop_marks(page):
    sh = page.new_shape()
    gap, length = 3.0, 10.0
    for cx, cy in [(0, 0), (TRIM_W, 0), (0, TRIM_H), (TRIM_W, TRIM_H)]:
        sx = -1 if cx == 0 else 1
        sy = -1 if cy == 0 else 1
        # horizontal mark
        sh.draw_line(P(cx + sx * (BLEED + gap), cy), P(cx + sx * (BLEED + gap + length), cy))
        # vertical mark
        sh.draw_line(P(cx, cy + sy * (BLEED + gap)), P(cx, cy + sy * (BLEED + gap + length)))
    sh.finish(color=REGISTRATION, width=0.25, fill=None)
    sh.commit()


def background(page):
    fill_rect(page, -BLEED, -BLEED, TRIM_W + BLEED, TRIM_H + BLEED, RICH_BLACK)


# ---------------------------------------------------------------- SVG path (DS logo)
def parse_path(d):
    toks = re.findall(r"[MLHVCZ]|-?\d*\.?\d+(?:e-?\d+)?", d)
    cmds, i, cur = [], 0, None
    while i < len(toks):
        t = toks[i]
        if t in "MLHVCZ":
            cur = t
            i += 1
            if t == "Z":
                cmds.append(("Z",))
            continue
        n = {"M": 2, "L": 2, "H": 1, "V": 1, "C": 6}[cur]
        nums = [float(v) for v in toks[i : i + n]]
        i += n
        cmds.append((cur, *nums))
        if cur == "M":
            cur = "L"
    return cmds


def draw_svg_path(page, d, tx, ty, s, color):
    sh = page.new_shape()
    x = y = 0.0
    start = None
    pt = lambda a, b: P(tx + a * s, ty + b * s)
    for c in parse_path(d):
        op = c[0]
        if op == "M":
            x, y = c[1], c[2]
            start = (x, y)
        elif op == "L":
            sh.draw_line(pt(x, y), pt(c[1], c[2]))
            x, y = c[1], c[2]
        elif op == "H":
            sh.draw_line(pt(x, y), pt(c[1], y))
            x = c[1]
        elif op == "V":
            sh.draw_line(pt(x, y), pt(x, c[1]))
            y = c[1]
        elif op == "C":
            sh.draw_bezier(pt(x, y), pt(c[1], c[2]), pt(c[3], c[4]), pt(c[5], c[6]))
            x, y = c[5], c[6]
        elif op == "Z" and start:
            if (x, y) != start:
                sh.draw_line(pt(x, y), pt(*start))
            x, y = start
    sh.finish(fill=color, color=None, width=0, even_odd=True)
    sh.commit()


# ---------------------------------------------------------------- FRONT
CX, CY, R = 126.0, 54.0, 32.0
A0, A1 = 140.0, 400.0  # open-bottom arc, clockwise (y-down)
AMB_CX, AMB_CY, AMB_RX, AMB_RY = 126.0, 0.38 * TRIM_H, 0.45 * TRIM_W, 0.45 * TRIM_H


def ambient_at(x, y):
    t = math.hypot((x - AMB_CX) / AMB_RX, (y - AMB_CY) / AMB_RY)
    if t >= 1:
        return RICH_BLACK
    for i in range(len(AMBIENT_STOPS) - 1):
        t0, c0, a0 = AMBIENT_STOPS[i]
        t1, c1, a1 = AMBIENT_STOPS[i + 1]
        if t <= t1:
            f = (t - t0) / (t1 - t0)
            return over(mix(c0, c1, f), a0 + (a1 - a0) * f, RICH_BLACK)
    return RICH_BLACK


def draw_ambient(page, steps=90):
    # Concentric opaque ellipses, outermost first. 90 steps -> <0.25% ink change per step (no banding).
    for i in range(steps, 0, -1):
        t = i / steps
        col = ambient_at(AMB_CX + t * AMB_RX, AMB_CY)
        sh = page.new_shape()
        sh.draw_oval(fitz.Rect(P(AMB_CX - t * AMB_RX, AMB_CY - t * AMB_RY), P(AMB_CX + t * AMB_RX, AMB_CY + t * AMB_RY)))
        sh.finish(fill=col, color=None, width=0)
        sh.commit()


def arc_point(deg):
    rad = math.radians(deg)
    return CX + R * math.cos(rad), CY + R * math.sin(rad)


def arc_grad_t(x, y):
    # Same objectBoundingBox gradient as the SVG: (0%,90%) -> (100%,10%) of the arc's bbox.
    xs = [arc_point(A0 + (A1 - A0) * k / 400)[0] for k in range(401)]
    ys = [arc_point(A0 + (A1 - A0) * k / 400)[1] for k in range(401)]
    bx0, bx1, by0, by1 = min(xs), max(xs), min(ys), max(ys)
    gx0, gy0 = bx0, by0 + 0.9 * (by1 - by0)
    gx1, gy1 = bx1, by0 + 0.1 * (by1 - by0)
    vx, vy = gx1 - gx0, gy1 - gy0
    return ((x - gx0) * vx + (y - gy0) * vy) / (vx * vx + vy * vy)


def draw_arc(page, segments=260):
    layers = [(8.0, 0.07), (4.6, 0.14), (2.4, 0.32), (1.3, 1.0)]  # width, opacity (as in the SVG)
    pts = [arc_point(A0 + (A1 - A0) * k / segments) for k in range(segments + 1)]
    for li, (w, a) in enumerate(layers):
        for k in range(segments):
            (x0, y0), (x1, y1) = pts[k], pts[k + 1]
            mx, my = (x0 + x1) / 2, (y0 + y1) / 2
            col = stops_at(ARC_STOPS, arc_grad_t(mx, my))
            under = ambient_at(mx, my)
            for (_, pa) in layers[:li]:  # composite the wider glow layers underneath
                under = over(col, pa, under)
            sh = page.new_shape()
            sh.draw_line(P(x0, y0), P(x1, y1))
            sh.finish(color=over(col, a, under), width=w, lineCap=1, fill=None)
            sh.commit()


def build_front(page):
    register_fonts(page)
    background(page)
    draw_ambient(page)
    draw_arc(page)
    draw_svg_path(page, DATA["logoPath"], CX - 16.5, CY - 13, 0.205, DS_BLUE)
    text(page, CX, 92, "SphereX", 18, NAME_WHITE, anchor="middle")
    text(page, CX, 108, "Private AI that knows your data \u2014 and works for you.", 8.5, GREY_PRIMARY, anchor="middle")
    text(page, CX, 123, "24/7 AI agents \u00b7 No cloud \u00b7 No token fees", 7.5, BRAND_BLUE_TEXT, anchor="middle")


def build_spot_uv(page):
    # White page, K100 where the gloss goes: DS monogram + arc core.
    sh = page.new_shape()
    pts = [arc_point(A0 + (A1 - A0) * k / 260) for k in range(261)]
    for k in range(260):
        sh.draw_line(P(*pts[k]), P(*pts[k + 1]))
    sh.finish(color=SPOT_UV, width=1.6, lineCap=1, fill=None)
    sh.commit()
    draw_svg_path(page, DATA["logoPath"], CX - 16.5, CY - 13, 0.205, SPOT_UV)


# ---------------------------------------------------------------- BACK
QR_X, QR_Y, QR_SIZE, QR_QUIET = 174.0, 50.0, 52.0, 4


def draw_qr(page, matrix):
    fill_rect(page, QR_X, QR_Y, QR_X + QR_SIZE, QR_Y + QR_SIZE, PAPER, radius=4.5)
    n = len(matrix)
    m = QR_SIZE / (n + 2 * QR_QUIET)
    sh = page.new_shape()
    for r in range(n):
        c = 0
        while c < n:
            if matrix[r][c]:
                run = c
                while run < n and matrix[r][run]:
                    run += 1
                x0 = QR_X + (QR_QUIET + c) * m
                y0 = QR_Y + (QR_QUIET + r) * m
                # merge horizontal runs; +0.02 pt overlap removes hairline gaps between rows
                sh.draw_rect(fitz.Rect(P(x0, y0), P(x0 + (run - c) * m + 0.02, y0 + m + 0.02)))
                c = run
            else:
                c += 1
    sh.finish(fill=QR_DARK, color=None, width=0)
    sh.commit()
    return m


def build_back(page, p):
    register_fonts(page)
    background(page)
    text(page, 20, 40, p["name"], 15, NAME_WHITE, bold=True)
    role = p["role"] if p.get("isCompany") else f'{p["role"]} \u00b7 DysoSphere'
    text(page, 20, 54, role, 10, BRAND_BLUE_TEXT)
    if p.get("isCompany"):
        text(page, 20, 77, p["email"], 9, GREY_PRIMARY)
        text(page, 20, 89, p["phoneDisplay"], 9, GREY_PRIMARY)
        text(page, 20, 101, p["website"], 9, GREY_COMPANY)
    else:
        text(page, 20, 72, p["email"], 9, GREY_PRIMARY)
        text(page, 20, 84, p["phoneDisplay"], 9, GREY_PRIMARY)
        text(page, 20, 101, p["companyEmail"], 9, GREY_COMPANY)
        text(page, 20, 113, p["website"], 9, GREY_COMPANY)
    draw_qr(page, p["qrMatrix"])
    text(page, QR_X + QR_SIZE / 2, QR_Y + QR_SIZE + 11, "Scan to save contact", 7, GREY_MUTED, anchor="middle")


# ---------------------------------------------------------------- assemble
def new_page(doc):
    page = doc.new_page(width=PAGE_W, height=PAGE_H)
    set_boxes(page)
    return page


def finish(doc, path, title):
    doc.set_metadata({
        "title": title,
        "author": "DysoSphere",
        "subject": "Business card 3.5x2in (88.9x50.8mm), 3mm bleed, CMYK, rich black C60 M40 Y40 K100",
        "creator": "brand/business-cards/build_cmyk_pdf.py",
    })
    doc.save(path, garbage=4, deflate=True)
    print("wrote", os.path.relpath(path, HERE))


ORDER = ["sriram", "akash", "mayank", "company"]
profiles = {p["id"]: p for p in DATA["profiles"]}
LABEL = {"sriram": "Sriram", "akash": "Akash", "mayank": "Mayank", "company": "Booth"}

# 1. Master: front + 4 backs
doc = fitz.open()
pg = new_page(doc); build_front(pg); crop_marks(pg)
for pid in ORDER:
    pg = new_page(doc); build_back(pg, profiles[pid]); crop_marks(pg)
finish(doc, os.path.join(OUT, "DysoSphere_Cards_PRESS_CMYK.pdf"), "DysoSphere business cards - press CMYK (front + 4 backs)")

# 2. Per-person 2-page files (front, back) - what most printers want per design
for pid in ORDER:
    doc = fitz.open()
    pg = new_page(doc); build_front(pg); crop_marks(pg)
    pg = new_page(doc); build_back(pg, profiles[pid]); crop_marks(pg)
    finish(doc, os.path.join(OUT, f"DysoSphere_{LABEL[pid]}_PRESS_CMYK.pdf"), f"DysoSphere business card - {LABEL[pid]} - press CMYK")

# 3. Spot UV mask (front)
doc = fitz.open()
pg = new_page(doc); build_spot_uv(pg); crop_marks(pg)
finish(doc, os.path.join(OUT, "DysoSphere_Front_SPOT_UV_MASK.pdf"), "DysoSphere front - Spot UV mask (K100 = gloss)")

# 4. Previews (trim area only)
doc = fitz.open(os.path.join(OUT, "DysoSphere_Cards_PRESS_CMYK.pdf"))
names = ["front"] + ORDER
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=300, clip=page.trimbox, colorspace=fitz.csRGB)
    pix.save(os.path.join(OUT, f"preview_{names[i]}.png"))
print("previews done")
