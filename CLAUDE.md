# ropelabs.org

RopeLabs teaching property, international audience. Workshop and class
information. Bun + `simple-markdown-builder` + GitHub Pages.

Part of the Tsuri Neko / RopeLabs ecosystem — see `../` umbrella repo and
`../docs/ecosystem.md` for cross-site context and the strong/loose visual-link
model. Note: `ropelabs.be` is a separate, standalone Belgian presence with
non-shibari wellness/movement content; do **not** propagate shibari, kink,
or rope-bondage copy, imagery, or routing into `.be`.

## Writing voice

Canonical voice + topic-placement reference for all rope-sites copy
lives at `../docs/writing-style.md`. Read it before drafting any
content page. RopeLabs has a collective voice (we, the crew),
targets hacker-camp attendees mostly new to rope, and is NOT an SEO
target. Traffic comes from people meeting the collective at events
and in classes, not from search.

## Stack

- Bun runtime + TypeScript
- `simple-markdown-builder` v3.2.0 renders `content/*.md` → `docs/` via its
  `smb` CLI, configured in `smb.config.ts` at the repo root
- HTML templates in `scripts/`: `template.html` and `homepage-template.html`
  hold only what differs between them and pull the rest from
  `scripts/partials/` with `{{> partials/…}}`. The `:root` CSS variables live
  in `scripts/partials/head.html`
- Tailwind 3: `tailwind.config.js` holds the theme, and the `onPagesWritten`
  hook in `smb.config.ts` builds `scripts/site.css` into `docs/css/site.css`
  (gitignored). It only scans `scripts/**/*.html`, so a utility class used in
  `content/*.md` gets no CSS
- Deploy: GitHub Pages on push to `main`, via the reusable workflow in
  `Pezmc/simple-markdown-builder` (pinned to a release tag)
- Prettier via `bun run format`
- `.claude/hooks/` — pre-tool gstack-check hook

Scripts: `bun run dev` (watch), `bun run build:pages`, `bun run build:clean`,
`bun run test`, `bun run format`.

## Testing

`bun run test` — `smb build --clean`. It renders every page and fails on any
relative internal link, or any local `src`/`srcset` asset, that does not
resolve. `--clean` is load-bearing:
generated HTML is gitignored and never pruned, so without it a stale
`docs/*.html` left over from a deleted page satisfies a link that would 404 on
a fresh Pages checkout.

Absolute URLs are NOT checked, `https://ropelabs.org/…` included, so the three
event links on the homepage can rot silently and a same-site link written in
full skips the check. `ci.yml` runs it on every pull request, and the reusable
Pages workflow's build step runs the same check on push to `main`, so a broken
link that reaches `main` fails the deploy and leaves the live site frozen on the
previous build. There is no unit-test framework;
`smb.config.ts` is untested.

Deferred infrastructure work is tracked in `TODOS.md`.

## Content layout

- `content/index.md` — homepage
- `content/donate.md`, `content/why2025.md`, `content/where-to-learn-more.md`,
  `content/rope-and-safety-kit.md` — core pages
- `content/404.md` — not-found page, served by GitHub Pages for any missing
  URL; its links must be root-relative since it renders at any depth
- `content/39c3.md` + `content/39c3/` — event page and its subfolder; nested
  markdown renders recursively

## Design language

Canonical tokens live in `../DESIGN.md` (umbrella). This repo's local
`DESIGN.md` mirrors it with a dated sync note.

- Accent: **rope brown `#623b20`**, the rope in the logo. Not matcha.
  Shares anchors (kinari page, sumi ink, aizome links) with the
  `tsurineko.org` family; the accent is the distinct axis.
- It is wired into `scripts/partials/head.html` as `--color-primary`, shared by
  both templates.
- Markdown can use the `notice` block (see `DESIGN.md`), the `sessions` block
  (see `content/40c3.md`) and the `places` block (see
  `content/where-to-learn-more.md`), and `toc: true` in the front matter adds a
  section list. `DESIGN.md` says when.
- In a `places` block, write a place as `- [Name](url), City - description`
  under its country's `###` heading. Two cities are `City and City`, and the
  place is listed under both. `smb.config.ts` sorts and groups them by city, and
  the build fails on a line it can't read. Only name the language when it isn't
  the country's own.
- Body text fills its lines (`text-wrap: pretty`). Only headings are balanced.

## Voice rules

Dry, concrete, Belgian/British understatement. "Workshop runs two days. You
bring rope, we bring a lesson plan." No emoji, no exclamation marks, no
testimonials, no hero carousels.

## Ecosystem rules

- This is the **international teaching** surface. Kink/shibari framing is
  welcome.
- Cross-links to `tsurineko.org` and `shibari-events.tsurineko.org` are fine.
  Do **not** cross-link to or import content from `ropelabs.be` — treat it as
  an unrelated brand that happens to share tooling.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill
