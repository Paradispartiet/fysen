"""Read-only candidate proof for the recovered Matlyst dishes. Never activates files."""
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw

root = Path("assets/fysen-dish-originals")
archive = Path("assets/fysen-image-candidates")
manifest = json.loads(Path("apps/web/public/dish-images/manifest.json").read_text())
review = json.loads(Path("docs/fysen-image-reviews/five-recovered-originals-20261209.json").read_text())
recovery = json.loads((archive / "recovery-20261208.json").read_text())["records"]
active = {v for row in manifest["images"] for v in (row["id"], row.get("catalogId")) if v}
out = Path("recovered-image-proof")
out.mkdir(exist_ok=True)
report = {"manifest_count": len(manifest["images"]), "activation": False, "large_view_approval": False, "records": []}
def hash_file(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()
def read_verified(p, expected):
    assert hash_file(p) == expected, f"Source hash mismatch: {p}"
    with Image.open(p) as image:
        image.load()
        return image.convert("RGBA")
def stats(im):
    alpha = im.getchannel("A")
    return {"dimensions": list(im.size), "alpha_extrema": list(alpha.getextrema()), "alpha_bounds": alpha.getbbox()}
def preview(im, name):
    for color in ("black", "white"):
        bg = Image.new("RGBA", im.size, color)
        bg.alpha_composite(im)
        bg.thumbnail((900, 900), Image.Resampling.LANCZOS)
        bg.convert("RGB").save(out / f"{name}-{color}.jpg", quality=94)
def save_candidate(im, path, expected_size):
    im.save(path, format="AVIF", quality=90, speed=6)
    with Image.open(path) as decoded:
        decoded.load()
        assert decoded.size == expected_size and decoded.format == "AVIF"
        a = decoded.convert("RGBA").getchannel("A")
        assert a.getextrema() == (0, 255)
        assert all(a.getpixel(p) == 0 for p in [(0,0),(a.width-1,0),(0,a.height-1),(a.width-1,a.height-1)])
        return {"file": path.name, "sha256": hash_file(path), **stats(decoded.convert("RGBA"))}

assert "pozole" in active, "Reconcile inventory before changing Pozole"
for row in review["records"]:
    dish = row["id"]
    im = read_verified(root / f"{dish}.png", row["sha256"])
    assert im.size == (row["width"], row["height"])
    preview(im, dish + "-original")
    result = {"id": dish, "already_active": dish in active, "source_sha256": row["sha256"], "source": stats(im), "visual_approval": False}
    if dish == "shawarma" and dish not in active:
        # Existing alpha only. No new mask, no cropping of source, no upscaling.
        a = im.getchannel("A")
        assert a.getextrema() == (0, 255), "Shawarma requires genuine source transparency"
        master = out / "shawarma-master-1254.avif"
        result["master"] = save_candidate(im, master, im.size)
        thumb = Image.new("RGBA", (512, 512))
        resized = ImageOps.contain(im, (480, 480), Image.Resampling.LANCZOS)
        thumb.paste(resized, ((512-resized.width)//2, (512-resized.height)//2))
        result["thumbnail"] = save_candidate(thumb, out / "shawarma-thumb-512.avif", (512, 512))
        preview(thumb, "shawarma-thumbnail")
        result["status"] = "candidate only; inspect decoded edges"
    else:
        result["status"] = "preserve existing active slot" if dish in active else "mask required; no derivative generated"
    report["records"].append(result)
for dish in ("fish-taco", "amatriciana", "saltimbocca", "quesadilla"):
    rows = [x for x in recovery if x["id"] == dish]
    assert len(rows) == 3
    result = {"id": dish, "already_active": dish in active, "visual_approval": False, "files": []}
    for row in rows:
        p = Path(row["path"])
        im = read_verified(p, row["sha256"])
        assert p.stat().st_size == row["size"]
        if "thumb" in row["file"]:
            assert im.size == (512, 512)
        if "master" in row["file"]:
            assert im.size == (1254, 1254)
        preview(im, row["file"].rsplit(".", 1)[0])
        result["files"].append({"path": str(p), "sha256": row["sha256"], **stats(im)})
    result["status"] = "archived; review alpha and edges before activation"
    report["records"].append(result)
(out / "report.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
