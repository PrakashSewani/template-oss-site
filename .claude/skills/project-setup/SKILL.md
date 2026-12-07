---
name: project-setup
description: Day-zero setup of a repo created from this template: identity, licence, GitHub plumbing, stack or scaffold. Use from /bootstrap, or when .claude/.bootstrapped is missing, docs/product.md still holds prompts, or `{{NAME}}`-style placeholders remain.
---

# Bootstrap (template-oss-site)

Turn a fresh template copy into a named, wired, gated project. No product code is written here. If `.claude/.bootstrapped` exists, stop:
the repo is already bootstrapped.

## Step 1: Identity (ask once, in one batch)
- **Name** (repo slug and display title). Do not invent one.
- **One-line vision**, **who it is for**, **the problem**, **non-goals**, **what success looks like**.
- **Copyright holder** and licence confirmation: **MIT, no CLA** is the default. Confirm the copyright holder's name for the `LICENSE`.
- **Linked repo**: the product repo this site markets (owner/name). The site and the product reference each other.

## Step 2: Fill the repo
Replace every `{{NAME}}`-style placeholder (find them with `grep -rnE "\{\{[A-Z_]+\}\}" --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.claude .`; the `.claude/` files only mention them as documentation):
`{{NAME}}`, `{{TITLE}}`, `{{VISION}}`, `{{OWNER}}` (GitHub login), `{{COPYRIGHT_HOLDER}}`, `{{YEAR}}`, `{{LINKED_REPO}}`.
Write `docs/product.md` (what · who · problem · non-goals · success), `docs/decisions/0001-name-and-vision.md` (accepted), `docs/status.md`
(phase `build`, stack `not started`). Do not leave a placeholder behind; if a value is unknown, ask.

## Step 3: GitHub plumbing
Run `bash scripts/bootstrap.sh`. It preflights and degrades gracefully; relay every warning to the human verbatim. It handles:
the `main` branch (template copies only carry `dev`), default branch, branch protection where the plan allows, secret scanning where
available, merge settings, labels, Dependabot alerts, and the GitHub Project with its *Stage* field (ids saved to `.claude/project.json`).
If it stops on a missing token scope, give the human the exact `gh auth refresh` command it printed and wait.

## Step 4: Stack
The stack is already chosen (Astro, static output, Cloudflare Workers static assets). Do this instead of a stack proposal:

1. **Refresh versions live.** For every dependency in `package.json` run `npm view <pkg> version` (and `npm view <pkg> peerDependencies`
   for `@astrojs/check`, which can lag behind the newest TypeScript). Update the ranges, then `npm install` and **commit `package-lock.json`** (CI uses `npm ci` once it exists; then add `cache: npm` to the `setup-node` step). Update `wrangler.jsonc`'s
   `compatibility_date` to today.
2. **Fill `product.config.json`**: name, tagline, production `siteUrl` (ask for it), linked repo, primary CTA, three real features,
   category/platforms. Delete the sample features. Add `public/og.png` and set `ogImage` only if one exists.
3. **Verify the scaffold works** before touching design: `npm run build` and `npm run typecheck`. Report the observed result.
4. **Set `.claude/checks.json`** -> `build.compile = "npm run build"`, `build.typecheck = "npm run typecheck"` (they were just run).
   Leave `harden.*` for the qa agent. Do not add tests or linters now.
5. **Deploy target** (ask, one question): Cloudflare account and the production domain. Do **not** deploy during bootstrap; first deploy is
   a normal piece of release work.
6. **Design direction** is *not* decided here. The first `/idea` should be "Design direction and brand", handled by the
   `ux-ui-designer` agent through the normal gates.

## Step 5: Close out
1. `touch .claude/.bootstrapped`.
2. Branch `chore/bootstrap`, commit, push, open a PR **into `dev`** (the human merges it; this is the only PR allowed to contain no linked issue).
3. Tell the human what to run next: `/idea <first thing to build>`.

## Anti-patterns
- Choosing a stack before the product brief is written.
- Writing a version you did not resolve live in this session.
- Scaffolding before the human confirmed the choice.
- Leaving a `{{NAME}}`-style placeholder or a `pending` ADR after bootstrap.
- Documenting a command you did not run.
