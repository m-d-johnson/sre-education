"""Tests for runbook.builder — section discovery, filtered assembly, formatting, and validation."""

import re
from pathlib import Path

import pytest

from runbook.builder import (
    assemble_filtered,
    discover_sections,
    format_runbook,
    validate_output,
)
from runbook.maker import heading_to_anchor


# ---------------------------------------------------------------------------
# discover_sections
# ---------------------------------------------------------------------------

class TestDiscoverSections:
    def test_returns_list_of_tuples(self):
        sections = discover_sections()
        assert isinstance(sections, list)
        assert len(sections) > 0
        for path, heading in sections:
            assert isinstance(path, Path)
            assert isinstance(heading, str)

    def test_all_paths_exist(self):
        for path, _ in discover_sections():
            assert path.exists()

    def test_all_headings_nonempty(self):
        for _, heading in discover_sections():
            assert len(heading.strip()) > 0

    def test_sorted_by_filename(self):
        sections = discover_sections()
        filenames = [path.name for path, _ in sections]
        assert filenames == sorted(filenames)

    def test_finds_all_14_sections(self):
        sections = discover_sections()
        assert len(sections) == 14

    def test_first_section_is_regulatory(self):
        sections = discover_sections()
        assert sections[0][1] == "Regulatory and Compliance Requirements"

    def test_last_section_is_glossary(self):
        sections = discover_sections()
        assert sections[-1][1] == "Glossary"


# ---------------------------------------------------------------------------
# assemble_filtered
# ---------------------------------------------------------------------------

class TestAssembleFiltered:
    def test_with_no_sections(self):
        result = assemble_filtered([])
        assert "_No optional sections selected._" in result

    def test_with_one_section(self):
        sections = discover_sections()
        result = assemble_filtered([sections[0][0]])
        assert sections[0][1] in result
        assert "# Optional Sections" in result

    def test_with_all_sections(self):
        sections = discover_sections()
        paths = [p for p, _ in sections]
        result = assemble_filtered(paths)
        for _, heading in sections:
            assert heading in result

    def test_excludes_unselected_sections(self):
        sections = discover_sections()
        # Include only the first section
        result = assemble_filtered([sections[0][0]])
        # The last section should not appear
        assert sections[-1][1] not in result

    def test_contains_frontmatter_placeholders(self):
        result = assemble_filtered([])
        assert "{title}" in result
        assert "{author}" in result

    def test_contains_core_sections(self):
        result = assemble_filtered([])
        assert "## Service Dependency Overview" in result
        assert "## Troubleshooting" in result

    def test_toc_matches_included_sections(self):
        sections = discover_sections()
        selected = sections[:3]
        paths = [p for p, _ in selected]
        result = assemble_filtered(paths)
        for _, heading in selected:
            anchor = heading_to_anchor(heading)
            assert f"[{heading}](#{anchor})" in result

    def test_ends_with_newline(self):
        result = assemble_filtered([])
        assert result.endswith("\n")


# ---------------------------------------------------------------------------
# format_runbook
# ---------------------------------------------------------------------------

