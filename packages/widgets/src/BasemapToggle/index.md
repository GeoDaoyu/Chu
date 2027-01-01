# BasemapToggle

在二维地图或三维场景中切换底图。组件把 Chu 地图上下文中的视图传给 ArcGIS `arcgis-basemap-toggle`，用户可以在当前底图和可选底图之间切换。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `MapView` 或 `SceneView` 中。
- Chu 的地图容器需要提供 `id="view"` 的视图元素，并在组件挂载前准备好 map-components 上下文。
- 当前封装固定使用 `reference-element="view"`，因此视图元素的 id 需要保持为 `view`。

## Props / 配置

组件会把传入的 props 透传给底层 `arcgis-basemap-toggle` 元素。底层组件支持的属性以 ArcGIS map-components 版本为准，例如可通过 `next-basemap` 指定切换目标底图。

```jsx
<BasemapToggle next-basemap="hybrid" />
```

Chu 没有额外定义独立的配置项。底图切换结果会直接作用于当前地图视图。

## 注意事项

底图需要在当前 ArcGIS 环境中可用。切换按钮显示和底图加载状态由 ArcGIS 组件控制，视图或底图未准备好时不要提前挂载组件。

## Usage

```jsx
import BasemapToggle from '@geodaoyu/chu-widgets/BasemapToggle';

const App = () => <BasemapToggle next-basemap="hybrid" />;
export default App;
```
