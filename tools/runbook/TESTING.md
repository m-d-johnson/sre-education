# Testing

## Running tests

```
uv sync
uv run pytest
```

With coverage (CI runs this; it fails below 95%):

```
uv run pytest --cov --cov-report=term-missing
```

On the oldest supported Python:

```
uv run --python 3.10 pytest
```

Verbose output:

```
uv run pytest -v
```

Run a specific test file or class:

```
uv run pytest tests/test_maker.py
uv run pytest tests/test_builder.py::TestValidateOutput
```

## Test structure

```
tests/
  test_maker.py      — Tests for utility functions, template assembly, and runbook creation
  test_builder.py    — Tests for section discovery, filtered assembly, formatting, and validation
  test_maker_cli.py  — Tests for the runbook-maker command, user lookup, and the Datadog export
  test_builder_cli.py — Tests for the runbook-builder interactive flow, with a scripted fake InquirerPy
```

## What's covered

### `test_maker.py`

| Class | What it tests |
|-------|---------------|
| `TestSlugify` | Edge cases: special characters, whitespace, empty input, hyphen handling |
| `TestHeadingToAnchor` | Markdown heading to GitHub-style anchor conversion |
| `TestGetCurrentUser` | Returns a non-empty string; environment variable fallback when the password database has no entry |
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

### `test_maker_cli.py`

| Class | What it tests |
|-------|---------------|
| `TestGetCurrentUserLookup` | Full name from GECOS, login name when GECOS is empty, `USER`/`USERNAME`/`Unknown` fallbacks |
| `TestCreateDatadogNotebook` | Request URL and body, 80-character title limit, notebook URL, API error exits 1 (fake `requests` and `lib`, no network) |
| `TestMain` | Flags vs prompts, suggested filename, empty title, overwrite confirm/abort, default author, `--datadog` export of the written file |

### `test_builder_cli.py`

| Class | What it tests |
|-------|---------------|
| `TestSelectSections` | Every section offered, enabled by default |
| `TestDisplaySummary` | Selected and unselected sections in the summary |
| `TestWriteRunbook` | `.md` extension, parent directories, overwrite confirm/decline |
| `TestMain` | Non-terminal refusal, full happy path, cancel, decline, no sections, failed validation, declined overwrite, default author |

## Adding tests

- Tests use `pytest` with `tmp_path` fixtures for file I/O — no cleanup needed.
- Template integrity tests run against the real template files on disk. If you add or rename a section, these tests will catch broken links or missing headings.
- Interactive prompts are tested by replacing `runbook.builder.inquirer` with the scripted `FakeInquirer` in `test_builder_cli.py`, and `input` with a queue of answers in `test_maker_cli.py`. Nothing reads a real terminal or calls a real API.
