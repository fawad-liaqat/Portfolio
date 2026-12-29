"""
Makes public/og.png, the 1200x630 social preview image, in the light theme.

How to rerun (from the repo root, normal user, no admin rights needed):

    python scripts/make-og.py

Needs: Python with the `playwright` package and any one browser: Chrome, Edge,
or one installed with `python -m playwright install firefox`. To name another
Chromium browser, set BROWSER_PATH to its program file.

The text is read from data/site.ts (name, oneliner, tagline), so rerun this
after changing any of those. The fonts come from public/fonts, so no internet
is needed.

LinkedIn keeps a picture for as long as its address stays the same. After
drawing a new one, raise the number in "/og.png?v=2" in app/layout.tsx.

Nothing other than public/og.png is written to disk.
"""
import html
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

from og_common import FONTS, open_browser

ROOT = Path(__file__).resolve().parent.parent
SITE = (ROOT / "data" / "site.ts").read_text(encoding="utf-8")
OUT = ROOT / "public" / "og.png"


def field(name: str) -> str:
    """Read a top level string field from data/site.ts."""
    match = re.search(rf'^\s*{name}:\s*"((?:[^"\\]|\\.)*)"', SITE, re.M)
    if not match:
        raise SystemExit(f"Could not find {name} in data/site.ts")
    # site.ts writes the middle dot as \u00B7. Turn such escapes into characters.
    return re.sub(r"\\u([0-9A-Fa-f]{4})", lambda m: chr(int(m.group(1), 16)), match.group(1))

name, headline, tagline = field("name"), field("oneliner"), field("tagline")
# The second sentence of the headline is drawn in the accent colour.
first, _, second = headline.partition(". ")
first = first + "." if second else first

PAGE = f"""<!doctype html>
<html><head><meta charset="utf-8">{FONTS}<style>
  * {{ box-sizing: border-box; margin: 0; }}
  body {{ width: 1200px; height: 630px; background: #F5F7FA; color: #0F1B2D;
         padding: 68px 80px; display: flex; flex-direction: column;
         background-image:
           linear-gradient(rgba(15,27,45,.06) 1px, transparent 1px),
           linear-gradient(90deg, rgba(15,27,45,.06) 1px, transparent 1px);
         background-size: 60px 60px; }}
  .name {{ font: 600 30px "Space Grotesk", Arial, sans-serif;
           display: flex; align-items: center; gap: 16px; }}
  .name::before {{ content: ""; width: 14px; height: 14px; border-radius: 3px;
                   background: #0A705E; }}
  h1 {{ font: 600 84px/1.04 "Space Grotesk", Arial, sans-serif;
        letter-spacing: -0.03em; margin-top: auto; }}
  h1 span {{ display: block; color: #0A705E; }}
  .rail {{ position: relative; height: 2px; margin-top: 44px;
           background: rgba(10,112,94,.30); }}
  .rail::after {{ content: ""; position: absolute; left: 30%; top: -2px;
                  width: 120px; height: 6px; border-radius: 6px;
                  background: linear-gradient(90deg, transparent, #0A705E); }}
  .tagline {{ font: 500 24px "IBM Plex Mono", "Courier New", monospace;
              color: #4A5A70; margin-top: 28px; }}
</style></head><body>
  <p class="name">{html.escape(name)}</p>
  <h1>{html.escape(first)}<span>{html.escape(second)}</span></h1>
  <div class="rail"></div>
  <p class="tagline">{html.escape(tagline)}</p>
</body></html>"""

with sync_playwright() as p:
    browser = open_browser(p)
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.set_content(PAGE, wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(300)
    page.screenshot(path=str(OUT))
    browser.close()

print(f"Wrote {OUT}")
