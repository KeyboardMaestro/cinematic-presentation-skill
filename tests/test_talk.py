"""Exercise the same documented plan the agent uses, with no network access."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SKILL = Path(__file__).resolve().parents[1] / "skills" / "cinematic-presentation"
SCRIPTS = SKILL / "scripts"
sys.path.insert(0, str(SCRIPTS))
import build_cover
import build_talk


class TalkTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.deck = self.root / "my talk"
        guide = (SKILL / "references/intake.md").read_text(encoding="utf-8")
        self.plan = json.loads(guide.split("```json")[1].split("```")[0])

    def test_source_script_and_title_are_synchronized(self):
        self.plan["slides"][1]["source"] = "survey.csv · B2:B9 & paper.pdf p. 3"
        self.plan["slides"][1]["speech"] = "<script>example</script>"
        self.plan["title"] = 'A "title" <example>'
        result = build_talk.create(self.plan, self.deck, None)
        self.assertEqual(result, {"slides": 3, "planned_seconds": 53, "errors": []})
        html = (self.deck / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("<script>example", html)
        self.assertNotIn("한 가지 <em>생각", html)
        self.assertNotIn("media/cover", html)
        self.assertFalse((self.deck / "media").exists())
        self.assertEqual(json.loads((self.deck / "package.json").read_text())["name"], "cinematic-presentation")
        self.assertTrue((self.deck / "app/page.jsx").exists())
        self.assertIn("output: 'export'", (self.deck / "next.config.mjs").read_text())
        self.assertIn("survey.csv", html)
        self.assertIn("paper.pdf p. 3", (self.deck / "CONTENT.md").read_text(encoding="utf-8"))
        self.assertIn("&lt;script&gt;", (self.deck / "SCRIPT.md").read_text(encoding="utf-8"))
        with self.assertRaisesRegex(ValueError, "destination"):
            build_talk.create(self.plan, self.deck, None)

    def test_rejects_invalid_brief_without_partial_output(self):
        for update in ({"limit": 45}, {"topics": ["one"]}, {"title": ""}, {"slides": []}):
            with self.subTest(update=update), self.assertRaises(ValueError):
                build_talk.create({**self.plan, **update}, self.deck, None)
            self.assertFalse(self.deck.exists())
        del self.plan["slides"][1]["source"]
        with self.assertRaisesRegex(ValueError, "source"):
            build_talk.create(self.plan, self.deck, None)

    def test_poster_and_flow(self):
        slide = self.plan["slides"][1]
        slide.update(layout="flow")
        slide["points"].append({"label": "점검", "text": "다시 확인"})
        art = self.root / "photo.jpg"
        art.write_bytes((SKILL / "assets/starter/media/cover.jpg").read_bytes())
        build_talk.create(self.plan, self.deck, art, poster_only=True)
        html = (self.deck / "index.html").read_text(encoding="utf-8")
        self.assertIn('class="pipeline"', html)
        self.assertIn('media/cover.jpg', html)
        self.assertNotIn('cover.mp4', html)

    def test_short_video_loops_silently_with_poster(self):
        binary = build_cover.encoder()
        if not binary:
            self.skipTest("FFmpeg unavailable")
        clip = self.root / "input clip.mp4"
        subprocess.run([binary, "-loglevel", "error", "-f", "lavfi", "-i",
                        "testsrc2=size=320x180:rate=24", "-f", "lavfi", "-i",
                        "sine=frequency=440", "-t", "1", "-c:v", "libx264", str(clip)], check=True)
        build_talk.create(self.plan, self.deck, clip)
        self.assertGreater((self.deck / "media/cover.jpg").stat().st_size, 0)
        movie = self.deck / "media/cover.mp4"
        probe = subprocess.run([binary, "-hide_banner", "-i", str(movie),
                                "-progress", "pipe:1", "-f", "null", "-"],
                               capture_output=True, text=True, check=True)
        self.assertIn("frame=240", probe.stdout)
        self.assertNotIn("Audio:", probe.stderr)
        self.assertIn("1280x720", probe.stderr)
        self.assertIn("00:00:08.00", probe.stderr)
