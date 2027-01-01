# Swipe

通过卷帘滑动对比两个图层或底图，适合在地图视图中查看影像、历史数据或其他成对图层的差异。

## 前提与注意事项

- 地图容器必须包含 `id="view"` 的 DOM 元素。
- 请在地图视图挂载并将该元素加入文档后再挂载 `Swipe`。组件会在 `useEffect` 中把 `arcgis-swipe` 移入这个容器。
- 组件没有对外 Props 或配置项。底层 ArcGIS Swipe 组件使用当前 `MapView` 或 `SceneView` 的上下文。
- 2D 和 3D 视图都应使用实际视图验证卷帘交互。卸载组件时会调用底层微件的 `destroy()`。

Usage:

```jsx
import Swipe from '@geodaoyu/chu-widgets/Swipe';

const App = () => <Swipe />;
export default App;
```
