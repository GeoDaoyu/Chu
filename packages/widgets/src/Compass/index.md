# Compass

显示当前地图视图的方向，并提供回到默认朝向的交互。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `MapView` 或 `SceneView` 中。
- Chu 的地图容器需要通过 `domId="view"` 提供 `reference-element="view"` 所指向的 map-components 上下文。
- 需要在浏览器端加载 ArcGIS map-components。

## Props / 配置

当前封装只渲染 `<arcgis-compass reference-element="view" />`，没有 Chu 自己定义的 props。

## 注意事项

Compass 会跟随地图视图的旋转状态更新。点击控件可以将视图恢复到默认方向，实际可用性取决于当前视图是否支持旋转。

## Usage:

```jsx
import Compass from '@geodaoyu/chu-widgets/Compass';

const App = () => <Compass />;
export default App;
```
