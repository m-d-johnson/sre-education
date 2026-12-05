#!/usr/bin/env python3
"""
Interactive Runbook Builder

Terminal UI for assembling runbooks with selectable optional sections.

Usage:
    python3 builder.py
    python3 builder.py --output-dir /path/to/runbooks
"""

import argparse
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from InquirerPy import inquirer
from InquirerPy.validator import EmptyInputValidator

from .maker import slugify, get_current_user, heading_to_anchor

# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------

TEMPLATES_DIR = Path(__file__).parent / 'templates'

BOLD = '\033[1m'
DIM = '\033[2m'
GREEN = '\033[32m'
YELLOW = '\033[33m'
RED = '\033[31m'
CYAN = '\033[36m'
RESET = '\033[0m'


# ---------------------------------------------------------------------------
# Section discovery
# ---------------------------------------------------------------------------

def discover_sections():
    """Return a list of (path, heading) for every optional section file."""
    section_dir = TEMPLATES_DIR / 'sections'
    results = []
    for path in sorted(section_dir.glob('*.md')):
        content = path.read_text(encoding='utf-8')
        first_line = content.split('\n', 1)[0]
        heading = first_line.lstrip('#').strip()
        results.append((path, heading))
    return results


# ---------------------------------------------------------------------------
# Interactive prompts
# ---------------------------------------------------------------------------

def select_sections(sections):
    """Prompt the user to select optional sections."""
    choices = [
        {"name": heading, "value": i, "enabled": True}
        for i, (_, heading) in enumerate(sections)
    ]
    return inquirer.checkbox(
        message="Select optional sections:",
        choices=choices,
        instruction="(space toggle, a toggle all, enter confirm)",
    ).execute()


def display_summary(title, filename, sections, selected_indices):
    """Print a summary and ask for confirmation."""
    print(f'\n  {BOLD}Summary{RESET}')
    print(f'  {"─" * 40}')
    print(f'  Title:    {CYAN}{title}{RESET}')
    print(f'  Filename: {CYAN}{filename}{RESET}')
    print(f'  Sections: {len(selected_indices)} of {len(sections)} optional sections\n')

    for i, (_, heading) in enumerate(sections):
        if i in selected_indices:
            print(f'    {GREEN}✔{RESET} {heading}')
        else:
            print(f'    {DIM}– {heading}{RESET}')

    print()
    return inquirer.confirm(message="Proceed?", default=True).execute()


# ---------------------------------------------------------------------------
# Assembly and formatting
# ---------------------------------------------------------------------------

def assemble_filtered(section_paths):
    """Assemble template with only the given optional section paths."""
    base = (TEMPLATES_DIR / 'base.md').read_text(encoding='utf-8').rstrip('\n')

    toc_lines = []
    section_contents = []
    for path in section_paths:
        content = path.read_text(encoding='utf-8').rstrip('\n')
        first_line = content.split('\n', 1)[0]
        heading = first_line.lstrip('#').strip()
        anchor = heading_to_anchor(heading)
        toc_lines.append(f'- [{heading}](#{anchor})')
        section_contents.append(content)

    base = base.replace('{optional_toc}', '\n'.join(toc_lines) if toc_lines else '_No optional sections selected._')

    if section_contents:
        divider_text = (
            'The following sections are optional. Include them if they are '
            'relevant to the service this runbook covers. Delete any that are '
            'not needed.'
        )
        optional_block = f'---\n\n# Optional Sections\n\n{divider_text}\n\n---\n\n'
        optional_block += '\n\n---\n\n'.join(section_contents)
        return base + '\n\n' + optional_block + '\n'

    return base + '\n'


def format_runbook(template, title, author):
    """Apply title, author, and timestamp placeholders."""
    modified = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.%f')[:-3] + 'Z'
    return template.format(title=title, author=author, modified=modified)


# ---------------------------------------------------------------------------
# Validation
# ---------------------------------------------------------------------------

