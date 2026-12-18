# @geodaoyu/chu-cli

Scaffolding CLI for creating [Chu](https://github.com/GeoDaoyu/Chu) WebGIS projects.

## Usage

```bash
pnpm dlx @geodaoyu/chu-cli@latest create
```

The command prompts for a project name and a template:

- `scene-pro` — 三维一张图
- `map-pro` — 二维一张图

After generation:

```bash
cd <project-name>
pnpm install
pnpm start
```

## Development

```bash
pnpm build
```

Requires Node.js >= 22.12.0.

## Links

- Repository: https://github.com/GeoDaoyu/Chu
- Issues: https://github.com/GeoDaoyu/Chu/issues
