# Portfolio

The personal site of Amayyas Aouadene: who I am, what I have built and how to reach me. It is made for recruiters and written in French.

The site is being built in the open, issue by issue, in the [`v1` milestone](https://github.com/Amayyas/Portfolio/milestone/1).

## Stack

- [Astro 7](https://astro.build) builds a static site, in strict TypeScript
- [Tailwind CSS 4](https://tailwindcss.com), with the colours, text sizes and spacing of the site in [`src/styles/global.css`](src/styles/global.css)
- [Overpass](https://github.com/RedHatOfficial/Overpass), downloaded during the build and served by the site itself
- ESLint, with accessibility rules, and Prettier
- [Playwright](https://playwright.dev) and [axe](https://github.com/dequelabs/axe-core) test the built site on a computer and on a phone, and [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) scores every page
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) hosts the site, set up in [`cloudflare.config.ts`](cloudflare.config.ts)
- GitHub Actions for the checks, and [release-please](https://github.com/googleapis/release-please) for the releases

## Run it

You need Git and [Node.js 24](https://nodejs.org), which comes with npm.

```sh
git clone https://github.com/Amayyas/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

The site is then on <http://localhost:4321>.

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Starts the site and reloads it at each change |
| `npm run build`        | Builds the site into `dist/`                  |
| `npm run preview`      | Serves the built site                         |
| `npm run lint`         | Looks for mistakes and accessibility problems |
| `npm run format`       | Formats every file                            |
| `npm run format:check` | Checks the format without changing anything   |
| `npm run check`        | Checks the types                              |
| `npm test`             | Tests the pages and the links in browsers     |
| `npm run lighthouse`   | Scores every page with Lighthouse             |

`npm test` needs its browsers, to download once with `npx playwright install chromium webkit`. `npm run lighthouse` uses the Chrome of the computer.

## How a release works

1. Every commit follows [Conventional Commits](https://www.conventionalcommits.org). A hook checks the message on the computer, and the CI checks it again on the pull request.
2. When a `feat:`, `fix:` or `perf:` commit reaches `main`, release-please opens a release pull request, or updates the one already open. It holds the next version number and the changelog.
3. Merging that pull request creates the tag and the [GitHub release](https://github.com/Amayyas/Portfolio/releases), then moves the `production` branch to the released commit.
4. Cloudflare builds and deploys `production`. The page shows the version that is online.

Cloudflare builds every other branch as a preview, and comments on the pull request with its link. No Cloudflare secret is stored on GitHub. The Cloudflare check is not a required one, so that an outage there does not block a release.

Nobody types a version number. Versions stay in 0.x until the `v1` milestone is finished.

## Protection of `main`

Nothing reaches `main` without a pull request and green checks, and nobody can bypass it. The rules are in [`.github/rulesets/main.json`](.github/rulesets/main.json), and GitHub does not read this file by itself. This command applies it the first time:

```sh
gh api repos/Amayyas/Portfolio/rulesets --method POST --input .github/rulesets/main.json
```

After a change, update the ruleset with the number that `gh ruleset list` gives:

```sh
gh api repos/Amayyas/Portfolio/rulesets/<number> --method PUT --input .github/rulesets/main.json
```

[AGENTS.md](AGENTS.md) describes the whole way of working, from the issue to the merge.

## Licence

The [MIT licence](LICENSE) covers the code only: you can reuse it, even in your own portfolio.

It does not cover the texts, the photos and the CV. They are © Amayyas Aouadene, all rights reserved: please do not reuse them without asking.
