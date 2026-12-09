"""Archive-only intake of previously recovered Fysen packages. Never activates images."""
import hashlib
import io
import json
import re
import stat
import zipfile
from pathlib import Path
from PIL import Image

INTAKE = Path("intake/fysen-library-20261209")
TARGET = Path("assets/fysen-image-candidates/library-recovery-20261209")
MANIFEST = json.loads((INTAKE / "expected-packages.json").read_text())
def digest(data):
    return hashlib.sha256(data).hexdigest()

expected = {r["name"] for r in MANIFEST["packages"]}
PARTS = INTAKE / "parts"
part_dirs = {p.name for p in PARTS.iterdir() if p.is_dir()} if PARTS.exists() else set()
direct = {p.name for p in INTAKE.glob("*.zip")}
assert (part_dirs | direct) <= expected, f"Unexpected packages: {sorted((part_dirs | direct)-expected)}"
assert not (part_dirs & direct), "Ambiguous direct and chunked package"
present = part_dirs | direct

def package_bytes(name):
    if name in direct:
        return (INTAKE / name).read_bytes()
    paths = sorted((PARTS / name).iterdir())
    assert paths and [p.name for p in paths] == [f"{i:03d}.part" for i in range(len(paths))]
    assert all(p.is_file() and not p.is_symlink() for p in paths)
    assert all(p.stat().st_size == 786432 for p in paths[:-1])
    assert 0 < paths[-1].stat().st_size <= 786432
    return b"".join(p.read_bytes() for p in paths)

for record in MANIFEST["packages"]:
    if record["name"] in present:
        data = package_bytes(record["name"])
        assert len(data) == record["size"] and digest(data) == record["sha256"], f"Incorrect package: {record['name']}"
missing = expected - present
if missing:
    print(f"Upload progress: {len(present)}/{len(expected)} verified packages; no files imported yet.")
    print("Missing: " + ", ".join(sorted(missing)))
    raise SystemExit(0)
validated = {}
evidence = []
for record in MANIFEST["packages"]:
    package = INTAKE / record["name"]
    raw = package_bytes(record['name'])
    assert len(raw) == record["size"] and digest(raw) == record["sha256"], f"Incorrect package: {package.name}"
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        members = archive.infolist()
        assert len(members) <= 40
        assert sum(m.file_size for m in members) <= 30_000_000
        assert len({m.filename for m in members}) == len(members)
        review = archive.read("review.json")
        declared_hashes = set(re.findall(r"\b[0-9a-f]{64}\b", review.decode("utf-8")))
        count = 0
        for member in members:
            name = member.filename
            assert re.fullmatch(r"(?:[a-z0-9-]+/)?[a-z0-9-]+\.(?:png|avif|jpg|json)", name), f"Unsafe or unexpected path: {name}"
            assert not stat.S_ISLNK(member.external_attr >> 16)
            data = archive.read(member)
            if name.endswith((".png", ".avif")):
                assert digest(data) in declared_hashes, f"Unrecorded image: {name}"
                with Image.open(io.BytesIO(data)) as im:
                    im.load()
                    assert im.format == ("PNG" if name.endswith(".png") else "AVIF")
                    if name.endswith(".avif"):
                        size = 512 if "512" in name else 1254
                        assert im.size == (size,size)
                        assert im.mode == "RGBA" and im.getchannel("A").getextrema() == (0,255)
                count += 1
                evidence.append({"package":package.name,"file":name,"sha256":digest(data)})
            elif name not in ("review.json","preview.jpg"):
                raise ValueError(f"Unexpected metadata file: {name}")
            destination = TARGET / package.stem / name
            assert destination not in validated
            validated[destination] = data
        assert count == record["imageFiles"], package.name
assert len(evidence) == 147
for destination,data in validated.items():
    if destination.exists():
        assert destination.read_bytes() == data, f"Refusing overwrite: {destination}"
for destination,data in validated.items():
    destination.parent.mkdir(parents=True,exist_ok=True)
    destination.write_bytes(data)
report = TARGET / "intake-report.json"
report.write_text(json.dumps({"imageFiles":len(evidence),"packages":11,"activated":False,"records":evidence},indent=2)+"\n")
print(f"Verified and archived {len(evidence)} image files. No activation.")
