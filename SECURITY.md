# Security policy

## Reporting a problem

Please report a vulnerability privately, not in a public issue or pull request: on the
repository's **Security** tab, choose **Report a vulnerability**. (If you can't see that button,
the maintainers haven't turned private reporting on yet: open an issue that says only that you
have a security concern and how to reach you, with no details.)

Say what you found, where, and how to reproduce it. We'll acknowledge it, tell you what we
plan to do, and credit you in the fix if you'd like.

Only the latest release is supported: every release from `main` is numbered `yyyymmddnn`, and
the site and the container image always follow it.

## What's in scope

The site is static files, so most of the surface is small. These are worth reporting:

- **The site's pages and scripts:** script injection (a value from the data files or a URL
  reaching a page as HTML), or anything that sends a visitor's data elsewhere.
- **The `sre-education` MCP server** (`mcp/`): reading files outside the API's folder, or
  making requests to anywhere but the configured API.
- **The scripts** (`scripts/`): command injection, or writing outside the repository from a
  command-line argument.
- **The container image** and its nginx configuration (headers, cross-origin settings).
- **The workflows** (`.github/workflows/`): a way for a pull request to run code with the
  repository's secrets, or to publish something.
- **The AI skills** (`skills/`): instructions that would make an agent write to production
  or share data, where they promise to be read-only.
- **Real personal data** (a person's email or number, a secret) in the repository or its
  history. `sre-assignments.json` is fictional: tell us if it isn't.

Out of scope: a finding in a development tool that isn't part of the published site and has no
path from untrusted input to it (for example a denial of service in an image library that only
reads our own files).

## How the repository checks itself

[`.github/workflows/security.yml`](.github/workflows/security.yml) runs on every pull request,
every push to `main` and weekly:

| Check | What it looks for |
| --- | --- |
| Semgrep | Insecure code, with Semgrep's rule packs and our own in [`.semgrep/`](.semgrep/rules.yml) |
| CodeQL | Data flowing from untrusted input to a risky use, in the scripts, the theme and the workflows |
| Gitleaks | Secrets in any commit |
| npm audit and dependency review | Known advisories in the lockfile and in what a pull request adds |

Dependabot proposes updates to the npm packages, the GitHub Actions and the Docker base images.
See "Security scanning" in [`AGENTS.md`](AGENTS.md) for how to run them locally and what to do
with a finding.