def validate_output(content):
    """Validate the assembled runbook. Returns (ok, messages) tuple."""
    messages = []

    if not content.startswith('---'):
        messages.append((RED, 'FAIL', 'Document does not start with YAML frontmatter'))
    else:
        messages.append((GREEN, 'PASS', 'YAML frontmatter present'))

    toc_links = re.findall(r'\[([^\]]+)\]\(#([^)]+)\)', content)
    headings = re.findall(r'^#{1,6}\s+(.+)$', content, re.MULTILINE)
    heading_anchors = {heading_to_anchor(h) for h in headings}

    broken = []
    for text, anchor in toc_links:
        if anchor not in heading_anchors:
            broken.append(f'{text} -> #{anchor}')

    if broken:
        messages.append((RED, 'FAIL', f'{len(broken)} broken TOC link(s): {", ".join(broken)}'))
    else:
        messages.append((GREEN, 'PASS', f'All {len(toc_links)} TOC links resolve to headings'))

    section_splits = re.split(r'^(#{2}\s+.+)$', content, flags=re.MULTILINE)
    empty_sections = []
    for i in range(1, len(section_splits) - 1, 2):
        heading = section_splits[i].lstrip('#').strip()
        body = section_splits[i + 1] if i + 1 < len(section_splits) else ''
        body_clean = re.sub(r'^---$', '', body, flags=re.MULTILINE).strip()
        if not body_clean:
            empty_sections.append(heading)

    if empty_sections:
        messages.append((YELLOW, 'WARN', f'{len(empty_sections)} empty section(s): {", ".join(empty_sections)}'))
    else:
        messages.append((GREEN, 'PASS', 'No empty sections'))

    ok = all(level != RED for level, _, _ in messages)
    return ok, messages


# ---------------------------------------------------------------------------
# File writing
# ---------------------------------------------------------------------------

def write_runbook(content, output_dir, filename):
    """Write the runbook to disk. Returns the output Path."""
    if not filename.endswith('.md'):
        filename = f'{filename}.md'

    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / filename

    if output_path.exists():
        if not inquirer.confirm(
            message=f"File {output_path} already exists. Overwrite?",
            default=False,
        ).execute():
            print('  Aborted.')
            return None

    output_path.write_text(content, encoding='utf-8')
    return output_path


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    parser = argparse.ArgumentParser(
        description='Interactive runbook builder with section selection.',
    )
    parser.add_argument('--output-dir', '-o', type=Path, default=Path.cwd(),
                        help='Directory to write the runbook to (default: current directory)')
    parser.add_argument('--author', '-a', type=str, default=None,
                        help='Author name (default: current OS user)')
    args = parser.parse_args()

    if not sys.stdin.isatty():
        print('Error: builder.py requires an interactive terminal.', file=sys.stderr)
        print('Use maker.py for non-interactive runbook generation.', file=sys.stderr)
        sys.exit(1)

    author = args.author or get_current_user()

    print(f'\n  {BOLD}Runbook Builder{RESET}')
    print(f'  {"═" * 40}\n')

    title = inquirer.text(
        message="Runbook title:",
        validate=EmptyInputValidator("Title cannot be empty."),
    ).execute()

    suggested = f'runbook-{slugify(title)}.md'
    filename = inquirer.text(
        message="Filename:",
        default=suggested,
    ).execute()

    sections = discover_sections()
    if not sections:
        print(f'\n  {RED}No optional sections found in {TEMPLATES_DIR / "sections"}{RESET}')
        sys.exit(1)

    selected_indices = select_sections(sections)
    if selected_indices is None:
        print(f'  {DIM}Cancelled.{RESET}')
        sys.exit(0)

    if not display_summary(title, filename, sections, selected_indices):
        print(f'  {DIM}Cancelled.{RESET}')
        sys.exit(0)

    selected_paths = [sections[i][0] for i in selected_indices]
    template = assemble_filtered(selected_paths)
    content = format_runbook(template, title, author)

    ok, messages = validate_output(content)
    print(f'\n  {BOLD}Validation{RESET}')
    print(f'  {"─" * 40}')
    for color, tag, msg in messages:
        print(f'  {color}[{tag}]{RESET} {msg}')

    if not ok:
        print(f'\n  {RED}Validation failed. Runbook was not written.{RESET}')
        sys.exit(1)

    output_path = write_runbook(content, args.output_dir, filename)
    if output_path is None:
        sys.exit(0)

    print(f'\n  {GREEN}{BOLD}Created:{RESET} {output_path}')
    print(f'  Title:   {title}')
    print(f'  Author:  {author}')
    print(f'  Sections: {len(selected_indices)} optional sections included\n')


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print(f'\n  {DIM}Interrupted.{RESET}')
        sys.exit(130)
