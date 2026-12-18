<!-- markdownlint-disable-file MD041 -->
<!-- Shared block "sre-lookup": edit it here, then run npm run skills:sync. -->
- **The team's SRE,** to name as someone the team can ask to review with them. If the
  `sre-education` MCP server is connected, use its `find_sre` tool with the service or team.
  Otherwise use the curriculum site's API,
  `https://sre-education.vercel.app/api/v1/org/services/<id>.json` (the SREs are in `data.sres`),
  or `npm run sre -- service <id>` in a checkout of the curriculum. If the service isn't listed,
  say so and write "your SRE": never guess a name.
