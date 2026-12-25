#!/usr/bin/env python3
"""Validate Obsidian Markdown notes and transparent inline SVGs.

Checks:
- Strict XML validity for every <svg>...</svg> block
- No blank lines inside <svg>...</svg> (CommonMark safety)
- Globally unique SVG id attributes and valid url(#id) references
- No opaque background/card fills inside SVGs
- No Obsidian callout boxes (> [!tip], > [!important], > [!warning], > [!note], etc.)
- No exclamation marks inside SVG text or Markdown prose (outside image embeds)
- Font weights <= 600 and conservative text bounding-box check
- Balanced $$ / $ LaTeX delimiters and ** bold markers (outside math)
- Valid Obsidian [[wikilinks]] and ![[embeds]] against the vault root
- Optional headless Edge contact-sheet rendering on #1e1e1e dark canvas
"""

import argparse
import html
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET

OPAQUE_BG_RE = re.compile(
    r'fill="#(0f172a|1e293b|1e1e1e|141415|111827|0b0d14|000000|000)"',
    re.IGNORECASE,
)

EDGE_CANDIDATES = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
]


def find_edge() -> str | None:
    for path in EDGE_CANDIDATES:
        if os.path.exists(path):
            return path
    return None


def render_sheets(items: list[tuple[str, str]], out_dir: str, edge: str) -> None:
    os.makedirs(out_dir, exist_ok=True)
    chunk_size = 7
    for part_idx in range(0, len(items), chunk_size):
        chunk = items[part_idx : part_idx + chunk_size]
        idx = part_idx // chunk_size + 1
        blocks = [
            f'<div class="item"><div class="label">{html.escape(t)}</div>{s}</div>'
            for t, s in chunk
        ]
        # Estimate window height accurately from viewBox heights
        est_height = 64
        for _, svg in chunk:
            m = re.search(r'viewBox="([^"]+)"', svg)
            vh = float(m.group(1).split()[3]) if m else 240.0
            # Scale 680 -> 720 slightly plus label and margin
            est_height += int(vh * (720.0 / 680.0)) + 58
        doc = (
            '<!doctype html><html><head><meta charset="utf-8"><style>'
            "body{margin:0;padding:24px;background:#1e1e1e;"
            "font-family:'IBM Plex Sans','Segoe UI',system-ui,sans-serif;"
            "color:#a3a9b8;width:720px;}"
            ".item{margin-bottom:28px;}"
            ".label{font-size:11px;color:#7a8296;margin-bottom:8px;"
            "border-bottom:1px solid rgba(238,240,245,0.06);padding-bottom:4px;}"
            "svg{display:block;}"
            f"</style></head><body>{''.join(blocks)}</body></html>"
        )
        hp = os.path.join(out_dir, f"sheet_{idx}.html")
        pp = os.path.join(out_dir, f"sheet_{idx}.png")
        with open(hp, "w", encoding="utf-8") as f:
            f.write(doc)
        file_url = "file:///" + hp.replace(os.sep, "/")
        subprocess.run(
            [
                edge,
                "--headless",
                "--disable-gpu",
                "--hide-scrollbars",
                f"--window-size=768,{est_height}",
                f"--screenshot={pp}",
                file_url,
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        print(f"Rendered: {pp} ({os.path.getsize(pp)} bytes, h={est_height})")


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate Obsidian notes and transparent SVGs.")
    parser.add_argument("folder", help="Folder containing Markdown notes to check")
    parser.add_argument("--vault", default=None, help="Obsidian vault root for wikilink/embed checks")
    parser.add_argument("--render", default=None, help="Directory to save contact-sheet PNGs via headless Edge")
    parser.add_argument("--allow-opaque", action="store_true", help="Do not flag opaque card background fills")
    parser.add_argument("--allow-exclamation", action="store_true", help="Do not flag exclamation marks")
    args = parser.parse_args()

    folder = os.path.abspath(args.folder)
    vault = os.path.abspath(args.vault) if args.vault else folder

    md_files = sorted(f for f in os.listdir(folder) if f.endswith(".md"))
    if not md_files:
        print(f"No .md files found in {folder}", file=sys.stderr)
        return 1

    all_files: set[str] = set()
    all_stems: set[str] = set()
    for root, dirs, files in os.walk(vault):
        dirs[:] = [d for d in dirs if not d.startswith(".")]
        for fn in files:
            all_files.add(fn.lower())
            if fn.endswith(".md"):
                all_stems.add(fn[:-3].lower())

    errors: list[str] = []
    warnings: list[str] = []
    global_ids: dict[str, str] = {}
    items: list[tuple[str, str]] = []

    for fn in md_files:
        path = os.path.join(folder, fn)
        with open(path, "r", encoding="utf-8") as f:
            text = f.read()

        no_fences = re.sub(r"```[\s\S]*?```", "", text)
        no_svg = re.sub(r"<svg\b[\s\S]*?</svg>", "", no_fences)

        if not no_svg.lstrip().startswith("# "):
            warnings.append(f"{fn}: does not start with H1 (# )")
        if no_svg.count("$$") % 2 != 0:
            errors.append(f"{fn}: odd number of $$ delimiters")
        if no_svg.replace("$$", "").count("$") % 2 != 0:
            errors.append(f"{fn}: odd number of $ delimiters")

        no_math = re.sub(r"\$\$[\s\S]*?\$\$", "", no_svg)
        no_math = re.sub(r"\$[^$\n]*\$", "", no_math)
        if no_math.count("**") % 2 != 0:
            errors.append(f"{fn}: odd number of ** bold markers")
        if "****" in no_svg or "**(**" in no_svg:
            errors.append(f"{fn}: broken bold-around-punctuation/math markers")

        if not args.allow_exclamation:
            prose = re.sub(r"!\[[^\]]*\]|!\[\[[^\]]+\]\]", "", no_svg)
            if "!" in prose:
                warnings.append(f"{fn}: exclamation mark found in prose")

        if re.search(r"(?m)^>\s*\[!", no_svg):
            errors.append(f"{fn}: Obsidian callout block (> [!...) found; use plain prose with bold inline lead-in instead")

        for m in re.finditer(r"(!?)\[\[([^\]]+)\]\]", no_svg):
            is_embed = bool(m.group(1))
            raw = m.group(2).replace(r"\|", "|").split("|")[0].split("#")[0].strip().lower()
            if is_embed and raw not in all_files:
                errors.append(f"{fn}: missing embed ![[{raw}]]")
            elif not is_embed and raw not in all_stems and raw not in all_files:
                errors.append(f"{fn}: missing wikilink [[{raw}]]")

        for m in re.finditer(r"<svg\b", no_fences):
            pos = m.start()
            if pos >= 2 and no_fences[pos - 2 : pos] != "\n\n":
                errors.append(f"{fn}: missing blank line before <svg>")
        for m in re.finditer(r"</svg>", no_fences):
            end = m.end()
            if end < len(no_fences) and no_fences[end : end + 2] != "\n\n":
                errors.append(f"{fn}: missing blank line after </svg>")

        svgs = re.findall(r"<svg\b[\s\S]*?</svg>", no_fences)
        for idx, svg in enumerate(svgs, 1):
            items.append((f"{fn} (SVG #{idx})", svg))
            if re.search(r"\n\s*\n", svg):
                errors.append(f"{fn} SVG#{idx}: blank line inside <svg>")
            if not args.allow_opaque and OPAQUE_BG_RE.search(svg):
                errors.append(f"{fn} SVG#{idx}: opaque background fill detected")
            try:
                root = ET.fromstring(svg)
            except ET.ParseError as exc:
                errors.append(f"{fn} SVG#{idx}: XML parse error: {exc}")
                continue

            vb = root.attrib.get("viewBox", "")
            parts = vb.split()
            if len(parts) != 4:
                errors.append(f"{fn} SVG#{idx}: invalid viewBox '{vb}'")
                continue
            vw, vh = float(parts[2]), float(parts[3])

            local_ids: set[str] = set()
            for el in root.iter():
                eid = el.attrib.get("id")
                if eid:
                    if eid in global_ids:
                        errors.append(f"{fn} SVG#{idx}: duplicate id '{eid}' (also in {global_ids[eid]})")
                    global_ids[eid] = f"{fn}#{idx}"
                    local_ids.add(eid)

            for el in root.iter():
                for _, val in el.attrib.items():
                    for ref in re.findall(r"url\(#([^)]+)\)", val):
                        if ref not in local_ids:
                            errors.append(f"{fn} SVG#{idx}: broken url(#{ref})")
                tag = el.tag.split("}")[-1]
                if tag == "text":
                    txt = "".join(el.itertext()).strip()
                    if not args.allow_exclamation and "!" in txt:
                        warnings.append(f"{fn} SVG#{idx}: exclamation mark in text: {txt!r}")
                    fw = int(el.attrib.get("font-weight", "400"))
                    if fw > 600:
                        warnings.append(f"{fn} SVG#{idx}: font-weight {fw} > 600 on {txt!r}")
                    fs = float(el.attrib.get("font-size", "12"))
                    x = float(el.attrib.get("x", "0"))
                    y = float(el.attrib.get("y", "0"))
                    anchor = el.attrib.get("text-anchor", "start")
                    # Proportional average estimate (~0.50em for sans, ~0.58em for mono)
                    factor = 0.58 if "Mono" in el.attrib.get("font-family", "") else 0.50
                    est_w = len(txt) * fs * factor
                    x0, x1 = (
                        (x - est_w / 2, x + est_w / 2)
                        if anchor == "middle"
                        else ((x - est_w, x) if anchor == "end" else (x, x + est_w))
                    )
                    if x0 < 0 or x1 > vw or y < 0 or y > vh:
                        warnings.append(
                            f"{fn} SVG#{idx}: text near/past edge [{x0:.0f}..{x1:.0f}] y={y:.0f} "
                            f"(vb {vw:.0f}x{vh:.0f}): {txt!r}"
                        )

    print(f"Checked {len(md_files)} notes, {len(items)} SVGs, {len(global_ids)} unique IDs.")
    print(f"Errors: {len(errors)} | Warnings: {len(warnings)}")
    for e in errors:
        print("  ERROR:", e)
    for w in warnings:
        print("  WARN: ", w)

    if args.render and items:
        edge = find_edge()
        if not edge:
            print("Microsoft Edge not found; skipping PNG render.", file=sys.stderr)
        else:
            render_sheets(items, os.path.abspath(args.render), edge)

    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
