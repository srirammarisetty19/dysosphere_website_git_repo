# DysoSphere · SphereX — Final Business Card (Version 1: "The Pure Monolith")

## Changes in this revision

| Your request | What the research says | What I did |
| :--- | :--- | :--- |
| **Add contact@dysosphere.ai and the company phone** | When a card has two phone numbers, the reader needs a way to tell them apart. Without labels, the clean way is **grouping by proximity**: items close together read as a set | Back now shows **two groups**: the founder's own email + mobile (brighter), a larger gap, then the company email + website (slightly dimmer). The office phone was later removed, so each card prints only one phone number. No `M/O/E` labels needed |
| **"Text looks small"** | You were right. **8 pt is only the minimum, not the recommended size.** Guides recommend **9–10 pt** for contact details, **10–11 pt** for the title, and **12–14 pt+** for the name. White text on black also looks smaller than it is, and booth halls are dimly lit | Contacts **8 → 9 pt**, role **9 → 10 pt**, tagline **8 → 8.5 pt**. 10 pt contacts don't fit 5 lines next to a 18 mm QR code. The research says to use 9 pt when space is tight |
| **Add 24/7 AI agents** | Put the strongest, most concrete benefit first. Keep the back for the person and their contact details | Front proof line is now ***"24/7 AI agents · No cloud · No token fees"*** in brand blue. It moved from the back to the front to free space for the contacts |

---

## Final card

````carousel
![Sriram — front & back](/Users/srirammarisetty/.gemini/antigravity/brain/ea8bb348-2962-4f27-b2f2-d518f057f526/v1_sriram_showcase.png)
<!-- slide -->
![All founders](/Users/srirammarisetty/.gemini/antigravity/brain/ea8bb348-2962-4f27-b2f2-d518f057f526/v1_all_founders_grid.png)
<!-- slide -->
![Akash — front & back](/Users/srirammarisetty/.gemini/antigravity/brain/ea8bb348-2962-4f27-b2f2-d518f057f526/v1_akash_showcase.png)
<!-- slide -->
![Mayank — front & back](/Users/srirammarisetty/.gemini/antigravity/brain/ea8bb348-2962-4f27-b2f2-d518f057f526/v1_mayank_showcase.png)
<!-- slide -->
![Booth / company card](/Users/srirammarisetty/.gemini/antigravity/brain/ea8bb348-2962-4f27-b2f2-d518f057f526/v1_company_showcase.png)
````

---

## Every element: the value and why

### 1. Size, bleed & margins
| Element | Value | Why |
| :--- | :--- | :--- |
| Trim size | **3.5 × 2.0 in = 88.9 × 50.8 mm = 252 × 144 pt** | The standard size in the US and India. It fits every cardholder, wallet and card scanner |
| Bleed | **0.125 in (3 mm)** per side | The guillotine can drift up to about 1.5 mm. Bleed prevents white slivers on the edges |
| Safe margin | **20 pt (about 7 mm)** | The print minimum is 9 pt. Going wider gives premium breathing room |

### 2. Background & colour (contrast measured against `#0B0D12`)
| Element | Value | Contrast | Why |
| :--- | :--- | :--- | :--- |
| Background | `#0B0D12` → print as **Rich Black C60 M40 Y40 K100** | — | Dark or coloured cards are reported to be kept up to 10× longer than white ones. 240% ink coverage, safe on every press |
| Name | `#F5F7FA` | 18.1 : 1 | Maximum emphasis |
| Founder's own email/mobile | `#C9D0DA` | 12.5 : 1 | Primary contact details, so they get the highest contrast |
| Company email/web | `#AEB6C2` | 9.5 : 1 | Secondary group. Still far above the WCAG AA minimum (4.5 : 1) |
| Role + front proof line | `#4C8DFF` brand blue | 6.1 : 1 | Brand accent, lifted so it doesn't go muddy on black ink |
| QR caption | `#8A93A1` | 6.3 : 1 | Quiet helper text |

> [!IMPORTANT]
> Tell the printer: **white text must knock out of the rich black. Never build text from CMYK.** Small coloured text on rich black gets fuzzy halos if the press shifts even slightly.

### 3. Typeface
**Helvetica Neue.** Use **Bold** for the name only and **Regular** for everything else. Clean sans-serifs with open letter shapes survive white-on-black printing. Light and Thin weights break up, and having only one bold item gives the card one clear focal point.

### 4. Type sizes (true print points, checked in the PDFs)
| Element | Size | Research range |
| :--- | :--- | :--- |
| **SphereX** (front) | **18 pt** | Brand or logo-word size, 16–20 pt |
| Tagline (front) | **8.5 pt** | The largest size that still fits on one line inside the margins |
| *24/7 AI agents · No cloud · No token fees* | **7.5 pt** | Supporting proof line, above the 7 pt floor |
| Name | **15 pt Bold** | 12–14 pt or larger |
| Role · Company | **10 pt** | 10–11 pt |
| Email / phone / website | **9 pt**, 12 pt line spacing, extra gap between the two groups | 9–10 pt. Use 9 pt when space is tight |
| QR caption | **7 pt** | Floor for helper text |

### 5. Content
| Element | Copy | Why |
| :--- | :--- | :--- |
| Front tagline | *Private AI that knows your data — and works for you.* | Covers both AI and your data/NAS, and names the benefit |
| Front proof line | *24/7 AI agents · No cloud · No token fees* | Strongest benefit first. "No cloud" already implies it works offline, so that phrase was dropped |
| Back: personal group | Founder email → founder mobile | That person is who the contact wants to reach |
| Back: company group | contact@dysosphere.ai → dysosphere.ai | Only **one phone number** is printed per card, so nobody wonders which number to call. The office number is on the booth card |
| QR | **52 pt = 18.3 mm**. Holds name, company, the founder's mobile, email, URL | 18 mm or larger scans reliably from 20–30 cm. One phone number, matching the printed card |
| QR caption | *Scan to save contact* | A clear call-to-action makes people more likely to scan |

### 6. Paper & finish
| Spec | Value | Why |
| :--- | :--- | :--- |
| Stock | **450 GSM (about 18 pt thick)** soft-touch matte laminate | Industry surveys report about 86% of people see thicker cards as more professional |
| Spot UV | Arc + DS mark only | Adds a tactile detail people notice, without visual clutter |
| Quantity | 250 × each founder + 250 booth cards | Same front plate for all 4 |

---

## Print files
In [`brand/business-cards/pdf/`](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf):
- **Send to printer:** [DysoSphere_V1_All_Founders_Press_Bleed.pdf](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_All_Founders_Press_Bleed.pdf)
- **Proof (trim size):** [DysoSphere_V1_All_Founders_Trim.pdf](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_All_Founders_Trim.pdf)
- Per person: [Sriram](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_Sriram_Print_Ready.pdf) · [Akash](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_Akash_Print_Ready.pdf) · [Mayank](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_Mayank_Print_Ready.pdf) · [Booth](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/pdf/DysoSphere_V1_Company_Print_Ready.pdf)

**Checked:** [audit_pdfs.py](file:///Users/srirammarisetty/Desktop/NAS/git_releases/website/dysosphere_website_git_repo/brand/business-cards/audit_pdfs.py) confirms all 5 final PDFs are 252 × 144 pt, contain only the sizes 7 / 7.5 / 8.5 / 9 / 10 / 15 / 18 pt, keep all text inside the margins and have no text touching the QR. **0 issues.**
