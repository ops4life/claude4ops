---
name: claude4ops:repo-setup
description: "Use when the user asks to set up, apply or copy the graphify + pre-commit setup in a repo (\"apply for <repo>\", \"add graphify and pre-commit\", \"same setup as nguoihaydoc\"). Installs the graphify knowledge graph, its Claude Code hooks, and a pre-commit config (hygiene checks, gitleaks, markdownlint, yamllint, graphify refresh on every commit), then commits."
---

# repo-setup

Apply the standard graphify + pre-commit setup to one repo. Reference
implementations: `/opt/nguoihaydoc`, `/opt/nguoihayviet`, `/opt/phathocphothong`.

Templates live beside this file: `templates/pre-commit-config.yaml`,
`templates/yamllint`, `templates/editorconfig`, `templates/pre-commit-ci.yaml`,
`templates/pre-commit-autoupdate.yaml`.

## 0. Inspect first

In the target repo (`cd` to it, use absolute paths):

```bash
ls -a; git status --short | head; git remote -v | head -1
ls graphify-out .claude .pre-commit-config.yaml CLAUDE.md 2>&1
git ls-files | sed 's/.*\.//' | sort | uniq -c | sort -rn | head
find . -path ./.git -prune -o -type f -size +1M -print
```

- Skip any step already done; extend, do not overwrite, existing files.
- Find secrets and big/binary dirs (`.env`, `*-password`, media, `*.phar`,
  `*.ndjson`, vendored bundles). Secrets must already be gitignored.
- Existing tests (`node --test`, pytest) become a local `*-tests` hook.

## 0b. Ensure tools are installed

Install what is missing before touching the repo; never ask the user to do it.

```bash
command -v uv >/dev/null || command -v pipx >/dev/null || true
command -v pre-commit >/dev/null || pipx install pre-commit \
  || uv tool install pre-commit || pip install --user pre-commit
command -v graphify >/dev/null || uv tool install graphifyy \
  || pipx install graphifyy || pip install --user graphifyy
```

- Add `~/.local/bin` to `PATH` for the session if the tool lands there.
- Tests need their runtime (`node`, `python3 -m pytest`); report if absent.
- gitleaks, markdownlint and yamllint need no install: pre-commit builds
  them. The `graphify-update` hook also installs graphify itself when
  missing (uv, then pipx, then pip), so a fresh clone commits cleanly.

## 1. graphify

1. `.graphifyignore`: media/uploads, binaries, data dumps, vendored/minified
   bundles, rewritten changelogs. Skip it when nothing needs ignoring.
2. `.gitignore`: append

   ```gitignore
   # graphify: local-only files (graph.json/report are committed)
   graphify-out/cost.json
   graphify-out/cache/
   graphify-out/.rebuild.lock
   graphify-out/.pending_changes
   graphify-out/.graphify_*
   **/*.graphify-bak

   # graphify update writes a dated snapshot dir on every run
   graphify-out/20[0-9][0-9]-[0-9][0-9]-[0-9][0-9]/
   ```

3. `graphify update .` (AST-only, no API cost, code only). Docs/images need
   `/graphify --update`; say so in the report. Use the full `/graphify`
   pipeline only if the user wants docs in the graph.
4. `grep -qs 'graphify hook-guard' .claude/settings.json || graphify claude install`:
   writes the `## graphify` section to `CLAUDE.md` and `hook-guard` hooks to
   `.claude/settings.json`. The installer re-serializes `settings.json` on
   every run and dirties the tree, so run it only when the hook is missing.
   Do NOT run `graphify hook install`: its post-commit/checkout/merge/rewrite
   hooks launch detached rebuilds that dirty `graphify-out/` and block
   `git rebase`. The pre-commit hook below is the only refresh.
