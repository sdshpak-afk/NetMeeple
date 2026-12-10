# NetMeeple

A virtual tabletop (VTT) for playing tabletop role-playing games online with a small group (4–6 people). The first supported game system is Cyberpunk RED.

> 🚧 **Status: early development.** Stage 0 (project foundation) is in progress. There are no game features yet.

## Planned MVP

- Sign up as a GM or a player and join a session via an invite link.
- Real-time chat in the session.
- **Server-side dice rolls**: the server rolls the dice, so results can't be faked in the browser.
- A shared roll log and automatic session saving.

See [docs/mvp.md](docs/mvp.md) for user stories and what is out of scope.

## Tech stack

| Layer    | Technologies                                                 |
| -------- | ------------------------------------------------------------ |
| Frontend | React, Vite, TypeScript                                      |
| Backend  | NestJS, TypeScript (PostgreSQL and Socket.IO planned)        |
| Shared   | `@netmeeple/shared`: code shared by the frontend and backend |
| Tooling  | pnpm workspaces, ESLint, Prettier, Vitest                    |

## Project structure

```
apps/web          React + Vite client
apps/server       NestJS server
packages/shared   Shared types and constants
docs/             Product and architecture docs
```

## Getting started

Requirements: Node.js 24 (see `.nvmrc`) and pnpm (enabled via corepack).

```bash
nvm use
corepack enable
pnpm install
pnpm dev
```

`pnpm dev` starts the shared package in watch mode, the web client (Vite prints its URL), and the server on http://localhost:3000.

## Scripts

| Command                             | Description                            |
| ----------------------------------- | -------------------------------------- |
| `pnpm dev`                          | Run all packages in development mode   |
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