tool. Skills have multi-step workflows, checklists, and quality gates that
produce better results than an ad-hoc answer. When in doubt, invoke the
skill. A false positive is cheaper than a false negative.

Key routing rules:

- Product ideas, "is this worth building", brainstorming → invoke /office-hours
- Strategy, scope, "think bigger", "what should we build" → invoke /plan-ceo-review
- Architecture, "does this design make sense" → invoke /plan-eng-review
- Design system, brand, "how should this look" → invoke /design-consultation
- Design review of a plan → invoke /plan-design-review
- Developer experience of a plan → invoke /plan-devex-review
- "Review everything", full review pipeline → invoke /autoplan
- Bugs, errors, "why is this broken", "wtf", "this doesn't work" → invoke /investigate
- Test the site, find bugs, "does this work" → run it and use it yourself, then
  report what you saw
- Code review, check the diff, "look at my changes" → invoke /review
- Visual polish, design audit, "this looks off" → open the page yourself at
  desktop and phone width and fix what looks wrong
- Developer experience audit, try onboarding → invoke /devex-review
- Ship, deploy, create a PR, "send it" → invoke /ship
- Merge + deploy + verify → invoke /land-and-deploy
- Configure deployment → invoke /setup-deploy
- Post-deploy monitoring → invoke /canary
- Update docs after shipping → invoke /document-release
- Weekly retro, "how'd we do" → invoke /retro
- Second opinion, codex review → invoke /codex
- Safety mode, careful mode, lock it down → invoke /careful or /guard
- Restrict edits to a directory → invoke /freeze or /unfreeze
- Upgrade gstack → invoke /gstack-upgrade
- Save progress, "save my work" → invoke /context-save
- Resume, restore, "where was I" → invoke /context-restore
- Security audit, OWASP, "is this secure" → invoke /cso
- Make a PDF, document, publication → invoke /make-pdf
- Launch real browser for QA → invoke /open-gstack-browser
- Import cookies for authenticated testing → invoke /setup-browser-cookies
- Performance regression, page speed, benchmarks → invoke /benchmark
- Review what gstack has learned → invoke /learn
- Tune question sensitivity → invoke /plan-tune
- Code quality dashboard → invoke /health

## gstack (required)

This project uses [gstack](https://github.com/garrytan/gstack) for AI-assisted
workflows. A pre-tool hook in `.claude/hooks/check-gstack.sh` verifies it's
installed before work starts. If the hook reports missing:

```bash
git clone --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack
cd ~/.claude/skills/gstack && ./setup --team
```

Use /browse for all web browsing. Use ~/.claude/skills/gstack/... for gstack
file paths.

## GBrain Search Guidance (configured by /sync-gbrain)

<!-- gstack-gbrain-search-guidance:start -->

GBrain is set up and synced on this machine. The agent should prefer gbrain
over Grep when the question is semantic or when you don't know the exact
identifier yet.

**This repo is pinned** to `ropelabs-org` via the `.gbrain-source` file in
the repo root (kubectl-style context). Any `gbrain code-def`, `code-refs`,
`code-callers`, `code-callees`, or `query` call from anywhere under this
worktree routes to that source by default — no `--source` flag needed. Pass
`--source <id>` to scope a query to a sibling repo.

Seven rope-sites sources are indexed (markdown + code where applicable):

| Source ID                      | Path                                                         | Pages |
| ------------------------------ | ------------------------------------------------------------ | ----- |
| `rope-sites-umbrella`          | umbrella docs (`docs/` + root CLAUDE.md/DESIGN.md/README.md) | ~6    |
| `tsurineko-org`                | tsurineko.org                                                | ~45   |
| `shop-tsurineko-org`           | shop.tsurineko.org                                           | ~208  |
| `shibari-events-tsurineko-org` | shibari-events.tsurineko.org                                 | ~28   |
| `ropelabs-org`                 | ropelabs.org                                                 | ~22   |
| `ropelabs-be`                  | ropelabs.be                                                  | ~10   |
| `project-nawa`                 | project-nawa (rope app)                                      | ~239  |

Prefer gbrain when:

- "Where is X handled?" / semantic intent, no exact string yet:
  `gbrain search "<terms>"` or `gbrain query "<question>"`
- "Where is symbol Y defined?" / symbol-based code questions:
  `gbrain code-def <symbol>` or `gbrain code-refs <symbol>`
- "What calls Y?" / "What does Y depend on?":
  `gbrain code-callers <symbol>` / `gbrain code-callees <symbol>`
- Cross-ecosystem semantic questions ("which sites mention kuwairo?"):
  `gbrain search "kuwairo"` — federated default surfaces all 7 sources

Grep is still right for known exact strings, regex, multiline patterns, and
file globs. Run `/sync-gbrain` after meaningful code changes; for ongoing
auto-sync across all worktrees, run `gbrain autopilot --install` once per
machine — gbrain's daemon handles incremental refresh on a schedule.

<!-- gstack-gbrain-search-guidance:end -->
