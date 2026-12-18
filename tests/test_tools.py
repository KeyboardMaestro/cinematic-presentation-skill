"""Behavioral checks for the distributable Python helpers."""
import importlib.util
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "cinematic-presentation"
spec = importlib.util.spec_from_file_location("audit_deck", SKILL / "scripts" / "audit_deck.py")
audit_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit_module)
cover_spec = importlib.util.spec_from_file_location("build_cover", SKILL / "scripts" / "build_cover.py")
cover = importlib.util.module_from_spec(cover_spec)
cover_spec.loader.exec_module(cover)


class ToolTests(unittest.TestCase):
    def test_cover_without_encoder_replaces_only_generated_assets(self):
        with tempfile.TemporaryDirectory() as directory:
            deck = Path(directory) / "my talk"
            shutil.copytree(SKILL / "assets" / "starter", deck)
            media = deck / "media"
            source = media / "artwork.svg"
            source.write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"/>')
            with patch.object(cover, "encoder", return_value=None):
                cover.build(deck, source)
            self.assertEqual((media / "cover.svg").read_bytes(), source.read_bytes())
            self.assertFalse((media / "cover.mp4").exists())
            self.assertFalse((media / "cover.jpg").exists())
            self.assertNotIn("data-cover-video", (deck / "index.html").read_text(encoding="utf-8"))
            self.assertEqual(audit_module.audit(deck / "index.html")["errors"], [])

    def test_cover_rejects_unmarked_html_and_preserves_deck_on_render_failure(self):
        with tempfile.TemporaryDirectory() as directory:
            deck = Path(directory) / "deck"
            shutil.copytree(SKILL / "assets" / "starter", deck)
            index = deck / "index.html"
            film = deck / "media" / "cover.mp4"
            source = deck / "original.jpg"
            shutil.copyfile(deck / "media" / "cover.jpg", source)
            original = (index.read_bytes(), film.read_bytes(), source.read_bytes())
            with patch.object(cover, "encoder", return_value="ffmpeg"), \
                    patch.object(cover, "render", side_effect=ValueError("failed")):
                with self.assertRaisesRegex(ValueError, "failed"):
                    cover.build(deck, source)
            self.assertEqual((index.read_bytes(), film.read_bytes(), source.read_bytes()), original)
            film.unlink()
            self.assertTrue(any("cover.mp4" in error for error in audit_module.audit(index)["errors"]))
            index.write_text("<main>Keep</main>")
            with self.assertRaisesRegex(ValueError, "cover-media"):
                cover.build(deck, source, poster_only=True)
            self.assertEqual(index.read_text(), "<main>Keep</main>")

    def test_starter_has_six_slides_and_170_planned_seconds(self):
        result = audit_module.audit(SKILL / "assets" / "starter" / "index.html")
        self.assertEqual(result, {"slides": 6, "planned_seconds": 170.0, "errors": []})

    def test_audit_rejects_missing_files_duplicate_ids_and_invalid_time(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "index.html"
            path.write_text('<section data-slide id="same" data-seconds="NaN"><h2>T</h2>'
                            '<div data-notes>N</div></section><p id="same"></p>'
                            '<img src="missing.png"><a href="#absent">A</a>', encoding="utf-8")
            errors = audit_module.audit(path)["errors"]
            self.assertEqual(len(errors), 4)

    def test_audit_handles_nested_sections_and_encoded_paths(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "index.html"
            (path.parent / "my image.png").touch()
            path.write_text('<section data-slide id="one" data-seconds="12.5"><section><h2>T</h2>'
                            '</section><div data-notes>N</div><img src="my%20image.png"></section>', encoding="utf-8")
            self.assertEqual(audit_module.audit(path)["errors"], [])

    def test_scaffold_copies_portably_and_refuses_overwrite(self):
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "deck with spaces"
            command = [sys.executable, str(SKILL / "scripts" / "scaffold.py"), str(destination)]
            result = subprocess.run(command, capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(audit_module.audit(destination / "index.html")["errors"], [])
            original = (destination / "index.html").read_bytes()
            retry = subprocess.run(command, capture_output=True, text=True)
            self.assertEqual(retry.returncode, 2)
            self.assertEqual((destination / "index.html").read_bytes(), original)


if __name__ == "__main__":
    unittest.main()
