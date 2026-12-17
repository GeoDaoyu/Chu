# @geodaoyu/chu-store

Chu 的 Zustand 状态仓库。

## 使用

```js
import useViewStore from '@geodaoyu/chu-store/useViewStore';
import useLayerTreeStore from '@geodaoyu/chu-store/useLayerTreeStore';
```

包根入口还导出了 `createLayerTreeStore` 与 `withMiddlewares`：

```js
import { createLayerTreeStore, withMiddlewares } from '@geodaoyu/chu-store';
```

## 开发

```bash
pnpm build        # 构建到 dist
pnpm build:watch  # 监听构建
```
