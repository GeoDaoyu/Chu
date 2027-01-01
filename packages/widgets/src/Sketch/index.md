# Sketch

在地图上绘制和编辑图形，用于标注点、线、面或创建临时测绘结果。

## 前提与注意事项

- 地图容器需要提供 `id="view"` 的视图元素，并且 ArcGIS map-components 上下文要在挂载前准备好。
- 组件渲染 `<arcgis-sketch reference-element="view" />`，不会向底层 ArcGIS 组件透传 Props。
- 组件没有对外 Props 或配置项。绘制工具、编辑方式和图形管理由 ArcGIS Sketch 组件控制。
- Sketch 可用于二维和三维视图，具体可绘制类型和交互以当前 `MapView` 或 `SceneView` 支持的能力为准。

Usage:

```jsx
import Sketch from '@geodaoyu/chu-widgets/Sketch';

const App = () => <Sketch />;
export default App;
```
