# Set-up reference

Commands and configuration for each tool, for the `sre-skills-setup` skill. Every token is a
variable name, never a value: the person creates the token, stores it in their keychain, a
password manager or their shell profile, and the configuration refers to it. Replace `<site>`
with your Datadog site (`datadoghq.com` for US1, `datadoghq.eu` for EU1, `us3.datadoghq.com`, and
so on: the list is below).

Checked against the tools' documentation in November 2026. Tools change: if a command fails,
check the tool's current documentation.

## Install the skills

| Tool | For one person | For a team's repository |
| --- | --- | --- |
| Claude Code | `/plugin marketplace add m-d-johnson/sre-education`, then `/plugin install sre-practice@sre-education` | The same, with `--scope project` on the marketplace, so teammates are offered it |
| Copilot in VS Code | Settings: `"chat.plugins.enabled": true` and `"chat.plugins.marketplaces": ["m-d-johnson/sre-education"]` | `npm run skills:install -- --project --dir <repo> --tool copilot` (copies into `.github/skills/`) |
| Codex | `npm run skills:install -- --tool codex` (into `~/.agents/skills/`) | `npm run skills:install -- --project --dir <repo> --tool codex` (into `.agents/skills/`) |
| ChatGPT | Plugins > Skills > Upload, with `sre-skills.zip` from the latest release (Business, Enterprise or Edu, once an administrator enables skills) | Share or publish the uploaded skills to the workspace |

The `npm run skills:install` commands run in a checkout of the SRE education repository.

## Datadog MCP server, read-only

- **Endpoint:** `https://mcp.<site>/v1/mcp`. The old `/api/unstable/mcp-server/mcp` is deprecated.
- **Sites:** US1 `datadoghq.com`, US3 `us3.datadoghq.com`, US5 `us5.datadoghq.com`, EU1
  `datadoghq.eu`, AP1 `ap1.datadoghq.com`, AP2 `ap2.datadoghq.com`, UK1 `uk1.datadoghq.com`. The US
  government sites (US1-FED, US2-FED) aren't supported. Use the site in your Datadog address.
- **Simplest:** Datadog's own plugin, which signs in with OAuth: in Claude Code,
  `/plugin install datadog@claude-plugins-official`; in Copilot, from the awesome-copilot
  marketplace.
- **Recommended sign-in:** OAuth. Datadog suggests a token only where OAuth can't be completed (a
  server, CI): a personal access token (PAT) for one person, or a service access token (SAT) from a
  service account for shared use. Give it only the scopes the skills need, set an expiry date,
  enter it into the configuration yourself, and keep it in `DD_ACCESS_TOKEN`.
- **API and application keys:** no longer recommended (application keys are unscoped and never
  expire). If a configuration sends `dd-api-key` and `dd-application-key` headers, replace them
  with a token, then revoke the application key.
- **Read-only:** leave the write tools out at the endpoint, for example
  `?omit_tools=create_datadog_notebook,edit_datadog_notebook,delete_datadog_notebook,upsert_datadog_dashboard,execute_code_write,recover_datadog_notebook`
  (only `core` tools load unless `toolsets=` asks for more). Administrators can also give the role
  `mcp_read` without `mcp_write`, or turn off "MCP Write Access" for the organisation.
- **Single sign-on on a custom subdomain:** add `subdomain=<name>` (`&` between parameters).

