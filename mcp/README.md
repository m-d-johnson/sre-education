# The sre-education MCP server

An [MCP](https://modelcontextprotocol.io) server that lets AI assistants answer "who's the SRE for
this service?", look people up in the directory, and read the curriculum, from the site's
read-only [API](../README.md#hosting) (`api/v1/`). The `sre-practice` skills use it to name the
team's SRE as someone to ask for a review.

It's one file, [`sre-education.mjs`](sre-education.mjs), with no dependencies: it needs only
Node.js 18 or later. It reads the published API, so it always says what the site says, and it
never writes anything.

> **Illustrative data, for now.** The curriculum's `sre-assignments.json` describes Ámbar Island
> Biopark, a fictional dinosaur park. Every answer says so, and the server tells the assistant
> never to present it as real. An organisation's fork replaces it with its own.

## Tools

| Tool | For | Example |
| --- | --- | --- |
| `find_sre` | The SRE for a service, team, department or person, with how to reach them; or, for an SRE, what they cover. Takes an id, a name or an email; partial names work, and words such as "the", "team" or "service" are ignored. An exact id wins; when a name matches several things equally, it lists them (the first 10, and says how many more) | "Who's the SRE for the paddock systems team?" |
| `search_people` | The directory: names, titles, teams, departments, emails and telephone numbers. Optionally one department (an unknown one lists the real ones). 25 people at a time by default (`limit`, up to 100); `offset` skips to the next ones, and each answer says which offset comes next | "Find the data engineers in Data and analytics" |
| `api_index` | Every area of the API, its resources, and its exports (files such as CSV and vCard) | "What does the SRE education API have?" |
| `list_resources` | The ids and names in one list, such as `org`/`services` or `curriculum`/`modules`; with resource `exports`, an area's export files | "List the curriculum's modules" |
| `get_resource` | One item, such as `org`/`teams`/`<team-id>`; a whole document, such as `org`/`mappings`; or an export's text, with resource `exports` and the file name as the id, such as `org`/`exports`/`directory.csv` | "Get the directory as CSV" |

The last three reach every area of the API, so an area added later works without changing the
server. All five are marked read-only. When something isn't listed, the tool says so and the
assistant is told never to guess a name.

Arguments are checked against each tool's schema before it runs: a wrong type, a missing
argument or one the tool doesn't take is a tool error that names the argument. API addresses
are built only from lower-case letters, digits and hyphens, with an optional file extension on
the last part (`directory.csv`), so no argument can reach outside the API.

It speaks JSON-RPC 2.0 over stdio, one message per line, for MCP versions 2025-06-18 and
2024-11-05. It never answers a notification; a batch (a JSON array), a message that isn't an
object, a bad `id` or a line over 1 MB gets an Invalid Request error (-32600), and malformed JSON
a Parse error (-32700). None of them stops the server, and it exits quietly when the client goes
away.

## Install

**With the plugin, in Claude Code:** installing `sre-practice` starts the server too (see
[`skills/README.md`](../skills/README.md#install)). Check it's connected with `/mcp`.

**On its own,** from a checkout of this repository:

```bash
claude mcp add sre-education -- node "$PWD/mcp/sre-education.mjs"
```

For other assistants, the server is a command over stdio:

| Tool | Where | What to add |
| --- | --- | --- |
| **Claude Desktop** | `claude_desktop_config.json`, under `mcpServers` | `"sre-education": { "command": "node", "args": ["/path/to/mcp/sre-education.mjs"] }` |
| **GitHub Copilot in VS Code** | `.vscode/mcp.json`, under `servers` | `"sre-education": { "type": "stdio", "command": "node", "args": ["${workspaceFolder}/mcp/sre-education.mjs"] }` |
| **Codex** | `~/.codex/config.toml` | `[mcp_servers.sre-education]` with `command = "node"` and `args = ["/path/to/mcp/sre-education.mjs"]` |

## Settings

| Variable | Default | What it does |
| --- | --- | --- |
| `SRE_API_BASE` | `https://sre-education.vercel.app/api/v1/` | Where the API is: a site's `api/v1/` address, or a folder on disk |
| `SRE_API_TIMEOUT_MS` | `10000` | How long to wait for an answer over HTTP, in milliseconds, before saying the API didn't answer |

Answers that worked are kept for 5 minutes; errors never are, so the next call tries again.

To try it against your own build, without the network:

```bash
npm run build:site
SRE_API_BASE="$PWD/site/api/v1" npm run mcp
```

Then send it MCP messages on stdin, one per line, or add it to Claude Code with that variable set
(`claude mcp add sre-education -e SRE_API_BASE=… -- node …`).

**An organisation's own site is usually behind sign-in,** which the server can't pass. Point
`SRE_API_BASE` at an address the assistant's machine can reach without signing in (an internal
address, or a folder synced from a build), and change the default in `.claude-plugin/plugin.json`.
If that address serves a real staff directory without sign-in, turn off cross-origin reads
(`SRE_CORS_ORIGIN=""` for the Docker image): the MCP server doesn't need them, and with `*` any
website an employee visits could read the directory through their browser.
The server doesn't follow redirects: a redirect, or an HTML page where it expected JSON, is
reported as "probably a sign-in page", and a network error names its cause (such as
`ECONNREFUSED`).

## How it's checked

`npm run check` runs [`scripts/check-mcp.mjs`](../scripts/check-mcp.mjs): it builds the API into a
scratch folder, starts the server against it, and checks the handshake, the tools, each tool's
answers against the data they came from, the not-found answers, and that it refuses paths outside
the API. It also sends bad input (`null`, malformed JSON, a batch, bad ids, a line over 1 MB,
notifications, wrong and unknown arguments) and checks each answer and that the server keeps
going; then it serves the API over HTTP from a small local server, with one address that never
answers and one that redirects to a sign-in page, and checks the timeout, the sign-in message and
a refused connection. `npm run check:mcp` runs it on its own; `MCP_SERVER=<file>` points it at
another copy of the server.
