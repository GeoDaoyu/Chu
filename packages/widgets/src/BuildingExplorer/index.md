# BuildingExplorer

用于浏览 ArcGIS 3D 场景中的建筑物楼层和内部结构。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `SceneView` 中，二维 `MapView` 不适用。
- 场景需要包含可被 Building Explorer 识别的建筑物场景图层。
- Chu 的地图容器需要通过 `domId="view"` 提供 `reference-element="view"` 所指向的 map-components 上下文。

## Props / 配置

当前封装只渲染 `<arcgis-building-explorer reference-element="view" />`，没有 Chu 自己定义的 props。

## 注意事项

建筑物图层、楼层数据和场景加载状态由 ArcGIS map-components 管理。请先完成场景初始化和图层加载，再挂载控件。图层不包含建筑物楼层信息时，控件不会生成可用的楼层浏览内容。

## Usage:

```jsx
import BuildingExplorer from '@geodaoyu/chu-widgets/BuildingExplorer';

const App = () => <BuildingExplorer />;
export default App;
```
