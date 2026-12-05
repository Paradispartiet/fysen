#!/usr/bin/env python3
"""Stage a visually reviewed Commons original outside public assets; never activate it."""
import argparse
import hashlib
import io
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
REVIEW = ROOT / "docs/restaurant-photo-commons-review-20261205.json"
MAX_BYTES = 25 * 1024 * 1024
READY = "source and motif verified; original byte import and checksum pending"

def stage(slug, output, source_file=None):
    if not isinstance(slug, str) or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        raise ValueError("Invalid restaurant slug")
    review = json.loads(REVIEW.read_text(encoding="utf-8"))
    matches = [r for r in review["photos"] if r.get("slug") == slug]
    if len(matches) != 1 or matches[0]["status"] != READY:
        raise ValueError("Photo is not approved for staging")
    row = matches[0]
    catalog = json.loads((ROOT / "apps/menu-worker/catalog" / (slug + ".json")).read_text(encoding="utf-8"))["restaurant"]
    if (catalog["slug"], catalog["name"], catalog["address"]) != (slug, row["name"], row["catalogAddress"]):
        raise ValueError("Catalog identity has changed")
    if row["license"] != "https://creativecommons.org/licenses/by-sa/4.0/":
        raise ValueError("Unexpected license")
    url = urlsplit(row["originalUrl"])
    if url.scheme != "https" or url.hostname != "upload.wikimedia.org":
        raise ValueError("Unexpected original source")
    dest = (output.resolve() / slug).resolve()
    public = (ROOT / "apps/web/public").resolve()
    if dest == public or public in dest.parents:
        raise ValueError("Staging must not write public assets")
    if dest.exists():
        raise FileExistsError("Staging destination already exists")
    if source_file:
        with source_file.open("rb") as f:
            data = f.read(MAX_BYTES + 1)
    else:
        req = Request(row["originalUrl"], headers={"User-Agent": "Fysen-restaurant-photo-staging/1.0 (https://github.com/Paradispartiet/fysen)"})
        with urlopen(req, timeout=30) as res:
            if urlsplit(res.geturl()).hostname != "upload.wikimedia.org" or urlsplit(res.geturl()).scheme != "https":
                raise ValueError("Unexpected download redirect")
            data = res.read(MAX_BYTES + 1)
    if not data or len(data) > MAX_BYTES:
        raise ValueError("Invalid original size")
    if row.get("sha256") and hashlib.sha256(data).hexdigest() != row["sha256"]:
        raise ValueError("Original checksum mismatch")
    with Image.open(io.BytesIO(data)) as im:
        if im.format != "JPEG" or im.size != (row["width"], row["height"]):
            raise ValueError("Original format or resolution mismatch")
        im.verify()
    with Image.open(io.BytesIO(data)) as im:
        im.load()
    meta = {**row, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(), "status": "staged; visual and checksum release review required", "input": "local file; provenance not independently verified" if source_file else "Commons original URL"}
    dest.mkdir(parents=True, exist_ok=False)
    try:
        (dest / "exterior.jpg").write_bytes(data)
        (dest / "photo-source.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    except BaseException:
        for name in ("exterior.jpg", "photo-source.json"):
            (dest / name).unlink(missing_ok=True)
        dest.rmdir()
        raise
    return meta

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("slug")
    p.add_argument("output", type=Path)
    p.add_argument("--source-file", type=Path)
    args = p.parse_args()
    print(json.dumps(stage(args.slug, args.output, args.source_file), ensure_ascii=False, indent=2))
