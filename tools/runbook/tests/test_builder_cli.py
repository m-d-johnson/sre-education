"""Tests for runbook.builder's interactive flow, with InquirerPy replaced by a scripted fake."""

import sys

import pytest

from runbook import builder
from runbook.builder import discover_sections, display_summary, main, select_sections, write_runbook


class _Prompt:
    def __init__(self, answer):
        self._answer = answer

    def execute(self):
        return self._answer


class FakeInquirer:
    """Answers each kind of prompt from its own queue and records what was asked."""

    def __init__(self, text=(), checkbox=(), confirm=()):
        self.answers = {"text": list(text), "checkbox": list(checkbox), "confirm": list(confirm)}
        self.asked = []

    def _next(self, kind, kwargs):
        self.asked.append((kind, kwargs))
        if not self.answers[kind]:
            raise AssertionError(f"unexpected {kind} prompt: {kwargs.get('message')}")
        return _Prompt(self.answers[kind].pop(0))

    def text(self, **kwargs):
        return self._next("text", kwargs)

    def checkbox(self, **kwargs):
        return self._next("checkbox", kwargs)

    def confirm(self, **kwargs):
        return self._next("confirm", kwargs)


@pytest.fixture
def tty(monkeypatch):
    monkeypatch.setattr(sys.stdin, "isatty", lambda: True, raising=False)


def use(monkeypatch, fake):
    monkeypatch.setattr(builder, "inquirer", fake)
    return fake


# ---------------------------------------------------------------------------
# select_sections / display_summary
# ---------------------------------------------------------------------------

class TestSelectSections:
    def test_offers_every_section_enabled_by_default(self, monkeypatch):
        fake = use(monkeypatch, FakeInquirer(checkbox=[[0, 2]]))
        sections = discover_sections()

        assert select_sections(sections) == [0, 2]

        kind, kwargs = fake.asked[0]
        assert kind == "checkbox"
        assert [c["name"] for c in kwargs["choices"]] == [h for _, h in sections]
        assert [c["value"] for c in kwargs["choices"]] == list(range(len(sections)))
        assert all(c["enabled"] for c in kwargs["choices"])


class TestDisplaySummary:
    def test_lists_selected_and_unselected_sections(self, monkeypatch, capsys):
        use(monkeypatch, FakeInquirer(confirm=[False]))
        sections = [(None, "Alpha"), (None, "Beta"), (None, "Gamma")]

        assert display_summary("My Title", "rb.md", sections, [0, 2]) is False

        out = capsys.readouterr().out
        assert "My Title" in out
        assert "rb.md" in out
        assert "2 of 3 optional sections" in out
        lines = {line.strip() for line in out.splitlines()}
        assert any(l.endswith("Alpha") and "✔" in l for l in lines)
        assert any(l.endswith("Gamma") and "✔" in l for l in lines)
        assert any("Beta" in l and "–" in l and "✔" not in l for l in lines)


# ---------------------------------------------------------------------------
# write_runbook
# ---------------------------------------------------------------------------

class TestWriteRunbook:
    def test_adds_extension_and_creates_directories(self, tmp_path, monkeypatch):
        use(monkeypatch, FakeInquirer())
        path = write_runbook("body", tmp_path / "a" / "b", "rb")
        assert path == tmp_path / "a" / "b" / "rb.md"
        assert path.read_text(encoding="utf-8") == "body"

    def test_declining_overwrite_keeps_file(self, tmp_path, monkeypatch, capsys):
        fake = use(monkeypatch, FakeInquirer(confirm=[False]))
        (tmp_path / "rb.md").write_text("old", encoding="utf-8")

        assert write_runbook("new", str(tmp_path), "rb.md") is None
        assert (tmp_path / "rb.md").read_text(encoding="utf-8") == "old"
        assert fake.asked[0][1]["default"] is False
        assert "Aborted." in capsys.readouterr().out

    def test_confirming_overwrite_replaces_file(self, tmp_path, monkeypatch):
        use(monkeypatch, FakeInquirer(confirm=[True]))
        (tmp_path / "rb.md").write_text("old", encoding="utf-8")
        assert write_runbook("new", tmp_path, "rb.md") == tmp_path / "rb.md"
        assert (tmp_path / "rb.md").read_text(encoding="utf-8") == "new"