class TestFormatRunbook:
    def test_replaces_placeholders(self):
        template = "title: {title}\nauthor: {author}\nmodified: {modified}"
        result = format_runbook(template, "My Runbook", "Alice")
        assert "My Runbook" in result
        assert "Alice" in result
        assert "{title}" not in result
        assert "{author}" not in result
        assert "{modified}" not in result

    def test_timestamp_is_utc_iso8601(self):
        template = "{modified}"
        result = format_runbook(template, "T", "A")
        assert re.match(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z", result)

    def test_full_pipeline(self):
        """assemble_filtered -> format_runbook should produce a complete runbook."""
        sections = discover_sections()
        paths = [p for p, _ in sections[:3]]
        template = assemble_filtered(paths)
        content = format_runbook(template, "Test Runbook", "Bob")
        assert content.startswith("---\n")
        assert "Test Runbook" in content
        assert "Bob" in content
        assert "{title}" not in content


# ---------------------------------------------------------------------------
# validate_output
# ---------------------------------------------------------------------------

class TestValidateOutput:
    def test_valid_full_runbook(self, tmp_path):
        """A runbook generated with all defaults should pass validation."""
        from runbook.maker import create_runbook
        path = create_runbook("Test", "out.md", tmp_path, "Author")
        content = path.read_text()
        ok, messages = validate_output(content)
        failures = [(tag, msg) for _, tag, msg in messages if tag == "FAIL"]
        assert ok, f"Validation failed: {failures}"

    def test_valid_filtered_runbook(self):
        """A runbook built with assemble_filtered should also pass."""
        sections = discover_sections()
        paths = [p for p, _ in sections[:5]]
        template = assemble_filtered(paths)
        content = format_runbook(template, "Test", "Author")
        ok, messages = validate_output(content)
        failures = [(tag, msg) for _, tag, msg in messages if tag == "FAIL"]
        assert ok, f"Validation failed: {failures}"

    def test_missing_frontmatter(self):
        content = "## Heading\nSome content"
        ok, messages = validate_output(content)
        assert not ok
        tags = [tag for _, tag, _ in messages]
        assert "FAIL" in tags

    def test_broken_toc_link(self):
        content = "---\ntitle: T\n---\n[Missing](#nonexistent-heading)\n\n## Real Heading\nContent"
        ok, messages = validate_output(content)
        assert not ok
        fail_msgs = [msg for _, tag, msg in messages if tag == "FAIL"]
        assert any("broken TOC" in msg for msg in fail_msgs)

    def test_valid_toc_links(self):
        content = "---\ntitle: T\n---\n[Heading](#heading)\n\n## Heading\nContent"
        ok, messages = validate_output(content)
        assert ok

    def test_empty_section_warns(self):
        content = "---\ntitle: T\n---\n## Filled\nContent\n\n## Empty\n\n"
        ok, messages = validate_output(content)
        # Empty section is a warning, not a failure
        assert ok
        warn_msgs = [msg for _, tag, msg in messages if tag == "WARN"]
        assert any("Empty" in msg for msg in warn_msgs)

    def test_returns_pass_messages(self):
        content = "---\ntitle: T\n---\n## Heading\nContent"
        ok, messages = validate_output(content)
        pass_msgs = [tag for _, tag, _ in messages]
        assert "PASS" in pass_msgs


# ---------------------------------------------------------------------------
# Template integrity
# ---------------------------------------------------------------------------

class TestTemplateIntegrity:
    """Verify that the actual templates on disk produce valid runbooks."""

    def test_all_section_files_start_with_heading(self):
        for path, heading in discover_sections():
            content = path.read_text(encoding="utf-8")
            first_line = content.split("\n", 1)[0]
            assert first_line.startswith("## "), (
                f"{path.name} does not start with a ## heading"
            )

    def test_no_duplicate_section_headings(self):
        headings = [h for _, h in discover_sections()]
        assert len(headings) == len(set(headings)), "Duplicate section headings found"

    def test_full_runbook_toc_integrity(self, tmp_path):
        """Every TOC link in a fully assembled runbook should resolve."""
        from runbook.maker import create_runbook
        path = create_runbook("Integrity Test", "out.md", tmp_path, "Author")
        content = path.read_text()

        toc_links = re.findall(r"\[([^\]]+)\]\(#([^)]+)\)", content)
        headings = re.findall(r"^#{1,6}\s+(.+)$", content, re.MULTILINE)
        anchors = {heading_to_anchor(h) for h in headings}

        broken = [
            f"{text} -> #{anchor}"
            for text, anchor in toc_links
            if anchor not in anchors
        ]
        assert broken == [], f"Broken TOC links: {broken}"

    def test_filtered_runbook_toc_integrity(self):
        """TOC links should only reference sections that were included."""
        sections = discover_sections()
        selected = sections[:5]
        excluded = sections[5:]
        paths = [p for p, _ in selected]

        template = assemble_filtered(paths)
        content = format_runbook(template, "Test", "Author")

        toc_links = re.findall(r"\[([^\]]+)\]\(#([^)]+)\)", content)
        toc_texts = {text for text, _ in toc_links}

        for _, heading in excluded:
            assert heading not in toc_texts, (
                f"Excluded section '{heading}' appears in TOC"
            )

    def test_no_unresolved_placeholders_in_output(self, tmp_path):
        from runbook.maker import create_runbook
        path = create_runbook("Test", "out.md", tmp_path, "Author")
        content = path.read_text()
        # The only braces should be in mermaid/code blocks, not template placeholders
        assert "{title}" not in content
        assert "{author}" not in content
        assert "{modified}" not in content
