"""Behavioral checks for the distributable Python helpers."""
import importlib.util
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "web-presentation"
spec = importlib.util.spec_from_file_location("audit_deck", SKILL / "scripts" / "audit_deck.py")
audit_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit_module)


class ToolTests(unittest.TestCase):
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
