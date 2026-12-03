# {{TITLE}}

The `{{SLUG}}` module of [SRE education](../../README.md), in the **{{TRACK}}** track.

> **Status: placeholder.** The sessions are outlines on the 45-minute template: replace every
> `<Placeholder>` box and template line, then set `"status": "draft"` in `package.json`.

{{DESCRIPTION}}

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
{{SESSION_ROWS}}

## Commands

Install once at the repository root (`npm ci`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run build       # every session, into dist/
npm run check       # one title and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## Before it's ready

- [ ] Write every session: replace the `<Placeholder>` boxes and the template's lines.
- [ ] `npm run check` at the repository root passes (structure, 45-minute plans, language).
- [ ] Check every slide in a browser with all clicks revealed.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Set `"status": "draft"` in `package.json`, then `"ready"` after review.
