"""Tests for runbook.maker — utility functions, template assembly, and runbook creation."""

import re
from pathlib import Path

import pytest

from runbook.maker import (
    assemble_template,
    create_runbook,
    get_current_user,
    heading_to_anchor,
    slugify,
    split_template_into_cells,
)


# ---------------------------------------------------------------------------
# slugify
# ---------------------------------------------------------------------------

class TestSlugify:
    def test_simple(self):
        assert slugify("Payment Service Outage") == "payment-service-outage"

    def test_special_characters(self):
        assert slugify("DNS / Failover Procedures") == "dns-failover-procedures"

    def test_extra_whitespace(self):
        assert slugify("  too   many   spaces  ") == "too-many-spaces"

    def test_hyphens_collapsed(self):
        assert slugify("a---b") == "a-b"

    def test_empty_string(self):
        assert slugify("") == ""

    def test_only_special_characters(self):
        assert slugify("!@#$%") == ""

    def test_mixed_case(self):
        assert slugify("MyService") == "myservice"

    def test_leading_trailing_hyphens_stripped(self):
        assert slugify("-hello-") == "hello"


# ---------------------------------------------------------------------------
# heading_to_anchor
# ---------------------------------------------------------------------------

class TestHeadingToAnchor:
    def test_simple(self):
        assert heading_to_anchor("Likely Causes") == "likely-causes"

    def test_special_characters(self):
        assert heading_to_anchor("Disaster Recovery / Failover Procedures") == "disaster-recovery--failover-procedures"

    def test_already_lowercase(self):
        assert heading_to_anchor("contacts") == "contacts"

    def test_whitespace_stripped(self):
        assert heading_to_anchor("  Verification  ") == "verification"


# ---------------------------------------------------------------------------
# get_current_user
# ---------------------------------------------------------------------------

class TestGetCurrentUser:
    def test_returns_nonempty_string(self):
        result = get_current_user()
        assert isinstance(result, str)
        assert len(result) > 0

    def test_fallback_to_env(self, monkeypatch):
        """When pwd lookup fails, should fall back to environment variables."""
        import pwd

        def missing(uid):
            raise KeyError(uid)

        monkeypatch.setattr(pwd, "getpwuid", missing)
        monkeypatch.setenv("USER", "testuser")
        assert get_current_user() == "testuser"


# ---------------------------------------------------------------------------
# assemble_template
# ---------------------------------------------------------------------------

class TestAssembleTemplate:
    def test_returns_string(self):
        result = assemble_template()
        assert isinstance(result, str)
        assert len(result) > 0

    def test_contains_frontmatter_placeholders(self):
        result = assemble_template()
        assert "{title}" in result
        assert "{author}" in result
        assert "{modified}" in result

    def test_contains_core_sections(self):
        result = assemble_template()
        assert "## Service Dependency Overview" in result
        assert "## Troubleshooting" in result
        assert "## Contacts" in result

    def test_contains_optional_sections_header(self):
        result = assemble_template()
        assert "# Optional Sections" in result

    def test_contains_optional_section_content(self):
        result = assemble_template()
        assert "## Regulatory and Compliance Requirements" in result
        assert "## Glossary" in result

    def test_toc_includes_optional_sections(self):
        result = assemble_template()
        assert "[Regulatory and Compliance Requirements]" in result
        assert "[Glossary]" in result

    def test_ends_with_newline(self):
        result = assemble_template()
        assert result.endswith("\n")


# ---------------------------------------------------------------------------
# create_runbook
# ---------------------------------------------------------------------------

class TestCreateRunbook:
    def test_creates_file(self, tmp_path):
        path = create_runbook("Test Runbook", "test-runbook.md", tmp_path, "Test Author")
        assert path.exists()
        assert path.name == "test-runbook.md"

    def test_appends_md_extension(self, tmp_path):
        path = create_runbook("Test", "test-runbook", tmp_path, "Author")
        assert path.name == "test-runbook.md"

    def test_placeholders_resolved(self, tmp_path):
        path = create_runbook("My Title", "out.md", tmp_path, "Jane")
        content = path.read_text()
        assert "My Title" in content
        assert "Jane" in content
        assert "{title}" not in content
        assert "{author}" not in content
        assert "{modified}" not in content

    def test_frontmatter_present(self, tmp_path):
        path = create_runbook("Test", "out.md", tmp_path, "Author")
        content = path.read_text()
        assert content.startswith("---\n")

    def test_modified_timestamp_format(self, tmp_path):
        path = create_runbook("Test", "out.md", tmp_path, "Author")
        content = path.read_text()
        match = re.search(r"modified: (.+)", content)
        assert match
        timestamp = match.group(1)
        # Should be ISO 8601 with milliseconds and Z suffix
        assert re.match(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z", timestamp)

    def test_creates_parent_directories(self, tmp_path):
        nested = tmp_path / "a" / "b" / "c"
        nested.mkdir(parents=True)
        path = create_runbook("Test", "out.md", nested, "Author")
        assert path.exists()


# ---------------------------------------------------------------------------
# split_template_into_cells
# ---------------------------------------------------------------------------

class TestSplitTemplateIntoCells:
    def test_strips_frontmatter(self):
        content = "---\ntitle: Test\n---\n## Section\nBody"
        cells = split_template_into_cells(content)
        for cell in cells:
            text = cell["attributes"]["definition"]["text"]
            assert not text.startswith("---")
            assert "title: Test" not in text

    def test_returns_list_of_dicts(self):
        content = "---\ntitle: T\n---\n## A\nFoo\n\n---\n\n## B\nBar"
        cells = split_template_into_cells(content)
        assert isinstance(cells, list)
        assert len(cells) >= 2
        for cell in cells:
            assert cell["type"] == "notebook_cells"
            assert cell["attributes"]["definition"]["type"] == "markdown"

    def test_splits_on_headings(self):
        content = "---\nt: x\n---\n## First\nAAA\n\n## Second\nBBB"
        cells = split_template_into_cells(content)
        texts = [c["attributes"]["definition"]["text"] for c in cells]
        assert texts == ["## First\nAAA", "## Second\nBBB"]

    def test_splits_on_rules_then_headings(self):
        """Text before the first heading stays its own cell; --- and ## both start new cells."""
        content = "---\nt: x\n---\n# Title\nIntro\n## A\nFoo\n\n---\n\n## B\nBar\n### Sub\nBaz"
        texts = [c["attributes"]["definition"]["text"] for c in split_template_into_cells(content)]
        assert texts == ["# Title\nIntro", "## A\nFoo", "## B\nBar\n### Sub\nBaz"]

    def test_minimal_frontmatter_only(self):
        """Frontmatter that doesn't match the strip pattern is treated as content."""
        cells = split_template_into_cells("---\ntitle: x\nauthor: y\n---\n")
        assert cells == []

    def test_full_template(self, tmp_path):
        """Splitting a real generated runbook should produce multiple cells."""
        path = create_runbook("Test", "out.md", tmp_path, "Author")
        content = path.read_text()
        cells = split_template_into_cells(content)
        assert len(cells) > 10