# ---------------------------------------------------------------------------
# main (the runbook-builder command)
# ---------------------------------------------------------------------------

def run_main(monkeypatch, argv):
    monkeypatch.setattr(sys, "argv", ["runbook-builder", *argv])
    main()


class TestMain:
    def test_refuses_without_a_terminal(self, monkeypatch, capsys):
        monkeypatch.setattr(sys.stdin, "isatty", lambda: False, raising=False)
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, [])
        assert exc.value.code == 1
        assert "requires an interactive terminal" in capsys.readouterr().err

    def test_writes_runbook_with_selected_sections(self, tmp_path, monkeypatch, tty, capsys):
        sections = discover_sections()
        fake = use(monkeypatch, FakeInquirer(
            text=["Queue Backlog", "rb-queue.md"],
            checkbox=[[0, 1]],
            confirm=[True],
        ))

        run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"])

        # The filename prompt suggests one derived from the title.
        assert fake.asked[1][1]["default"] == "runbook-queue-backlog.md"
        content = (tmp_path / "rb-queue.md").read_text(encoding="utf-8")
        assert "Queue Backlog" in content
        assert "Ada" in content
        assert f"## {sections[0][1]}" in content
        assert f"## {sections[1][1]}" in content
        assert f"## {sections[2][1]}" not in content
        out = capsys.readouterr().out
        assert "[PASS]" in out
        assert "Sections: 2 optional sections included" in out

    def test_cancelled_selection_exits_cleanly(self, tmp_path, monkeypatch, tty, capsys):
        use(monkeypatch, FakeInquirer(text=["T", "rb.md"], checkbox=[None]))
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"])
        assert exc.value.code == 0
        assert "Cancelled." in capsys.readouterr().out
        assert list(tmp_path.iterdir()) == []

    def test_declined_summary_exits_cleanly(self, tmp_path, monkeypatch, tty):
        use(monkeypatch, FakeInquirer(text=["T", "rb.md"], checkbox=[[0]], confirm=[False]))
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"])
        assert exc.value.code == 0
        assert list(tmp_path.iterdir()) == []

    def test_no_sections_is_an_error(self, tmp_path, monkeypatch, tty, capsys):
        use(monkeypatch, FakeInquirer(text=["T", "rb.md"]))
        monkeypatch.setattr(builder, "discover_sections", lambda: [])
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"])
        assert exc.value.code == 1
        assert "No optional sections found" in capsys.readouterr().out

    def test_failed_validation_writes_nothing(self, tmp_path, monkeypatch, tty, capsys):
        use(monkeypatch, FakeInquirer(text=["T", "rb.md"], checkbox=[[0]], confirm=[True]))
        monkeypatch.setattr(builder, "format_runbook", lambda template, title, author: "no frontmatter")
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"])
        assert exc.value.code == 1
        out = capsys.readouterr().out
        assert "[FAIL]" in out
        assert "Runbook was not written" in out
        assert list(tmp_path.iterdir()) == []

    def test_declined_overwrite_exits_cleanly(self, tmp_path, monkeypatch, tty):
        (tmp_path / "rb.md").write_text("old", encoding="utf-8")
        use(monkeypatch, FakeInquirer(text=["T", "rb.md"], checkbox=[[0]], confirm=[True, False]))
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"])
        assert exc.value.code == 0
        assert (tmp_path / "rb.md").read_text(encoding="utf-8") == "old"

    def test_author_defaults_to_current_user(self, tmp_path, monkeypatch, tty, capsys):
        monkeypatch.setattr(builder, "get_current_user", lambda: "Synthetic User")
        use(monkeypatch, FakeInquirer(text=["T", "rb.md"], checkbox=[[]], confirm=[True]))
        run_main(monkeypatch, ["-o", str(tmp_path)])
        assert "Author:  Synthetic User" in capsys.readouterr().out
        assert "_No optional sections selected._" in (tmp_path / "rb.md").read_text(encoding="utf-8")
