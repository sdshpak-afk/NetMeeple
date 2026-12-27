# NetMeeple

[![CI](https://github.com/sdshpak-afk/NetMeeple/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sdshpak-afk/NetMeeple/actions/workflows/ci.yml)

A virtual tabletop (VTT) for playing tabletop role-playing games online with a small group (4–6 people). The first supported game system is Cyberpunk RED.

> 🚧 **Status: early development.** Stage 0 (project foundation) is in progress. There are no game features yet.

## Planned MVP

- Sign up as a GM or a player and join a session via an invite link.
- Real-time chat in the session.
- **Server-side dice rolls**: the server rolls the dice, so results can't be faked in the browser.
- A shared roll log and automatic session saving.

See [docs/mvp.md](docs/mvp.md) for user stories and what is out of scope.

## Tech stack

| Layer    | Technologies                                                              |
| -------- | ------------------------------------------------------------------------- |
| Frontend | React, Vite, TypeScript                                                   |
| Backend  | NestJS, Prisma, PostgreSQL, TypeScript (Socket.IO planned)                |
| Shared   | `@netmeeple/shared`: types and Zod schemas used by both apps              |
| Tooling  | pnpm workspaces, Docker Compose, GitHub Actions, ESLint, Prettier, Vitest |

## Project structure

```
apps/web          React + Vite client
apps/server       NestJS server
packages/shared   Shared types, Zod schemas, and constants
docs/             Product and architecture docs
```

## Getting started

Requirements:

- Node.js 24 (see `.nvmrc`)
- pnpm (enabled via corepack)
- Docker with Docker Compose

1. Select the Node.js version and enable pnpm:

   ```bash
   nvm use
   corepack enable
   ```

2. Copy the example environment file. The default values work for local development:

   ```bash
   cp .env.example .env
   ```

3. Install dependencies. This also generates the Prisma client:

   ```bash
   pnpm install
   ```

4. Start the database and wait until it is ready:

   ```bash
   pnpm db:up
   ```

5. Start the web client and the server:

   ```bash
   pnpm dev
   ```

6. Open http://localhost:5174. You should see "Ready, database is connected".

The server runs on http://localhost:3000, and the web client proxies `/api` requests to it. Ports 3000, 5174, and 5432 must be free.

## Scripts

| Command                             | Description                            |
| ----------------------------------- | -------------------------------------- |
| `pnpm dev`                          | Run all packages in development mode   |
| `pnpm db:up`                        | Start the database                     |
| `pnpm db:down`                      | Stop the database (your data is kept)  |
| `pnpm build`                        | Build all packages in dependency order |
| `pnpm typecheck`                    | Type-check all packages                |
| `pnpm test`                         | Run tests                              |
| `pnpm lint`                         | Lint the whole repository              |
| `pnpm format` / `pnpm format:check` | Format code / check formatting         |

## Key decisions

Technical decisions for the project foundation are described in [PR #2](https://github.com/sdshpak-afk/NetMeeple/pull/2): the monorepo setup, strict TypeScript, and how the shared package is used by both apps.

## License

The source code is licensed under the [MIT License](LICENSE).

Cyberpunk RED is a trademark of R. Talsorian Games. NetMeeple is an unofficial fan project and is not affiliated with or endorsed by R. Talsorian Games. The project implements game mechanics only and does not include rulebook texts, art, or lore.
