"""Tests for runbook.maker's command line, user lookup and Datadog notebook export.

Everything external is faked: the terminal (``input``), the password database, and the
Datadog API (a stand-in ``requests`` and ``lib``), so nothing touches the network.
"""

import sys
import types
from collections import namedtuple

import pytest

from runbook import maker
from runbook.maker import create_datadog_notebook, get_current_user, main

PwEntry = namedtuple("PwEntry", "pw_name pw_gecos")


# ---------------------------------------------------------------------------
# get_current_user
# ---------------------------------------------------------------------------

class TestGetCurrentUserLookup:
    def test_uses_full_name_from_gecos(self, monkeypatch):
        import pwd
        monkeypatch.setattr(pwd, "getpwuid", lambda uid: PwEntry("jdoe", "Jane Doe,Room 1,555"))
        assert get_current_user() == "Jane Doe"

    def test_falls_back_to_login_name_when_gecos_empty(self, monkeypatch):
        import pwd
        monkeypatch.setattr(pwd, "getpwuid", lambda uid: PwEntry("jdoe", ""))
        assert get_current_user() == "jdoe"

    def test_falls_back_to_username_then_unknown(self, monkeypatch):
        import pwd

        def missing(uid):
            raise KeyError(uid)

        monkeypatch.setattr(pwd, "getpwuid", missing)
        monkeypatch.delenv("USER", raising=False)
        monkeypatch.setenv("USERNAME", "winuser")
        assert get_current_user() == "winuser"
        monkeypatch.delenv("USERNAME")
        assert get_current_user() == "Unknown"


# ---------------------------------------------------------------------------
# Datadog notebook export
# ---------------------------------------------------------------------------

class FakeResponse:
    def __init__(self, ok, status_code=200, payload=None, text=""):
        self.ok = ok
        self.status_code = status_code
        self._payload = payload or {}
        self.text = text

    def json(self):
        return self._payload


@pytest.fixture
def fake_datadog(monkeypatch):
    """Install stand-ins for ``requests`` and the ``lib`` helper the exporter imports."""
    calls = []
    state = {"response": FakeResponse(True, payload={"data": {"id": 4242}})}

    requests_mod = types.ModuleType("requests")

    def post(url, headers=None, json=None):
        calls.append({"url": url, "headers": headers, "json": json})
        return state["response"]

    requests_mod.post = post

    lib_mod = types.ModuleType("lib")
    lib_mod.get_dd_env_vars = lambda: {"api_host": "https://api.example.test", "site": "example.test"}
    lib_mod.create_request_headers = lambda env: {"DD-API-KEY": "fake-key", "host": env["api_host"]}

    monkeypatch.setitem(sys.modules, "requests", requests_mod)
    monkeypatch.setitem(sys.modules, "lib", lib_mod)
    # The exporter adds its parent directory to sys.path; keep that out of other tests.
    monkeypatch.setattr(sys, "path", list(sys.path))
    return calls, state


class TestCreateDatadogNotebook:
    def test_posts_cells_and_returns_app_url(self, fake_datadog):
        calls, _ = fake_datadog
        cells = [{"type": "notebook_cells", "attributes": {"definition": {"text": "hi", "type": "markdown"}}}]

        url = create_datadog_notebook("Payment Outage", cells)

        assert url == "https://app.example.test/notebook/4242"
        assert len(calls) == 1
        assert calls[0]["url"] == "https://api.example.test/api/v1/notebooks"
        assert calls[0]["headers"]["DD-API-KEY"] == "fake-key"
        attrs = calls[0]["json"]["data"]["attributes"]
        assert calls[0]["json"]["data"]["type"] == "notebooks"
        assert attrs["cells"] == cells
        assert attrs["name"] == "Payment Outage"
        assert attrs["metadata"] == {"type": "runbook"}
        assert attrs["status"] == "published"

    def test_truncates_long_titles_to_80_characters(self, fake_datadog):
        calls, _ = fake_datadog
        create_datadog_notebook("x" * 200, [])
        assert calls[0]["json"]["data"]["attributes"]["name"] == "x" * 80

    def test_missing_id_gives_empty_notebook_path(self, fake_datadog):
        _, state = fake_datadog
        state["response"] = FakeResponse(True, payload={})
        assert create_datadog_notebook("t", []) == "https://app.example.test/notebook/"

    def test_api_error_exits_with_message(self, fake_datadog, capsys):
        _, state = fake_datadog
        state["response"] = FakeResponse(False, status_code=403, text="Forbidden")
        with pytest.raises(SystemExit) as exc:
            create_datadog_notebook("t", [])
        assert exc.value.code == 1
        assert "403 Forbidden" in capsys.readouterr().err


