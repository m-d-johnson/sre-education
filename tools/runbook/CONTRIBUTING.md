# Contributing

Contributions are welcome. Before submitting a pull request, please read the following guidelines.

## No proprietary information

This is a public repository. Do not include any proprietary information in your contributions. This means:

- **No real company names, service names, or product names.** Use fictional examples. The existing template uses invented services like `sol`, `lux`, and `moon` — follow the same approach.
- **No real contact details.** Do not include real email addresses, phone numbers, Slack channels, or PagerDuty services. Use obvious placeholders (`support@example.com`, `+44 0000 000000`) or `[placeholder]` tokens.
- **No real infrastructure details.** Do not reference real AWS accounts, Kubernetes clusters, database names, internal URLs, or API keys.
- **No internal process details.** Keep procedures generic enough to be useful to any organisation. Do not describe workflows that are specific to your employer.
- **No customer names.** The fictional customer list in the template exists to demonstrate the format. Do not replace it with real customers.

If you are unsure whether something counts as proprietary, it probably does. Leave it out.

## Template content

- Example content should be realistic enough to be useful as a starting point but clearly fictional. Someone reading the template should immediately understand that the content needs to be replaced.
- Each optional section file must start with a `## Heading` on the first line. No YAML frontmatter, no `---` separators.
- Use a numeric prefix on section filenames to control ordering. Leave gaps in the numbering to make it easy to insert new sections later.
- Keep placeholder tokens in a consistent format: `` `[description]` `` for values the user must fill in.

## Code

- Dependencies are managed with uv (`pyproject.toml` and `uv.lock`; run `uv lock` after changing them). `maker.py` has no dependencies beyond the Python standard library. `builder.py` depends on `InquirerPy` for its interactive terminal UI. The `--datadog` flag requires `requests`, which is an optional extra.
- Do not add dependencies unless there is a strong reason.
- Generated output should be valid markdown that renders correctly on GitHub.
- If you change the assembly logic, verify that the output still matches expectations by generating a runbook and inspecting it.
