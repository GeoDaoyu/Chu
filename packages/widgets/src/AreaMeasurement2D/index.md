# AreaMeasurement2D

在二维地图中测量平面区域的面积。组件使用 ArcGIS `arcgis-area-measurement-2d`，绘制交互和结果展示由底层 map-components 提供。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `MapView` 中。三维 `SceneView` 不适用于这个组件。
- Chu 的地图容器需要提供 `id="view"` 的视图元素，并在组件挂载前准备好 map-components 上下文。
- 测量结果会受到当前地图空间参考和图层状态影响。

## Props / 配置

当前封装固定渲染 `<arcgis-area-measurement-2d reference-element="view" />`，没有向底层组件透传额外 props，因此没有 Chu 自己定义的配置项。

## 注意事项

组件挂载后，用户按照 ArcGIS 控件提示在地图中绘制测量区域。地图容器尚未初始化时不要挂载组件。测量单位和结果格式由 ArcGIS 组件及当前视图配置决定。

## Usage

```jsx
import AreaMeasurement2D from '@geodaoyu/chu-widgets/AreaMeasurement2D';

const App = () => <AreaMeasurement2D />;
export default App;
```
