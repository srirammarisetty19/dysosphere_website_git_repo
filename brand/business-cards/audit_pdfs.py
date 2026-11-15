import fitz, glob, os, sys

pattern = sys.argv[1] if len(sys.argv) > 1 else "brand/business-cards/pdf/v1_*_trim.pdf"
files = sorted(glob.glob(pattern))
print(f"Auditing {len(files)} files")
total = 0
for p in files:
    pg = fitz.open(p)[0]
    r = pg.rect
    errs = []
    sizes = set()
    for b in pg.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                t = s["text"].strip()
                if not t:
                    continue
                x0, y0, x1, y1 = s["bbox"]
                sizes.add(round(s["size"], 1))
                if s["size"] < 6.95:
                    errs.append(f"too small {s['size']:.1f}pt: {t!r}")
                if x0 < 18 or x1 > 234 or y0 < 16 or y1 > 130:
                    errs.append(f"outside safe zone ({x0:.0f},{y0:.0f},{x1:.0f},{y1:.0f}): {t!r}")
                if "back" in p and "Scan" not in t and x1 > 172:
                    errs.append(f"QR column collision x1={x1:.0f}: {t!r}")
    total += len(errs)
    print(f"{os.path.basename(p)}  {r.width:.0f}x{r.height:.0f}pt  sizes={sorted(sizes)}  {'OK' if not errs else errs}")
print(f"TOTAL ERRORS: {total}")

