# LineOfSight

在三维场景中进行视线（通视）分析。用户可以在地图上指定观察点和目标点，查看两点之间是否被地形或场景内容遮挡。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `SceneView` 中。
- Chu 的地图容器需要通过 `domId="view"` 提供 `reference-element="view"` 所指向的 map-components 上下文。
- 视线分析需要三维场景和可用的地形或场景图层。二维地图不适用。

## Props / 配置

当前封装只渲染 `<arcgis-line-of-sight reference-element="view" />`，没有向底层组件透传额外 props，因此没有 Chu 自己定义的配置项。

## 注意事项

分析交互由 ArcGIS map-components 提供。组件挂载后，用户需要在场景中完成点位选择，分析结果会随场景和图层可见性变化。请先确保场景容器已经准备好，再挂载组件。

## Usage

```jsx
import LineOfSight from '@geodaoyu/chu-widgets/LineOfSight';

const App = () => <LineOfSight />;
export default App;
```
