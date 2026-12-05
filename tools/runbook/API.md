# API Reference

The `runbook` package can be imported directly for use in scripts and automation.

```
pip install .
```

## Quick examples

### Generate a runbook with all sections

```python
from pathlib import Path
from runbook import create_runbook

path = create_runbook(
    title="Payment Service Outage",
    filename="runbook-payment-outage.md",
    output_dir=Path("./runbooks"),
    author="Jane Smith",
)
print(f"Created {path}")
```

### Generate a runbook with selected sections

```python
from runbook import discover_sections, assemble_filtered, format_runbook

# List all available optional sections
sections = discover_sections()
for path, heading in sections:
    print(heading)

# Pick specific sections by index
selected_paths = [sections[i][0] for i in [0, 3, 5]]

# Assemble and render
template = assemble_filtered(selected_paths)
content = format_runbook(template, title="DNS Outage", author="Jane Smith")
```

### Validate a runbook

```python
from runbook import validate_output

content = open("runbook-payment-outage.md").read()
ok, messages = validate_output(content)

for _, tag, msg in messages:
    print(f"[{tag}] {msg}")

if not ok:
    print("Validation failed")
```

### Convert to Datadog notebook cells

```python
from runbook import split_template_into_cells

content = open("runbook-payment-outage.md").read()
cells = split_template_into_cells(content)
# Each cell is a dict ready for the Datadog notebook API
```

## Functions

### `create_runbook(title, filename, output_dir, author) -> Path`

Assemble a runbook with all optional sections included and write it to disk.

| Parameter | Type | Description |
|-----------|------|-------------|
| `title` | `str` | The runbook title, inserted into the YAML frontmatter and heading |
| `filename` | `str` | Output filename. `.md` is appended if not already present |
| `output_dir` | `Path` | Directory to write the file to. Created if it does not exist |
| `author` | `str` | Author name for the frontmatter |

**Returns:** `Path` to the written file.

### `discover_sections() -> list[tuple[Path, str]]`

Return a list of `(path, heading)` for every optional section file found in `templates/sections/`. Files are sorted by filename, so numeric prefixes control the order.

**Returns:** List of `(Path, str)` tuples where each entry is the file path and the `## Heading` text from the first line.

### `assemble_template() -> str`

Assemble the full template string with all optional sections included. The returned string contains unresolved placeholders (`{title}`, `{author}`, `{modified}`) — pass it to `format_runbook()` to fill them in.

**Returns:** Template string with placeholders.

### `assemble_filtered(section_paths) -> str`

Assemble the template with only the specified optional sections. Like `assemble_template()`, the returned string contains unresolved placeholders.

| Parameter | Type | Description |
|-----------|------|-------------|
| `section_paths` | `list[Path]` | Paths to the section files to include. Use `discover_sections()` to get valid paths |

**Returns:** Template string with placeholders.

### `format_runbook(template, title, author) -> str`

Replace `{title}`, `{author}`, and `{modified}` placeholders in a template string. The `{modified}` timestamp is generated automatically in UTC ISO 8601 format.

| Parameter | Type | Description |
|-----------|------|-------------|
| `template` | `str` | Template string from `assemble_template()` or `assemble_filtered()` |
| `title` | `str` | Runbook title |
| `author` | `str` | Author name |

**Returns:** Fully rendered runbook content.

### `validate_output(content) -> tuple[bool, list]`

Validate an assembled runbook. Runs three checks:

1. **Frontmatter** — document starts with YAML frontmatter (`---`)
2. **TOC links** — all `[text](#anchor)` links resolve to a heading in the document
3. **Empty sections** — no `##` heading is followed by an empty body

| Parameter | Type | Description |
|-----------|------|-------------|
| `content` | `str` | The rendered runbook content to validate |

**Returns:** `(ok, messages)` where `ok` is `True` if there are no errors. `messages` is a list of `(color, tag, message)` tuples — `tag` is `"PASS"`, `"WARN"`, or `"FAIL"`.

### `split_template_into_cells(content) -> list[dict]`

Split rendered runbook markdown into Datadog notebook cells. Strips YAML frontmatter, then splits on horizontal rules (`---`) and `##` headings so each section becomes its own cell.

| Parameter | Type | Description |
|-----------|------|-------------|
| `content` | `str` | The rendered runbook content |

**Returns:** List of cell dicts in the format expected by the [Datadog Notebooks API](https://docs.datadoghq.com/api/latest/notebooks/).

### `slugify(text) -> str`

Convert text to a filesystem-safe slug: lowercase, special characters removed, spaces and hyphens collapsed.

| Parameter | Type | Description |
|-----------|------|-------------|
| `text` | `str` | Text to slugify |

**Returns:** Slugified string. Example: `"Payment Service Outage"` → `"payment-service-outage"`.

### `heading_to_anchor(heading) -> str`

Convert a markdown heading to a GitHub-style anchor link: lowercase, special characters removed, spaces replaced with hyphens.

| Parameter | Type | Description |
|-----------|------|-------------|
| `heading` | `str` | Heading text (without the `##` prefix) |

**Returns:** Anchor string. Example: `"Likely Causes"` → `"likely-causes"`.

### `get_current_user() -> str`

Return the current OS username. On Unix, uses the GECOS field from `/etc/passwd` (the user's full name) if available, falling back to the login name. On other platforms, reads the `USER` or `USERNAME` environment variable.

**Returns:** Username string.
