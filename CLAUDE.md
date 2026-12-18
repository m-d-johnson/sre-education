@AGENTS.md

# Claude Code

- The project skill `maintain-sre-education` (`.claude/skills/maintain-sre-education/`) is the
  workflow for any curriculum change; Claude Code loads it for curriculum work, or ask for it by
  name. Its `sweep.js` is the browser check for content that runs past the footer.
- The repository is also a Claude Code plugin marketplace (`.claude-plugin/`): the `sre-practice`
  plugin installs the skills in `skills/` and starts the `sre-education` MCP server
  (`mcp/sre-education.mjs`).

<!-- markdownlint-disable-file MD041 -->
