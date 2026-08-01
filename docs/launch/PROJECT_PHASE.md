# Spotted Project Phase

Current phase: UI framework

## Vercel gate

Vercel remains deferred while the public landing page, authentication experience, and core navigation are being shaped and reviewed.

When development formally moves into optimization or production readiness, change the line above to one of:

- `Current phase: Optimization`
- `Current phase: Production readiness`

The OpenClaw watcher `spottedin-c-vercel-phase-gate` will then fire once and record the Vercel readiness milestone in its owner session. It may assess readiness, but it must not create a Vercel project, deploy, change DNS, send notifications, or make account changes automatically.

Planned targets:

- Production: `www.spottedin.co`
- Staging: `staging.spottedin.co`
- Apex: `spottedin.co` redirects to `www.spottedin.co`
- Canonical repository: `Palle017/spottedin-c`
