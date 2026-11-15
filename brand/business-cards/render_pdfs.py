#!/usr/bin/env python3
"""
Renders all DysoSphere / SphereX business card SVGs into:
  - 600 DPI PNGs (brand/business-cards/png/)
  - Side-by-side Front + Back presentation mockups (brand/business-cards/previews/)
  - Individual & Master Print-Ready PDFs with bleed & crop marks (brand/business-cards/pdf/)
"""

import json
import os
import subprocess
from pathlib import Path
import cairosvg
import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = Path(__file__).resolve().parent
PNG_DIR = BASE_DIR / "png"
PREVIEW_DIR = BASE_DIR / "previews"
PDF_DIR = BASE_DIR / "pdf"

for d in (PNG_DIR, PREVIEW_DIR, PDF_DIR):
    d.mkdir(parents=True, exist_ok=True)


def main():
    # 1. Run Node SVG generator
    subprocess.run(["node", str(BASE_DIR / "generate_cards.mjs")], check=True)

    manifest = json.loads((BASE_DIR / "manifest.json").read_text())
    files = manifest["files"]

    # 2. Convert every SVG (trim & bleed) to PNG and single-page PDF
    for entry in files:
        vid = entry["version"]
        side = entry["side"]
        pid = entry["profile"]
        stem = f"{vid}_{side}" if side == "front" else f"{vid}_{side}_{pid}"

        trim_svg = Path(entry["trimSvg"]).read_bytes()
        bleed_svg = Path(entry["bleedSvg"]).read_bytes()

        png_path = PNG_DIR / f"{stem}.png"
        bleed_png_path = PNG_DIR / f"{stem}_bleed.png"
        trim_pdf_path = PDF_DIR / f"{stem}_trim.pdf"
        bleed_pdf_path = PDF_DIR / f"{stem}_press_bleed.pdf"

        cairosvg.svg2png(bytestring=trim_svg, write_to=str(png_path), output_width=2100, output_height=1200)
        cairosvg.svg2png(bytestring=bleed_svg, write_to=str(bleed_png_path), output_width=2340, output_height=1440)
        cairosvg.svg2pdf(bytestring=trim_svg, write_to=str(trim_pdf_path))
        cairosvg.svg2pdf(bytestring=bleed_svg, write_to=str(bleed_pdf_path))

    # 3. Assemble per-version and master multi-page Print-Ready PDFs
    master_bleed_doc = fitz.open()
    master_trim_doc = fitz.open()

    for vid in ("v1", "v2", "v3"):
        v_bleed_doc = fitz.open()
        v_trim_doc = fitz.open()

        front_bleed_pdf = fitz.open(str(PDF_DIR / f"{vid}_front_press_bleed.pdf"))
        front_trim_pdf = fitz.open(str(PDF_DIR / f"{vid}_front_trim.pdf"))

        v_bleed_doc.insert_pdf(front_bleed_pdf)
        v_trim_doc.insert_pdf(front_trim_pdf)
        master_bleed_doc.insert_pdf(front_bleed_pdf)
        master_trim_doc.insert_pdf(front_trim_pdf)

        for pid in ("sriram", "akash", "mayank", "company"):
            back_bleed_pdf = fitz.open(str(PDF_DIR / f"{vid}_back_{pid}_press_bleed.pdf"))
            back_trim_pdf = fitz.open(str(PDF_DIR / f"{vid}_back_{pid}_trim.pdf"))

            v_bleed_doc.insert_pdf(back_bleed_pdf)
            v_trim_doc.insert_pdf(back_trim_pdf)
            master_bleed_doc.insert_pdf(back_bleed_pdf)
            master_trim_doc.insert_pdf(back_trim_pdf)

            # Also save a 2-page (Front + Back) PDF per Founder per Version
            founder_doc = fitz.open()
            founder_doc.insert_pdf(front_bleed_pdf)
            founder_doc.insert_pdf(back_bleed_pdf)
            founder_doc.save(str(PDF_DIR / f"DysoSphere_{vid.upper()}_{pid.capitalize()}_Print_Ready.pdf"))
            founder_doc.close()

        v_bleed_doc.save(str(PDF_DIR / f"DysoSphere_{vid.upper()}_All_Founders_Press_Bleed.pdf"))
        v_trim_doc.save(str(PDF_DIR / f"DysoSphere_{vid.upper()}_All_Founders_Trim.pdf"))
        v_bleed_doc.close()
        v_trim_doc.close()

    master_bleed_doc.save(str(PDF_DIR / "DysoSphere_All_Versions_Master_Press_Bleed.pdf"))
    master_trim_doc.save(str(PDF_DIR / "DysoSphere_All_Versions_Master_Trim.pdf"))
    master_bleed_doc.close()
    master_trim_doc.close()

    # 4. Create clean side-by-side Front + Back showcase boards (PNG) for visual inspection & artifact embedding
    for vid in ("v1", "v2", "v3"):
        front_img = Image.open(PNG_DIR / f"{vid}_front.png").convert("RGBA")
        for pid in ("sriram", "akash", "mayank", "company"):
            back_img = Image.open(PNG_DIR / f"{vid}_back_{pid}.png").convert("RGBA")
            board = make_side_by_side_board(front_img, back_img)
            board.save(PREVIEW_DIR / f"{vid}_{pid}_showcase.png", optimize=True)

        # Also create a 4-card overview board for each version (Front + Sriram + Akash + Mayank)
        s_img = Image.open(PNG_DIR / f"{vid}_back_sriram.png").convert("RGBA")
        a_img = Image.open(PNG_DIR / f"{vid}_back_akash.png").convert("RGBA")
        m_img = Image.open(PNG_DIR / f"{vid}_back_mayank.png").convert("RGBA")
        grid = make_four_grid_board(front_img, s_img, a_img, m_img)
        grid.save(PREVIEW_DIR / f"{vid}_all_founders_grid.png", optimize=True)

    print("All PNGs, showcase boards, and Print-Ready PDFs generated successfully.")


