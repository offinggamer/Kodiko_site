# AGENTS.md

Guidance for AI agents working in this repository.

## Project status

**Kodiko_site** is currently a skeleton repository. As of the initial commit, it contains only `README.md` (title: `# Kodiko_site`). There is no application source, dependency manifest, build tooling, tests, or service configuration.

## Cursor Cloud specific instructions

### Services

| Service | Required? | Notes |
|---------|-----------|-------|
| *(none)* | — | No runnable application or backend exists in this repo yet. |

### Lint / test / build / run

No project-specific commands are defined. Once application code and tooling are added (for example `package.json`, `Makefile`, or `docker-compose.yml`), document the standard commands here and in `README.md`.

### Environment

- Workspace root: `/workspace`
- Default branch: `main`
- Remote: `github.com/offinggamer/Kodiko_site`
- VM provides Node.js and Python; no project-level runtime version is pinned until a manifest is added.

### Gotchas

- Do not assume a tech stack from the repo name alone; inspect manifests and source directories after they are added.
- End-to-end or smoke testing is not possible until an entrypoint (dev server, static site, API, etc.) exists.