# ---------------------------------------------------------------------------
# main (the runbook-maker command)
# ---------------------------------------------------------------------------

def run_main(monkeypatch, argv, answers=()):
    """Run ``main`` with the given arguments and queued answers to ``input``."""
    prompts = []
    queue = list(answers)

    def fake_input(prompt=""):
        prompts.append(prompt)
        if not queue:
            raise AssertionError(f"unexpected prompt: {prompt!r}")
        return queue.pop(0)

    monkeypatch.setattr(sys, "argv", ["runbook-maker", *argv])
    monkeypatch.setattr("builtins.input", fake_input)
    main()
    return prompts


class TestMain:
    def test_non_interactive_with_all_flags(self, tmp_path, monkeypatch, capsys):
        out = tmp_path / "nested" / "dir"
        prompts = run_main(monkeypatch, ["-o", str(out), "-a", "Ada", "-t", "DB Outage", "-f", "db"])

        assert prompts == []
        written = out / "db.md"
        assert written.exists()
        text = written.read_text(encoding="utf-8")
        assert "DB Outage" in text
        assert "Ada" in text
        stdout = capsys.readouterr().out
        assert f"Created: {written}" in stdout
        assert "Author:  Ada" in stdout

    def test_prompts_for_title_and_suggests_a_filename(self, tmp_path, monkeypatch):
        prompts = run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"], ["Cache Stampede!", ""])

        assert prompts[0] == "Enter runbook title: "
        assert "[runbook-cache-stampede.md]" in prompts[1]
        assert (tmp_path / "runbook-cache-stampede.md").exists()

    def test_typed_filename_is_used(self, tmp_path, monkeypatch):
        run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada", "-t", "T"], ["custom"])
        assert (tmp_path / "custom.md").exists()

    def test_empty_title_is_an_error(self, tmp_path, monkeypatch, capsys):
        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada"], ["   "])
        assert exc.value.code == 1
        assert "Title cannot be empty" in capsys.readouterr().err
        assert list(tmp_path.iterdir()) == []

    def test_existing_file_kept_unless_confirmed(self, tmp_path, monkeypatch, capsys):
        existing = tmp_path / "rb.md"
        existing.write_text("keep me", encoding="utf-8")

        with pytest.raises(SystemExit) as exc:
            run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada", "-t", "T", "-f", "rb"], ["n"])
        assert exc.value.code == 0
        assert "Aborted." in capsys.readouterr().out
        assert existing.read_text(encoding="utf-8") == "keep me"

    def test_existing_file_overwritten_when_confirmed(self, tmp_path, monkeypatch):
        existing = tmp_path / "rb.md"
        existing.write_text("old", encoding="utf-8")
        run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada", "-t", "T", "-f", "rb.md"], ["Y"])
        assert existing.read_text(encoding="utf-8").startswith("---")

    def test_author_defaults_to_current_user(self, tmp_path, monkeypatch, capsys):
        monkeypatch.setattr(maker, "get_current_user", lambda: "Synthetic User")
        run_main(monkeypatch, ["-o", str(tmp_path), "-t", "T", "-f", "rb"])
        assert "Author:  Synthetic User" in capsys.readouterr().out

    def test_datadog_flag_exports_the_written_runbook(self, tmp_path, monkeypatch, capsys):
        seen = {}

        def fake_create(title, cells):
            seen["title"] = title
            seen["cells"] = cells
            return "https://app.example.test/notebook/1"

        monkeypatch.setattr(maker, "create_datadog_notebook", fake_create)
        run_main(monkeypatch, ["-o", str(tmp_path), "-a", "Ada", "-t", "T", "-f", "rb", "--datadog"])

        written = (tmp_path / "rb.md").read_text(encoding="utf-8")
        assert seen["title"] == "T"
        assert seen["cells"] == maker.split_template_into_cells(written)
        assert "Datadog notebook created: https://app.example.test/notebook/1" in capsys.readouterr().out