def add_rounded_border(img: Image.Image, radius: int = 28) -> Image.Image:
    w, h = img.size
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)

    # Subtle outer border so dark cards pop on dark slate canvas
    border_draw = ImageDraw.Draw(out)
    border_draw.rounded_rectangle((1, 1, w - 2, h - 2), radius=radius, outline=(92, 147, 255, 95), width=3)
    return out


def make_side_by_side_board(front_img: Image.Image, back_img: Image.Image) -> Image.Image:
    # Scale each card to 960 x 549 for a sleek 2060 x 660 board
    cw, ch = 960, 549
    f_card = add_rounded_border(front_img.resize((cw, ch), Image.Resampling.LANCZOS), radius=24)
    b_card = add_rounded_border(back_img.resize((cw, ch), Image.Resampling.LANCZOS), radius=24)

    bw, bh = 2040, 650
    board = Image.new("RGBA", (bw, bh), (14, 18, 27, 255))
    board.paste(f_card, (44, 50), f_card)
    board.paste(b_card, (1036, 50), b_card)
    return board.convert("RGB")


def make_four_grid_board(front_img: Image.Image, s_img: Image.Image, a_img: Image.Image, m_img: Image.Image) -> Image.Image:
    cw, ch = 960, 549
    cards = [
        add_rounded_border(im.resize((cw, ch), Image.Resampling.LANCZOS), radius=24)
        for im in (front_img, s_img, a_img, m_img)
    ]
    bw, bh = 2040, 1220
    board = Image.new("RGBA", (bw, bh), (14, 18, 27, 255))
    positions = [(44, 44), (1036, 44), (44, 627), (1036, 627)]
    for card, pos in zip(cards, positions):
        board.paste(card, pos, card)
    return board.convert("RGB")


if __name__ == "__main__":
    main()

