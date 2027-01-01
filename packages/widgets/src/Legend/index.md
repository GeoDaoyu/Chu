# Legend

显示当前地图中可见图层的图例和图例项，帮助用户理解地图符号含义。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `MapView` 或 `SceneView` 中。
- Chu 的地图容器需要通过 `domId="view"` 提供 `reference-element="view"` 所指向的 map-components 上下文。
- 图例内容来自当前地图图层的图例定义，图层需要提供可用的图例信息。

## Props / 配置

当前封装只渲染 `<arcgis-legend reference-element="view" />`，没有向底层组件透传额外 props，因此没有 Chu 自己定义的配置项。

## 注意事项

图例由 ArcGIS 根据地图中的图层生成。被隐藏或不可见的图层不会按当前可见状态继续展示可用图例项。图层、渲染器或可见性变化后，图例内容也可能随之更新。

## Usage

```jsx
import Legend from '@geodaoyu/chu-widgets/Legend';

const App = () => <Legend />;
export default App;
```
