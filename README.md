# Project name

One sentence on what this project does and who it is for.

**Live:** https://example.rajatweb.io · **Case study:** https://rajatweb.io/projects

![Screenshot](docs/screenshot.png)

## Stack

- React 19 + TypeScript, built with Vite
- Vitest + Testing Library
- Hosted on Cloudflare Workers (static assets)

## Run it locally

```bash
nvm use            # Node 22
npm install
cp .env.example .env.local
npm run dev
```

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Typecheck and build to `dist/`  |
| `npm test`          | Run the tests once              |
| `npm run lint`      | Lint with ESLint                |
| `npm run typecheck` | Typecheck without building      |
| `npm run format`    | Format everything with Prettier |

## Architecture

Describe the main parts and how data flows between them.

## Deploying

Hosted on Cloudflare Workers (static assets). `wrangler.jsonc` tells Wrangler to upload `dist/` and to serve `index.html` for unknown paths.

The repo is connected in the Cloudflare dashboard (Workers & Pages → Create → Import a repository) with:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Environment variable: `NODE_VERSION` = `22`

Every push to `main` deploys; other branches get preview URLs. CI on GitHub runs lint, format check, typecheck, tests and build on every pull request. Its deploy job stays off unless the repo variable `DEPLOY_FROM_ACTIONS` is `true` and the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set.

## Starting a new project from this template

1. Create the repo from this template in the `rajatweb-io` GitHub organisation.
2. Set the name, tagline and links in `src/project.config.ts`.
3. Update the title, description, URLs and Open Graph image in `index.html`.
4. Rename the package in `package.json` and rewrite this README.
5. Set `name` in `wrangler.jsonc`, import the repo in Cloudflare (Workers & Pages), then add the custom domain.
6. Work through the launch checklist below before announcing it.

### Launch checklist

- [ ] Own repo in the `rajatweb-io` organisation; description and topics set
- [ ] Deployed with preview deploys on pull requests
- [ ] Custom subdomain with HTTPS
- [ ] Lighthouse 90+ on mobile; zero axe violations; works at 360 px and in dark mode
- [ ] Demo data or a demo login; no empty states for first-time visitors
- [ ] README complete (screenshot, live link, stack, how to run, architecture)
- [ ] Case study written and added to rajatweb.io's projects data file
- [ ] 60-second video, screenshots, Open Graph image
- [ ] Announced on LinkedIn; added to Upwork/Contra and the resume
- [ ] New reusable pieces promoted into Argent or an npm package

## Licence

MIT © Rajat Kumar
