# Contributing to LIMIA

Thank you for helping. LIMIA is a design system where the accessible path is the easy one, so every contribution is held to that: it has to work with a keyboard, a screen reader and a small screen, in every theme.

Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md) instead of opening an issue.

## Before you start

- **Bugs:** open an issue with the [bug template](https://github.com/lima300/limia/issues/new?template=bug_report.yml). A small reproduction speeds things up.
- **New components or bigger changes:** open a [proposal](https://github.com/lima300/limia/issues/new?template=component_proposal.yml) first and wait for a reply before writing code. A design system lives with its API for a long time, so it's worth agreeing on it first.
- **Typos and small fixes:** go straight to a pull request.

## Set up

You need Node 22.23.4 or newer and pnpm, through Corepack:

```bash
corepack enable
pnpm install
pnpm check          # build, typecheck and tests for every package
```

Tests run in the Google Chrome installed on your machine; Playwright doesn't download browsers.

| Command | What it does |
|---|---|
| `pnpm dev` | Storybook on port 6006 |
| `pnpm dev:docs` / `pnpm dev:site` | Docs site / product site |
| `pnpm evals` | The AI evals: 58 prompts against Claude (about $6 a run; needs a key). `--fake` checks the harness for free |
| `pnpm dev:playground` | AI playground on port 4323; needs `ANTHROPIC_API_KEY` in `apps/playground/.env.local` to generate |
| `pnpm test:e2e` | axe in five themes, visual baselines, reflow at 320px and 30% longer text, on every story |
| `pnpm test:e2e:apps` | axe, reflow and keyboard checks on the docs, the site and the playground |
| `pnpm lighthouse` | Lighthouse on every page of the docs and the site |

## The flow

LIMIA uses GitHub Flow: `main` is always releasable, and every change arrives through a pull request.

1. Fork the repository and create a branch from `main`: `feat/…`, `fix/…`, `docs/…` or `chore/…`.
2. Make the change, with tests and stories (see below).
3. If it changes a published package, add a changeset (see below).
4. Open a pull request against `main` and fill in the template.
5. CI must pass, and a maintainer reviews it. Pull requests are merged with squash, so the history in your branch doesn't need to be tidy.

### Rules every change follows

- **English** in code, comments, docs, commit messages and file names. Only the README also has a Portuguese version: keep `README.md` and `README.en.md` in sync.
- **Tokens only** in component CSS. Stylelint blocks raw values and primitive colors; use semantic roles.
- **Stories** follow [docs/13](docs/13-storybook-stories.md): a description, centered cards, one titled card per variant.
- **Accessibility:** native elements first, React Aria for complex widgets ([ADR 0004](docs/adr/0004-react-aria.md)). Every interactive state works with a keyboard and has a visible focus ring. Record what you tested with screen readers in [`packages/react/ACCESSIBILITY.md`](packages/react/ACCESSIBILITY.md).
- **Visual changes:** update the baselines with `pnpm e2e --update-snapshots`, and delete those of renamed or removed stories.
- **Decisions** that change the architecture get an [ADR](docs/adr/README.md). An accepted ADR is never edited; a new one replaces it.

### Commit messages

Write them in the imperative, in plain English: "Add ButtonLink", "Fix focus ring on dark surfaces". No prefixes (`feat:`) are needed: the changelog comes from the changesets.

## Changesets

A pull request that changes a published package (`@limia-ds/tokens`, `@limia-ds/fonts`, `@limia-ds/react`, `@limia-ds/stylelint-config`) needs a changeset. CI fails without one.

```bash
pnpm changeset
```

Pick the packages and the bump, and write one line for the changelog, for the people who use LIMIA:

| Bump | When | Example |
|---|---|---|
| `patch` | A fix that changes no API | "Tooltip no longer crashes when rendered on the server." |
| `minor` | Something new and compatible | "Add ButtonLink." |
| `major` | Anything that breaks existing code | "Rename Button's `kind` prop to `variant`." |

Until 1.0, a breaking change is a `minor` bump. Changes only to the apps, the docs or CI need no changeset.

## Releases

Maintainers only. The [Release workflow](.github/workflows/release.yml) keeps a "Version Packages" pull request open with the pending version bumps and changelog entries. Merging it releases.

- **Publishing** to npm needs the repository variable `NPM_PUBLISH` set to `true` and an npm token that can publish to the `@limia-ds` scope as the secret `NPM_TOKEN`. Without them, merging the pull request only versions the packages. Packages are published with provenance.
- **Checks on the Version Packages PR:** pull requests opened with the default GitHub token don't start other workflows, so its required checks wouldn't run. Add a fine-grained token with read and write access to contents and pull requests as the secret `RELEASE_TOKEN`, or push an empty commit to that branch.

## Review and merge rules

`main` is protected:

- the CI jobs `check`, `stories`, `apps` and `changeset` must pass, on a branch up to date with `main`, so changes arrive through pull requests;
- pull requests are merged with squash, keeping a linear history;
- nobody can force-push to `main` or delete it;
- only maintainers can merge, and they review every pull request first. The code owners in [CODEOWNERS](.github/CODEOWNERS) are asked for a review automatically.

## License

LIMIA is under the [MIT license](LICENSE). By contributing, you agree that your contribution is licensed the same way.
