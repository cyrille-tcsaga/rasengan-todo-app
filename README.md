# Rasengan Server App

A backend app built on [@rasenganjs/server](https://github.com/rasengan-dev/rasenganjs/tree/main/packages/framework/rasengan-server) — controllers, modules, and dependency injection — organized **feature-based**.

## Getting started

```bash
bun install
bun run dev
```

The server starts on `http://localhost:3000`.

## Project structure

Code is organized by feature rather than by technical layer: each feature owns its controller, service, module, and any feature-scoped middleware in a single directory under `src/`.

```
src/
  main.ts             # bootstrap() entry point
  app.module.ts        # root module, imports feature modules
  hello/
    hello.controller.ts
  todo/
    todo.controller.ts
    todo.service.ts     # Provider — in-memory Todo storage + logic
    todo.model.ts        # Todo type
    todo.module.ts       # defineModule, prefix: /api
    middlewares/
      validate-todo-body.middleware.ts # route-level: validates POST body
```

## API

### Hello (`src/hello/`)

| Method | Path      | Description     |
| ------ | --------- | --------------- |
| GET    | `/`       | Welcome message |
| GET    | `/health` | Health check    |

### Todo (`src/todo/`, prefixed with `/api`)

| Method | Path             | Description                           |
| ------ | ---------------- | ------------------------------------- |
| GET    | `/api/todos`     | List all todos                        |
| GET    | `/api/todos/:id` | Get a single todo                     |
| POST   | `/api/todos`     | Create a todo (`{ "title": string }`) |
| PATCH  | `/api/todos/:id` | Update a todo (`title` and/or `done`) |
| DELETE | `/api/todos/:id` | Delete a todo                         |

Todos are stored in memory (`TodoService`) — state resets on every server restart.

`todo.http` at the repo root has ready-to-run requests for every endpoint (works with the VS Code REST Client extension or IntelliJ/WebStorm's built-in HTTP client).

## Scripts

- `bun run dev` — start the dev server with file watching
- `bun run build` — bundle the server for production
- `bun run start` — run the production build

## Learn more

See the [@rasenganjs/server docs](https://github.com/rasengan-dev/rasenganjs/tree/main/packages/framework/rasengan-server) for controllers, modules, DI, and middleware.
