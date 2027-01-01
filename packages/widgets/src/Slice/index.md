# Slice

在三维场景中对可切片图层进行剖切，便于查看建筑物、体数据或场景内部结构。

## 前提与注意事项

- 地图容器需要提供 `id="view"` 的视图元素，并且 ArcGIS map-components 上下文要在挂载前准备好。
- 组件渲染 `<arcgis-slice reference-element="view" />`，不会向底层 ArcGIS 组件透传 Props。
- 组件没有对外 Props 或配置项。剖切范围、方向和交互由 ArcGIS Slice 组件控制。
- Slice 面向 `SceneView` 和支持剖切的 3D 图层。二维地图不提供同样的三维剖切能力。

Usage:

```jsx
import Slice from '@geodaoyu/chu-widgets/Slice';

const App = () => <Slice />;
export default App;
```
