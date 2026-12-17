# AGENTS.md

This file provides guidance to coding agents when working with code in this repository.

## Repository Overview

Chu is a modern WebGIS framework using a pnpm Monorepo architecture. It consists of UmiJS Max applications (3D Scene and 2D Map) plus shared packages for UI components, widgets, state management, and utilities. The map engine is ArcGIS Maps SDK for JavaScript v5.

## Commands

```bash
# Development
pnpm start              # Build packages, then start scene-pro (3D) dev server
pnpm start:map          # Build packages, then start map-pro (2D) dev server
pnpm dev:packages       # Watch-build all packages (run alongside an app dev server)

# Build
pnpm build              # Build all packages, then scene-pro
pnpm build:map          # Build all packages, then map-pro
pnpm build:packages     # Build all packages only

# Linting & Formatting
pnpm lint               # ESLint + Stylelint
pnpm lint:fix           # Prettier + ESLint fix + Stylelint fix
```

Packages are built with `father` (the CLI uses `tsup`) and publish built ESM from `dist`. Apps resolve workspace packages through their package `exports`, which point at `dist`, so packages must be built before running or building an app. The root scripts above handle this automatically; when iterating on package code, run `pnpm dev:packages` in a separate terminal. Run `pnpm build` inside a package directory to build just that package.

## Architecture

```
apps/
  scene-pro/     # 3D SceneView app (UmiJS Max + ArcGIS SceneView)
  map-pro/       # 2D MapView app (UmiJS Max + ArcGIS MapView)
packages/
  lib/           # @geodaoyu/chu-lib — Core utilities, business logic, layer helpers
  store/         # @geodaoyu/chu-store — Zustand stores (useViewStore, useLayerTreeStore)
  middleware/    # @geodaoyu/chu-middleware — Zustand middleware (log)
  ui/            # @geodaoyu/chu-ui — Shared UI components (Panel, Toolbar, FunctionList)
  widgets/       # @geodaoyu/chu-widgets — ArcGIS-based map widgets (wrappers + custom)
  cli/           # @geodaoyu/chu-cli — Project scaffolding CLI
```

## Key Patterns

**State management** uses Zustand with a `withMiddlewares` helper (`packages/store/src/util/withMiddlewares.js`) that composes store middleware via Ramda's `compose`. The `useViewStore` holds the ArcGIS view instance; `useLayerTreeStore` holds layer tree data and checked keys.

**Map initialization** happens in the app-level `src/widgets/Map/index.js`. It creates an ArcGIS `Map` + `SceneView` (or `MapView` for map-pro), sets `esriConfig.assetsPath` to `'./assets'`, and stores the view in Zustand via `initializeView(view)`. The view is also attached to the container DOM element (`ref.current.view = view`) for ArcGIS map-components usage.

**Post-install**: After `pnpm install`, apps run `max setup` then copy ArcGIS assets from `node_modules/@arcgis/core/assets/` to `public/assets/` via `cpx`.

**Package publishing**: `@geodaoyu/chu-lib`, `@geodaoyu/chu-store`, `@geodaoyu/chu-middleware`, `@geodaoyu/chu-ui`, and `@geodaoyu/chu-widgets` are public packages. Do not mark them `private`; they ship only `dist` via `files`, expose it through `exports`, and build in `prepublishOnly`. Internal dependencies use `workspace:*`, which pnpm rewrites to real versions on publish. Build them (`pnpm build:packages`) before publishing.

**Package CSS**: `@geodaoyu/chu-ui` and `@geodaoyu/chu-widgets` use Less + CSS Modules. Umi only enables CSS Modules for imports that carry a `?modules` query, so their `.fatherrc.ts` adds the query to compiled CSS imports. Keep that Babel plugin when changing package build config.

**Conventional commits** are enforced via commitlint (Angular convention). Types: feat, fix, docs, style, refactor, perf, test, chore, deps.

## Linting Conventions

- ESLint extends `eslint-config-ali` (Alibaba F2E spec) with React rules and Prettier
- Stylelint extends `stylelint-config-standard`
- Prettier uses `prettier-config-ali` with organize-imports and packagejson plugins
- `react/prop-types` is disabled project-wide
- lint-staged auto-fixes on pre-commit via Husky

## Application Structure (per app)

Each app follows UmiJS Max conventions:

- `config/config.js` — Umi config with `hash` history, `antd`, `access`, `model`, `initialState` plugins
- `config/routes.js` — Route definitions with layout
- `src/app.jsx` — Runtime config: `getInitialState`, `rootContainer` (Antd ConfigProvider wrapping)
- `src/access.js` — Access control rules
- `src/layouts/` — Layout components with Map + sidebar shell
- `src/pages/` — Route-level page components
- `src/models/` — Umi models (currently empty, state managed via Zustand instead)
- `src/services/` — API service calls
