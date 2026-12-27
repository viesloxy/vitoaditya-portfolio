"""Render the CV PDF into the page images and link map used by the on-site preview.

Run after replacing public/Vito_Aditya_CV.pdf:
    pip install pymupdf pillow
    python scripts/render-cv.py
"""

import json
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public" / "Vito_Aditya_CV.pdf"
IMAGES = ROOT / "public" / "images" / "cv"
DATA = ROOT / "src" / "data" / "cv-pages.json"
WIDTH = 1800

IMAGES.mkdir(parents=True, exist_ok=True)
for old in IMAGES.glob("page-*.webp"):
    old.unlink()

pages = []
for number, page in enumerate(pymupdf.open(PDF), start=1):
    width, height = page.rect.width, page.rect.height
    scale = WIDTH / width
    pixmap = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
    image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
    image.save(IMAGES / f"page-{number}.webp", quality=82, method=6)

    links = []
    for link in page.get_links():
        if not link.get("uri"):
            continue
        box = link["from"]
        links.append(
            {
                "href": link["uri"],
                "label": " ".join(page.get_textbox(box).split()),
                "left": round(box.x0 / width * 100, 2),
                "top": round(box.y0 / height * 100, 2),
                "width": round(box.width / width * 100, 2),
                "height": round(box.height / height * 100, 2),
            }
        )
    pages.append(
        {
            "src": f"/images/cv/page-{number}.webp",
            "width": pixmap.width,
            "height": pixmap.height,
            "links": links,
        }
    )

DATA.write_text(json.dumps(pages, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
print(f"Rendered {len(pages)} pages")
