# Portfolio Studio

Sanity Studio for the portfolio site, with a reusable **Project detail page** template built from the `portfolio-project-page` skill.

## Run

```bash
cd studio
npx sanity dev      # http://localhost:3333
```

Dependencies are installed at the repo root (`sanity`, `@sanity/icons`, `styled-components`), so there is no separate install step.

## Creating a project detail page

In the Studio, **Create new → Project detail page**. The document opens with the 10 skill blocks laid out as collapsible sections in order:

1. Header — name, one-line summary, role, team, dates, status, links
2. Hero demo — recording/screenshot, try-it link, demo login
3. The problem — who, before, why it hurt, constraints
4. What I built — features as "[User] can [action], so [benefit]"
5. Results — measured number, real feedback, or honest learning
6. Architecture — diagram + why it is shaped that way
7. Key decisions — options, choice, reason, cost
8. Hardest problem — symptom, what I tried, cause, fix
9. Quality and code — tests, errors, security, performance, tour
10. What I'd change & what's next — past: limits, lessons, things you'd redo · future: planned features/improvements/fixes (live & prototype only, labelled as plans) · truthful one-line AI disclosure · optional "How I used AI" entries (what the AI said it did → what the code really did → what would have shipped → what I changed + the test)

Ongoing projects also get a **Next up** one-liner in block 1 (the 30-second read); it is hidden for archived projects.

Repeatable blocks start with one empty item ready to fill. Leave any block empty to hide it — no filler content.

## Files

- `schemaTypes/documents/project.ts` — the 10 blocks as fieldsets + fields
- `schemaTypes/objects/*` — block shapes (feature, keyDecision, …)
- `templates.ts` — the `project-detail-page` initial-value template
- `sanity.config.ts` — registers schema, structure, and template (hides the bare `project` template)
- `structure.ts` — Studio desk order (Projects, Reviews)

## Deploy

```bash
npx sanity deploy
```
