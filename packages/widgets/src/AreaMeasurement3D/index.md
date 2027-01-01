# AreaMeasurement3D

在三维场景中测量地表或场景对象的面积。组件使用 ArcGIS `arcgis-area-measurement-3d`，测量交互和结果展示由底层 map-components 提供。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `SceneView` 中。二维 `MapView` 不适用于这个组件。
- Chu 的地图容器需要提供 `id="view"` 的视图元素，并在组件挂载前准备好 map-components 上下文。
- 需要可用的三维场景和地形或场景图层，测量结果会受到当前场景和图层状态影响。

## Props / 配置

当前封装固定渲染 `<arcgis-area-measurement-3d reference-element="view" />`，没有向底层组件透传额外 props，因此没有 Chu 自己定义的配置项。

## 注意事项

组件挂载后，用户按照 ArcGIS 控件提示在场景中绘制测量区域。场景容器尚未初始化时不要挂载组件。测量单位和结果格式由 ArcGIS 组件及当前视图配置决定。

## Usage

```jsx
import AreaMeasurement3D from '@geodaoyu/chu-widgets/AreaMeasurement3D';

const App = () => <AreaMeasurement3D />;
export default App;
```