Checked against [Datadog's MCP server set-up guide](https://docs.datadoghq.com/bits_ai/mcp_server/setup/)
on 28 November 2026.

Claude Code, `.mcp.json` (a team's shared file; or `claude mcp add --transport http datadog
https://mcp.<site>/v1/mcp` for OAuth):

```json
{
  "mcpServers": {
    "datadog": {
      "type": "http",
      "url": "https://mcp.<site>/v1/mcp?omit_tools=<the write tools above>",
      "headers": { "Authorization": "Bearer ${DD_ACCESS_TOKEN}" }
    }
  }
}
```

VS Code, `.vscode/mcp.json` (VS Code asks for the token and stores it securely):

```json
{
  "inputs": [
    { "type": "promptString", "id": "dd-token", "description": "Datadog access token (read-only)", "password": true }
  ],
  "servers": {
    "datadog": {
      "type": "http",
      "url": "https://mcp.<site>/v1/mcp?omit_tools=<the write tools above>",
      "headers": { "Authorization": "Bearer ${input:dd-token}" }
    }
  }
}
```

Codex, `~/.codex/config.toml`, then `codex mcp login datadog` for OAuth:

```toml
[mcp_servers.datadog]
url = "https://mcp.<site>/v1/mcp?omit_tools=<the write tools above>"
```

Codex with a token instead of OAuth: add `bearer_token_env_var = "DD_ACCESS_TOKEN"` to the same
table (check your Codex version's documentation for the field names).

ChatGPT: install Datadog's plugin and connect with OAuth (US1 only while it's in preview).

## GitHub MCP server, read-only

- **Remote:** `https://api.githubcopilot.com/mcp/`, with the header `X-MCP-Readonly: true` (or the
  `/readonly` URL). OAuth, or a fine-grained token in `GITHUB_PAT`.
- **Local:** `ghcr.io/github/github-mcp-server` with `GITHUB_READ_ONLY=1` and
  `GITHUB_PERSONAL_ACCESS_TOKEN`.
- **Fine-grained token:** only the team's repositories; read access to Contents, Pull requests,
  Issues, Actions and Metadata; an expiry date.

Claude Code, `.mcp.json`:

```json
{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": {
        "Authorization": "Bearer ${GITHUB_PAT}",
        "X-MCP-Readonly": "true"
      }
    }
  }
}
```

VS Code, `.vscode/mcp.json` (add to `servers`; with no token configured, VS Code signs in with
OAuth):

```json
"github": {
  "type": "http",
  "url": "https://api.githubcopilot.com/mcp/readonly"
}
```

Codex, `~/.codex/config.toml` (check your Codex version's documentation for the field names):

```toml
[mcp_servers.github]
url = "https://api.githubcopilot.com/mcp/readonly"
bearer_token_env_var = "GITHUB_PAT"
```

## Block the write tools (Claude Code)

`.claude/settings.json`, so a write needs a person even if something asks for one:

```json
{
  "permissions": {
    "deny": [
      "mcp__github__create_*",
      "mcp__github__update_*",
      "mcp__github__delete_*",
      "mcp__github__merge_*",
      "mcp__github__push_*",
      "mcp__github__add_*",
      "mcp__github__assign_*",
      "mcp__github__fork_*",
      "mcp__github__request_*",
      "mcp__github__submit_*",
      "mcp__github__dismiss_*",
      "mcp__github__mark_*",
      "mcp__github__run_*",
      "mcp__github__rerun_*",
      "mcp__github__cancel_*",
      "mcp__github__*_write",
      "mcp__github__star_*",
      "mcp__github__manage_*",
      "mcp__datadog__create_*",
      "mcp__datadog__upsert_*",
      "mcp__datadog__delete_*",
      "mcp__datadog__edit_*",
      "mcp__datadog__recover_*",
      "mcp__datadog__execute_code_write"
    ]
  }
}
```

The names assume the servers are called `github` and `datadog`: use the names you configured.
List the servers' tools first (`/mcp` in Claude Code), add any other write tool by name, and check
each rule matches at least one listed tool: a rule that matches nothing protects nothing.
Servers installed through a plugin are named `mcp__plugin_<plugin>_<server>__<tool>`.

In other tools: VS Code lets each person turn off individual tools in the chat's tool picker;
Codex can leave tools out per server (`disabled_tools`, in recent versions). Where a tool has no
such setting, the read-only connections above are the protection.

## Check each connection

One harmless read each: list one Datadog monitor; read one repository's README through GitHub.
