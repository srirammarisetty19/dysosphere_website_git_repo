# DysoSphere Business Cards — Print Order Spec

## 1. The spec sheet (give this to the printer)

| Spec | What to ask for | Why (research) |
| :--- | :--- | :--- |
| **Finished size** | **89 × 51 mm (3.5 × 2 in)**, sharp 90° corners | The international standard that fits every cardholder. ⚠️ Many Indian printers default to **91 × 55 mm**. Say "89 × 51" explicitly, or they will stretch the design |
| **Bleed** | Already in the file: **3 mm per side** + crop marks | Cutting can shift by about 1.5 mm. Bleed stops white slivers on the edges |
| **Paper** | **400 GSM** art card (350 is the minimum; 450 if available) | Thicker cards are perceived as more professional (about 86% in surveys). Heavy black ink makes thin stock curl |
| **Lamination** | **Velvet / soft-touch matte, both sides** | Mandatory on a black card: without it the black chips at the cut edge and shows white paper. Velvet is also the required base for Spot UV, and it stops fingerprints |
| **Spot UV** | **Front only:** raised gloss on the DS logo + arc (mask file supplied). **Nothing on the back** | Glossy shapes on matte stock add a tactile detail people notice and keep. Gloss on the QR code causes glare and hurts scanning |
| **Print method** | **Digital (HP Indigo or similar)** | Best for 100–500 cards per name and handles 4 different backs easily. Offset only pays off at 1,000+ per design |
| **Colour** | Background as **Rich Black C60 M40 Y40 K100**. White text knocks out (no ink) | Plain K100 prints as charcoal grey. Rich black stays deep. Text must not be built from 4 colours, or slight press shifts blur it |
| **Proof** | **Physical (hard) proof of 1 sheet** before the full run | See the colour warning below |

> [!WARNING]
> **The glowing blue/cyan will print slightly duller than it looks on screen.** The files are RGB, and bright screen cyans (`#38BDF8`, `#5EE7F5`) fall outside what CMYK ink can reproduce. Every printer converts RGB to CMYK, so this is normal, but it's why the **physical proof is non-negotiable**. If the arc looks dull on the proof, ask them to push the cyan (about C70 M10 Y0 K0).

---

## 2. Quantities & budget

| Card | Qty | Why |
| :--- | :--- | :--- |
| Sriram, Akash, Mayank | **200 each** | One conference rarely uses more than about 100–150 per person. Printing a smaller first run lets you fix details later |
| Booth / company card | **200** | Goes to everyone who isn't a specific founder's contact |
| **Total** | **800** | |

**Expected cost (India, 400 GSM velvet + Spot UV):** about ₹4–8 per card at these quantities, so **roughly ₹3,500–6,500 total**. Allow **3–5 working days**, plus a day for the proof.

**Where:** Printo (store or online), Vistaprint India, Print Hungama, or any local printer with an HP Indigo press. For a velvet + Spot UV black card, a local printer who gives you a physical proof usually beats a blind online order.

---

## 3. Files to send

All in [`brand/business-cards/pdf/`](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf):

| File | What it is |
| :--- | :--- |
| [DysoSphere_V1_All_Founders_Press_Bleed.pdf](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_All_Founders_Press_Bleed.pdf) | **Main file.** Page 1 = shared front. Pages 2–5 = backs (Sriram, Akash, Mayank, Booth). Includes 3 mm bleed and crop marks |
| [v1_front_SPOT_UV_MASK_press_bleed.pdf](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/v1_front_SPOT_UV_MASK_press_bleed.pdf) | **Spot UV mask.** Black = gloss. Same size as the front, so it lines up exactly |
| [DysoSphere_V1_All_Founders_Trim.pdf](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_All_Founders_Trim.pdf) | Reference only (what the finished card looks like) |

For **online uploaders** that want a separate front and back without crop marks, use `v1_front_trim.pdf` and `v1_back_<name>_trim.pdf`.

---

## 4. Copy-paste message for the printer

> Hi, we need business cards printed. Files attached.
>
> **Size:** 89 × 51 mm (3.5 × 2 inch) finished, sharp corners. Please do **not** resize to 91 × 55. The PDF already has 3 mm bleed and crop marks.
> **Paper:** 400 GSM art card
> **Lamination:** Velvet / soft-touch matte, **both sides**
> **Spot UV:** Front side only, raised gloss on the logo + arc. The mask file is attached (black = UV). **No UV on the back.**
> **Colour:** Background rich black **C60 M40 Y40 K100**. White text should knock out cleanly.
> **Printing:** Digital, double-sided
>
> **Quantity (same front, 4 different backs):**
> - Page 2 – Sriram Marisetty: 200
> - Page 3 – Akash Pahariya: 200
> - Page 4 – Mayank Sensharma: 200
> - Page 5 – DysoSphere (booth card): 200
>
> Please share a **physical proof of one sheet** before printing the full batch.

---

## 5. Check the physical proof for these 5 things
1. **QR code:** scan each founder's card with both an iPhone and an Android phone. The contact should save the correct name, phone, email and website.
2. **Size:** measure it. It should be 89 × 51 mm, not 91 × 55.
3. **Black:** deep black, not charcoal grey or blotchy.
4. **Edges:** clean cut, with no white paper showing at the edges.
5. **Small text:** the 7 pt "Scan to save contact" and the 7.5 pt blue line on the front should be crisp, with no fuzzy colour halos.
