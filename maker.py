#!/usr/bin/env python3
"""
Runbook Template Generator

Assembles a runbook from base and optional section templates.

Usage:
    python3 maker.py
    python3 maker.py --output-dir /path/to/runbooks
"""

import argparse
import re
import sys
from datetime import datetime, timezone
from pathlib import Path


TEMPLATES_DIR = Path(__file__).parent / 'templates'


def slugify(text: str) -> str:
    """Convert text to a filesystem-safe slug."""
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[-\s]+', '-', text)
    return text.strip('-')


def get_current_user() -> str:
    """Get the current username for the author field."""
    import os
    import pwd
    try:
        return pwd.getpwuid(os.getuid()).pw_gecos.split(',')[0] or pwd.getpwuid(os.getuid()).pw_name
    except (KeyError, ImportError):
        return os.environ.get('USER', os.environ.get('USERNAME', 'Unknown'))


def heading_to_anchor(heading: str) -> str:
    """Convert a markdown heading to a GitHub-style anchor."""
    text = heading.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = text.replace(' ', '-')
    return text


def assemble_template() -> str:
    """Assemble the full template from base and optional section files."""
    base = (TEMPLATES_DIR / 'base.md').read_text(encoding='utf-8').rstrip('\n')

    section_files = sorted((TEMPLATES_DIR / 'sections').glob('*.md'))

    toc_lines = []
    section_contents = []
    for path in section_files:
        content = path.read_text(encoding='utf-8').rstrip('\n')
        first_line = content.split('\n', 1)[0]
        heading = first_line.lstrip('#').strip()
        anchor = heading_to_anchor(heading)
        toc_lines.append(f'- [{heading}](#{anchor})')
        section_contents.append(content)

    base = base.replace('{optional_toc}', '\n'.join(toc_lines))

    divider_text = (
        'The following sections are optional. Include them if they are '
        'relevant to the service this runbook covers. Delete any that are '
        'not needed.'
    )
    optional_block = f'---\n\n# Optional Sections\n\n{divider_text}\n\n---\n\n'
    optional_block += '\n\n---\n\n'.join(section_contents)

    return base + '\n\n' + optional_block + '\n'


def create_runbook(title: str, filename: str, output_dir: Path, author: str) -> Path:
    """Create a new runbook from the template."""
    modified = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.%f')[:-3] + 'Z'

    template = assemble_template()
    content = template.format(
        title=title,
        author=author,
        modified=modified,
    )
    
    if not filename.endswith('.md'):
        filename = f'{filename}.md'
    
    output_path = output_dir / filename
    output_path.write_text(content, encoding='utf-8')
    
    return output_path


def split_template_into_cells(content: str) -> list[dict]:
    """Split rendered template markdown into Datadog notebook cells.

    Strips YAML frontmatter, then splits on horizontal rules (``---``)
    and ``## `` headings so each section becomes its own markdown cell.
    """
    # Strip YAML frontmatter (everything between opening and closing ---)
    frontmatter_re = re.compile(r'\A---\n.*?\n---\n', re.DOTALL)
    content = frontmatter_re.sub('', content).strip()

    # Split on horizontal rule lines (--- on its own line)
    major_blocks = re.split(r'\n---\n', content)

    cells = []
    for block in major_blocks:
        block = block.strip()
        if not block:
            continue

        # Within each block, split further on ## headings
        parts = re.split(r'\n(?=## )', block)
        for part in parts:
            part = part.strip()
            if not part:
                continue
            cells.append({
                'attributes': {
                    'definition': {
                        'text': part,
                        'type': 'markdown',
                    }
                },
                'type': 'notebook_cells',
            })

    return cells


def create_datadog_notebook(title: str, cells: list[dict]) -> str:
    """Create a Datadog notebook via the REST API.

    Requires ``requests`` and the shared ``lib`` package (added to
    sys.path automatically).

    Returns:
        The URL of the newly created notebook.
    """
    import os
    import requests

    # Add the parent datadog/ directory to sys.path so we can import lib
    _datadog_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    if _datadog_dir not in sys.path:
        sys.path.insert(0, _datadog_dir)

    import lib  # noqa: E402

    env = lib.get_dd_env_vars()
    headers = lib.create_request_headers(env)

    body = {
        'data': {
            'attributes': {
                'cells': cells,
                'metadata': {'type': 'runbook'},
                'name': title[:80],
                'status': 'published',
                'time': {'live_span': '1h'},
            },
            'type': 'notebooks',
        }
    }

    url = f"{env['api_host']}/api/v1/notebooks"
    resp = requests.post(url, headers=headers, json=body)

    if not resp.ok:
        print(
            f"Error creating Datadog notebook: {resp.status_code} {resp.text}",
            file=sys.stderr,
        )
        sys.exit(1)

    result = resp.json()
    notebook_id = result.get('data', {}).get('id', '')

    # Build the app URL from the site domain (e.g. datadoghq.eu -> app.datadoghq.eu)
    site = env['site']
    app_host = f"https://app.{site}"
    return f"{app_host}/notebook/{notebook_id}"


def main():
    parser = argparse.ArgumentParser(
        description='Create a new runbook from the template.',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog='''
Examples:
    python3 maker.py
    python3 maker.py --output-dir ./runbooks
    python3 maker.py --author "Jane Smith"
        '''
    )
    parser.add_argument(
        '--output-dir', '-o',
        type=Path,
        default=Path.cwd(),
        help='Directory to write the runbook to (default: current directory)'
    )
    parser.add_argument(
        '--author', '-a',
        type=str,
        default=None,
        help='Author name for the runbook (default: current user)'
    )
    parser.add_argument(
        '--title', '-t',
        type=str,
        default=None,
        help='Runbook title (will prompt if not provided)'
    )
    parser.add_argument(
        '--filename', '-f',
        type=str,
        default=None,
        help='Output filename (will prompt if not provided)'
    )
    parser.add_argument(
        '--datadog', '-d',
        action='store_true',
        default=False,
        help='Also create the runbook as a Datadog notebook'
    )

    args = parser.parse_args()
    
    # Ensure output directory exists
    args.output_dir.mkdir(parents=True, exist_ok=True)
    
    # Get author
    author = args.author or get_current_user()
    
    # Get title
    if args.title:
        title = args.title
    else:
        print('Runbook Template Generator')
        print('=' * 40)
        title = input('Enter runbook title: ').strip()
        if not title:
            print('Error: Title cannot be empty.', file=sys.stderr)
            sys.exit(1)
    
    # Get filename
    if args.filename:
        filename = args.filename
    else:
        suggested_filename = f'runbook-{slugify(title)}.md'
        filename_input = input(f'Enter filename [{suggested_filename}]: ').strip()
        filename = filename_input if filename_input else suggested_filename
    
    # Check if file already exists
    output_path = args.output_dir / (filename if filename.endswith('.md') else f'{filename}.md')
    if output_path.exists():
        overwrite = input(f'File {output_path} already exists. Overwrite? [y/N]: ').strip().lower()
        if overwrite != 'y':
            print('Aborted.')
            sys.exit(0)
    
    # Create the runbook
    output_path = create_runbook(title, filename, args.output_dir, author)

    print(f'\nCreated: {output_path}')
    print(f'Title:   {title}')
    print(f'Author:  {author}')

    # Optionally create as a Datadog notebook
    if args.datadog:
        content = output_path.read_text(encoding='utf-8')
        cells = split_template_into_cells(content)
        notebook_url = create_datadog_notebook(title, cells)
        print(f'\nDatadog notebook created: {notebook_url}')


if __name__ == '__main__':
    main()

