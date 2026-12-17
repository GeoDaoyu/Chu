# @geodaoyu/chu-lib

Chu 核心能力库，提供图层操作、图层树数据与天地图底图等基础能力。

## 安装

```bash
pnpm add @geodaoyu/chu-lib @arcgis/core
```

`@arcgis/core` 是 peer dependency，由宿主应用提供。

## 使用

```js
import {
  addLayer,
  getDefaultCheckedKeys,
  getLayerInfo,
  goToFullExtent,
  hasLayer,
  removeLayer,
} from '@geodaoyu/chu-lib';
```

主要导出：

- `hasLayer` / `addLayer` / `removeLayer`：按 id 查询、添加、移除图层
- `createLayer`：按图层配置创建 ArcGIS 图层
- `goToFullExtent`：缩放到图层范围
- `getLayerInfo` / `getDefaultCheckedKeys`：图层树数据查询
- `createTianDiTuBasemap` / `isTianDiTuConfigured`：天地图底图

## 目录结构

```
src/
└── core/
    └── layer/
        ├── createLayer.js            # 图层工厂
        ├── operation.js              # 图层操作
        ├── treeData.js               # 图层树数据查询
        └── customLayer/TianDiTuLayer/ # 天地图自定义图层与底图
```

## 开发

```bash
pnpm build        # 构建到 dist
pnpm build:watch  # 监听构建
```

发布产物是 `dist` 下的 ESM，源码不随 npm 包发布。