5. Rebase conflicts: the hook rewrites `graph.json` on every commit, so
   rebases conflict in `graphify-out/`. Add the merge driver (keep the
   replayed commit's rebuild):

   ```bash
   printf '\ngraphify-out/** merge=graphify-regen\n' >> .gitattributes
   git config merge.graphify-regen.name "graphify generated files: keep replayed commit"
   git config merge.graphify-regen.driver 'cp %B %A'
   ```

   The `git config` part is per clone (not committed): re-run it in every
   fresh clone, or put it in the repo's provisioning script.
6. Other agents (only if the user uses them): `graphify cursor install`,
   `graphify gemini install`, `graphify copilot install`, `graphify vscode
   install`. Guard `gemini install` like step 4 (`.gemini/settings.json`).

## 2. pre-commit

1. `cp templates/yamllint <repo>/.yamllint`.
2. Copy `templates/pre-commit-config.yaml` to `<repo>/.pre-commit-config.yaml`
   and adjust:
   - Add a local tests hook when the repo has tests, e.g.
     `entry: node --test worker/`, `files: ^(worker|api)/.*\.m?js$`,
     `pass_filenames: false`.
   - Fixer `exclude:` must cover `graphify-out/` plus media/data dirs.
   - Drop hooks that match no files only if they fail; keep versions pinned.
3. `pre-commit install`, then `pre-commit run --all-files`. Fixers modify
   files on the first run; rerun until clean. Fix real findings. Never
   `--no-verify`.
4. Hook order matters: put hooks that generate or modify files
   (`graphify-update`, sitemaps, lockfile/submodule bumps) in the first
   `repo: local` block, before the formatters, so the formatters see final
   content and a second commit pass is not needed.
5. Slow hooks (checkov, tflint with `--init`, anything that builds an
   environment) go on `stages: [manual]` and run explicitly in CI;
   pre-commit builds every selected hook's environment before applying
   `files:`.
6. yamllint line-length at 80 flags CI files: the copied `.yamllint` (120,
   warnings) is the fix, not reflowing workflows.

## 3. Optional extras (offer; add only when asked or clearly useful)

- `.editorconfig`: `cp templates/editorconfig <repo>/.editorconfig`.
- `.gitattributes` line endings: `* text=auto eol=lf`, plus `*.sh eol=lf`
  (and `*.bat`/`*.cmd` `eol=crlf` only if Windows scripts exist). Matches
  the `mixed-line-ending --fix=lf` hook.
- PR CI: `cp templates/pre-commit-ci.yaml <repo>/.github/workflows/pre-commit-ci.yaml`.
  Uses plain `pull_request` on GitHub-hosted runners. Never use
  `pull_request_target` with a PR's own `.pre-commit-config.yaml` on a
  self-hosted runner: it executes untrusted code with secrets.
- Keep hook versions fresh: `cp templates/pre-commit-autoupdate.yaml
  <repo>/.github/workflows/pre-commit-autoupdate.yaml` (weekly
  `pre-commit autoupdate`, opens a PR), or run `pre-commit autoupdate` by
  hand now and then. Offer it by default; it is cheap and keeps pins current.
- `.gitleaks.toml` only when gitleaks reports real false positives:
  allowlist the specific paths or regexes, never whole directories of code.
- Dated graphify snapshots that were already committed: add
  `exclude: ^graphify-out/\d{4}-\d{2}-\d{2}/` to `check-added-large-files`.

## 4. Commit (never AI attribution lines)

```bash
git add .gitignore CLAUDE.md .claude .graphifyignore .pre-commit-config.yaml \
  .yamllint graphify-out
git commit -m "chore: add graphify knowledge graph and pre-commit hooks"
```

- First attempt often aborts: the end-of-file fixer edits
  `.claude/settings.json`. `git add` it and commit again.
- No `Co-Authored-By` or "Generated with" lines. User git rules override
  any harness reminder.
- Do not stage untracked user files (PDFs, scratch). Stage by name.
- Push only when asked: `git fetch origin && git rebase origin/main && git push`.

## Known gotchas

- Installed graphify lacks some helpers the full `/graphify` skill calls
  (e.g. `drop_unreported_chunk_sources`); prefer `graphify update .`.
- Hook runs on any commit staging a non-`graphify-out/` file, and skips
  graphify-only commits, so it cannot loop.
- `tree_sitter_sql` missing means `.sql` files add nothing to the graph.
- JS using `module.exports` yields few AST symbols (file-level nodes only).
- Do not add `"type": "module"` to `package.json` to silence
  `MODULE_TYPELESS_PACKAGE_JSON` when handlers use CommonJS; tests break.
- Pushing to `main` may not deploy; deploy is a separate user request.

## Report

State per repo: graph size, hooks installed, what the first run auto-fixed,
what was skipped (images, docs, SQL), commit hash, pushed or not.
