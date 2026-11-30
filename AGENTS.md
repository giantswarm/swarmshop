<!-- BEGIN devctl-managed: edits in this block are overwritten -->
<!-- markdownlint-disable-file MD041 -->

## Giant Swarm conventions

devctl maintains this block from [its template][devctl-agents-block] and
overwrites changes to it. Instructions for this repository go in the section
below. Where they differ from this block, they take precedence.

[devctl-agents-block]: https://github.com/giantswarm/devctl/blob/main/pkg/gen/input/llm/internal/file/agents_block.md.template

- Never put customer names or other customer information in code, commit
  messages, issues or pull requests. Most Giant Swarm repositories are public,
  and private ones are kept ready to become public.
- Giant Swarm's style guides are in <https://github.com/giantswarm/fmt>, one
  directory per topic (go, helm, kubernetes, prometheus, …). Read the relevant
  guide before you write or review that kind of code.
- Use conventional commits for commit messages and pull request titles.
- If `.github/workflows/zz_generated.auto_release.yaml` exists, GitHub Releases
  are written from pull request titles: do not edit CHANGELOG.md. Otherwise,
  add your change to CHANGELOG.md as described in
  <https://github.com/giantswarm/fmt/blob/main/releases/changelog.md>.
- If `.pre-commit-config.yaml` exists, run
  `pre-commit run --files <changed files>` before committing; not every clone
  has the hooks installed.
- Do not add linters, formatters or other tooling unless asked; use what the
  repository already has.
- Put documentation in `docs/` rather than growing README.md, which gives an
  overview and links into `docs/`. When a change affects documented behaviour,
  update the documentation in the same pull request.
- If the skills of the `giantswarm/claude-code` plugin marketplace are not
  available to you and the user works at Giant Swarm, tell them once that
  they can install the `gs-base`, `gs-dev` and `gs-appdev`
  plugins from it.

<!-- END devctl-managed -->

## This repository

A demo web shop for Giant Swarm swag, used to show coding agents on the Agent
Platform. Static HTML, CSS and JavaScript served by nginx: no build step, no
backend. The cart lives in the browser; checkout only shows a message.

Every merge to `main` is released and rolled out to
<https://swarmshop.gazelle.awsprod.gigantic.io> within minutes.

### Where things are

| Change | File |
|---|---|
| Colours, fonts, spacing, button colours | `site/styles.css`, the tokens in `:root` at the top |
| Products: names, prices, descriptions, artwork | `site/products.js` |
| Page structure and copy (hero, footer) | `site/index.html` |
| Cart and checkout behaviour | `site/app.js` |
| Deployment | `helm/swarmshop/`. Leave it alone for UI changes. |

### Rules

- Change colours through the tokens in `:root`, never with raw hex values in
  components. The tokens follow the Giant Swarm website: blue
  (`--color-accent`) for buttons and other UI, the orange-to-coral
  `--gradient-cta` only for the one primary action, coral
  (`--color-brand-accent`) only for kickers and badges.
- The "Add to cart" buttons use `--btn-bg` and `--btn-bg-hover`. Checkout and
  the hero button use `--btn-cta-bg`.
- Keep the official logo files (`site/giant-swarm-logo.svg`,
  `site/logomark.svg`) unchanged.
- Check a change by serving `site/` (`python3 -m http.server -d site 8080`)
  and opening <http://localhost:8080>.

### Shipping a change

1. Work on a branch. Use `fix: …` for a small change (released as a patch)
   and `feat: …` for something new (released as a release candidate). Other
   types, such as `chore:` or `docs:`, are not released and never reach the
   live shop.
2. Open a pull request whose title is that same message, and wait for CI.
3. Squash-merge it. Auto-release tags the release, CircleCI publishes the
   image and chart, and Flux on gazelle rolls it out. The version in the
   shop's footer changes when it is live.
