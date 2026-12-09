"""Read-only candidate proof for the recovered Matlyst dishes. Never activates files."""
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFilter, ImageChops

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

def hull(points):
    points = sorted(set(points))
    if len(points) < 3:
        raise ValueError("Insufficient foreground evidence")
    def cross(o, a, b):
        return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
    lower, upper = [], []
    for p in points:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    for p in reversed(points):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]

def mask_proof(im, dish):
    # Candidate silhouettes, not automatic visual approval. Two thresholds expose
    # uncertainty at black plate edges. Never modify the original.
    is_alpha = dish == "cochinita-pibil"
    if is_alpha:
        signal = im.getchannel("A")
        thresholds = (96, 160)
    else:
        r, g, b = im.convert("RGB").split()
        signal = ImageChops.lighter(ImageChops.lighter(r, g), b)
        thresholds = (12, 24)
    signal = signal.filter(ImageFilter.MedianFilter(5))
    variants = []
    for threshold in thresholds:
        evidence = signal.point(lambda v: 255 if v >= threshold else 0)
        points = []
        for y in range(evidence.height):
            bbox = evidence.crop((0, y, evidence.width, y+1)).getbbox()
            if bbox:
                points.extend(((bbox[0], y), (bbox[2]-1, y)))
        polygon = hull(points)
        mask = Image.new("L", im.size)
        ImageDraw.Draw(mask).polygon(polygon, fill=255)
        mask = mask.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.0))
        bounds = mask.getbbox()
        assert bounds and mask.getextrema() == (0,255), f"No usable silhouette: {dish}/{threshold}"
        candidate = im.copy()
        candidate.putalpha(mask)
        # No cropping, no upscaling. Padding is added around the full source.
        size = max(im.size)
        def frame(n, margin):
            fit = min(1, (n-2*margin)/max(candidate.size))
            scaled = candidate.resize(tuple(max(1, round(v*fit)) for v in candidate.size), Image.Resampling.LANCZOS)
            canvas = Image.new("RGBA", (n,n))
            canvas.paste(scaled, ((n-scaled.width)//2,(n-scaled.height)//2))
            return canvas
        master = frame(size, 24)
        thumb = frame(512, 16)
        prefix = f"{dish}-mask-{threshold}"
        master_info = save_candidate(master, out / f"{prefix}-master.avif", master.size)
        thumb_info = save_candidate(thumb, out / f"{prefix}-thumb.avif", thumb.size)
        # Inspect decoded files, not only pre-encode image buffers.
        with Image.open(out / f"{prefix}-master.avif") as decoded:
            preview(decoded.convert("RGBA"), prefix+"-master")
        with Image.open(out / f"{prefix}-thumb.avif") as decoded:
            preview(decoded.convert("RGBA"), prefix+"-thumb")
        variants.append({"threshold":threshold,"signal":"source alpha" if is_alpha else "max RGB",
                         "source_mask_bounds":bounds,
                         "source_edge_touch": bounds[0]==0 or bounds[1]==0 or bounds[2]==im.width or bounds[3]==im.height,
                         "master":master_info,"thumbnail":thumb_info,"visual_approval":False})
    return variants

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
        result["status"] = "preserve existing active slot" if dish in active else "mask candidates only; visual review required"
        if dish in ("pide", "birria", "cochinita-pibil") and dish not in active:
            result["mask_candidates"] = mask_proof(im, dish)
    report["records"].append(result)
for dish in ("fish-taco", "amatriciana", "saltimbocca", "quesadilla", "bulgogi", "japchae"):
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
    result["status"] = "mask candidates only; visual review required"
    if dish not in active:
        original = next(row for row in rows if "original" in row["file"])
        result["mask_candidates"] = mask_proof(read_verified(Path(original["path"]), original["sha256"]), dish)
    report["records"].append(result)
(out / "report.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
