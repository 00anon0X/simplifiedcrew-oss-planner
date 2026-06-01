# SimplifiedCrew OSS Launch Planner

SimplifiedCrew turns a rough open-source idea into a GitHub-ready project plan: README structure, starter issues, repo checklist, contribution docs, launch checklist, and an OSS readiness score.

It is intentionally browser-only for the MVP. No account, no backend, no API keys, no fake AI claims.

## Features

- Project intake form for name, description, audience, stack, type, license, differentiator, and stage
- Deterministic README.md generator
- Starter GitHub issues with labels and acceptance criteria
- Repo file checklist grouped by required/recommended/optional
- CONTRIBUTING.md starter
- OSS readiness score
- Copy-to-clipboard and markdown download actions
- LocalStorage draft persistence
- Responsive Linear-style dark UI

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Production server

```bash
HOST=127.0.0.1 PORT=3851 npm start
```

Health check:

```bash
curl http://127.0.0.1:3851/health
```

## Deployment target

The app is intended to run behind Caddy at `https://simplifiedcrew.com`.

Required DNS:

```text
simplifiedcrew.com      A      173.234.14.210
www.simplifiedcrew.com  CNAME  simplifiedcrew.com
```

## License

MIT
