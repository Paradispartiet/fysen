import hashlib
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from PIL import Image

SCRIPT = Path(__file__).resolve().parents[1] / "scripts/stage-reviewed-restaurant-photo.py"
spec = importlib.util.spec_from_file_location("photo_stage", SCRIPT)
staging = importlib.util.module_from_spec(spec)
spec.loader.exec_module(staging)

class PhotoStageTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.slug = "test-restaurant-oslo"
        self.catalog = self.root / "apps/menu-worker/catalog" / (self.slug + ".json")
        self.catalog.parent.mkdir(parents=True)
        self.review = self.root / "review.json"
        self.public = self.root / "apps/web/public"
        self.public.mkdir(parents=True)
        self.out = self.root / "staged"
        self.jpg = self.root / "original.jpg"
        Image.new("RGB", (32, 24), "white").save(self.jpg, "JPEG")
        self.row = {"slug": self.slug, "name": "Test", "catalogAddress": "Test gate 1", "license": "https://creativecommons.org/licenses/by-sa/4.0/", "originalUrl": "https://upload.wikimedia.org/test.jpg", "width": 32, "height": 24, "author": "Test", "date": "2020-01-01", "status": staging.READY}
        self.catalog.write_text(json.dumps({"restaurant": {"slug": self.slug, "name": "Test", "address": "Test gate 1"}}))
        self.write_review()
        p = patch.multiple(staging, ROOT=self.root, REVIEW=self.review)
        p.start()
        self.addCleanup(p.stop)

    def write_review(self):
        self.review.write_text(json.dumps({"photos": [self.row]}))

    def run_stage(self):
        return staging.stage(self.slug, self.out, self.jpg)

    def test_original_and_metadata(self):
        meta = self.run_stage()
        dest = self.out / self.slug
        self.assertEqual((dest / "exterior.jpg").read_bytes(), self.jpg.read_bytes())
        self.assertEqual(meta["sha256"], hashlib.sha256(self.jpg.read_bytes()).hexdigest())
        self.assertEqual(json.loads((dest / "photo-source.json").read_text()), meta)
        self.assertIn("not independently verified", meta["input"])

    def test_held_photo(self):
        self.row["status"] = "hold"
        self.write_review()
        with self.assertRaisesRegex(ValueError, "not approved"):
            self.run_stage()
        self.assertFalse(self.out.exists())

    def test_wrong_address(self):
        self.row["catalogAddress"] = "Wrong street"
        self.write_review()
        with self.assertRaisesRegex(ValueError, "identity"):
            self.run_stage()

    def test_wrong_format(self):
        Image.new("RGB", (32, 24)).save(self.jpg, "PNG")
        with self.assertRaisesRegex(ValueError, "format"):
            self.run_stage()

    def test_wrong_resolution(self):
        self.row["width"] = 33
        self.write_review()
        with self.assertRaisesRegex(ValueError, "resolution"):
            self.run_stage()

    def test_checksum_mismatch(self):
        self.row["sha256"] = "0" * 64
        self.write_review()
        with self.assertRaisesRegex(ValueError, "checksum"):
            self.run_stage()

    def test_public_destination(self):
        with self.assertRaisesRegex(ValueError, "public assets"):
            staging.stage(self.slug, self.public, self.jpg)
        self.assertFalse((self.public / self.slug).exists())

    def test_symlink_into_public(self):
        self.out.mkdir()
        (self.out / self.slug).symlink_to(self.public / self.slug)
        with self.assertRaisesRegex(ValueError, "public assets"):
            self.run_stage()
        self.assertFalse((self.public / self.slug).exists())

    def test_invalid_slug(self):
        with self.assertRaisesRegex(ValueError, "slug"):
            staging.stage("../bad", self.out, self.jpg)

    def test_no_overwrite(self):
        self.run_stage()
        with self.assertRaises(FileExistsError):
            self.run_stage()

    def test_invalid_source(self):
        self.row["originalUrl"] = "https://example.org/test.jpg"
        self.write_review()
        with self.assertRaisesRegex(ValueError, "source"):
            self.run_stage()

    def test_cleanup_after_failed_write(self):
        write = Path.write_text
        def fail_metadata(path, *args, **kwargs):
            if path.name == "photo-source.json":
                raise OSError("test write failure")
            return write(path, *args, **kwargs)
        with patch.object(Path, "write_text", fail_metadata):
            with self.assertRaisesRegex(OSError, "test write failure"):
                self.run_stage()
        self.assertFalse((self.out / self.slug).exists())

if __name__ == "__main__":
    unittest.main()
