"""
Shared by make-og.py and make-series-og.py: the site's own fonts and a browser
to draw with. Not run on its own.
"""
import base64
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _face(family: str, file: str, weight: int) -> str:
    """One font file from public/fonts, placed inside the page."""
    data = base64.b64encode((ROOT / "public" / "fonts" / file).read_bytes()).decode()
    return (
        f'@font-face {{ font-family: "{family}"; font-weight: {weight}; '
        f"src: url(data:font/woff2;base64,{data}) format('woff2'); }}"
    )


FONTS = "<style>" + "\n".join(
    _face(family, f"{file}-{weight}.woff2", weight)
    for family, file, weights in (
        ("Space Grotesk", "space-grotesk", (500, 600)),
        ("Inter", "inter", (400, 500, 600)),
        ("IBM Plex Mono", "ibm-plex-mono", (400, 500)),
    )
    for weight in weights
) + "</style>"


def open_browser(p):
    """Any installed browser will do: Chrome, Edge, or one that playwright installed."""
    tries = [
        lambda: p.chromium.launch(channel="chrome"),
        lambda: p.chromium.launch(channel="msedge"),
        lambda: p.chromium.launch(),
        lambda: p.firefox.launch(),
        lambda: p.webkit.launch(),
    ]
    named = os.environ.get("BROWSER_PATH")
    if named:
        tries.insert(0, lambda: p.chromium.launch(executable_path=named))
    for start in tries:
        try:
            return start()
        except Exception:
            continue
    raise SystemExit("No browser found. Run: python -m playwright install firefox")
