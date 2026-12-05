# Testing

## Running tests

```
poetry install
poetry run pytest
```

Verbose output:

```
poetry run pytest -v
```

Run a specific test file or class:

```
poetry run pytest tests/test_maker.py
poetry run pytest tests/test_builder.py::TestValidateOutput
```

## Test structure

```
tests/
  test_maker.py      — Tests for utility functions, template assembly, and runbook creation
  test_builder.py    — Tests for section discovery, filtered assembly, formatting, and validation
```

## What's covered

### `test_maker.py`

| Class | What it tests |
|-------|---------------|
| `TestSlugify` | Edge cases: special characters, whitespace, empty input, hyphen handling |
| `TestHeadingToAnchor` | Markdown heading to GitHub-style anchor conversion |
| `TestGetCurrentUser` | Returns a non-empty string; environment variable fallback |
| `TestAssembleTemplate` | Full template assembly includes frontmatter placeholders, core sections, optional sections, and TOC entries |
| `TestCreateRunbook` | File creation, `.md` extension handling, placeholder resolution, timestamp format, nested directories |
| `TestSplitTemplateIntoCells` | Frontmatter stripping, cell structure, heading-based splitting, real template output |

### `test_builder.py`

| Class | What it tests |
|-------|---------------|
| `TestDiscoverSections` | Returns all 14 optional sections, sorted order, correct types, first/last section identity |
| `TestAssembleFiltered` | Zero sections, one section, all sections, exclusion of unselected sections, TOC link correctness |
| `TestFormatRunbook` | Placeholder replacement, UTC ISO 8601 timestamp, end-to-end pipeline |
| `TestValidateOutput` | Valid runbooks pass, missing frontmatter fails, broken TOC links fail, empty sections warn |
| `TestTemplateIntegrity` | All section files start with `##`, no duplicate headings, TOC link integrity for full and filtered runbooks, no unresolved placeholders in output |

## Adding tests

- Tests use `pytest` with `tmp_path` fixtures for file I/O — no cleanup needed.
- Template integrity tests run against the real template files on disk. If you add or rename a section, these tests will catch broken links or missing headings.
- Interactive UI functions (`select_sections`, `display_summary`) are not tested because they depend on terminal input via InquirerPy. The underlying logic they call (assembly, formatting, validation) is fully covered.
