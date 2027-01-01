# ElevationProfile

在三维场景中查看沿路径的高程剖面，适合分析路线的起伏、坡度和地形高度变化。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `SceneView` 中。
- Chu 的地图容器需要通过 `domId="view"` 提供 `reference-element="view"` 所指向的 map-components 上下文。
- 场景需要有可用于高程分析的地形或高程数据。二维地图不适用。

## Props / 配置

该封装会把调用方传入的 props 透传给 `<arcgis-elevation-profile>`，同时固定设置 `reference-element="view"`。因此可以使用 ArcGIS 组件支持的配置项，例如配置剖面类型、单位或初始分析参数。具体属性名和取值以当前 ArcGIS map-components 版本的官方文档为准。

## 注意事项

高程剖面通常需要用户在场景中绘制或选择路径，结果会根据地形和场景数据生成。请先等待地图容器完成初始化，再挂载组件。不同地形服务和场景图层可能影响剖面结果的精度和可用性。

## Usage

```jsx
import ElevationProfile from '@geodaoyu/chu-widgets/ElevationProfile';

const App = () => (
  <ElevationProfile
    profiles={[{ type: 'ground' }]}
    unit="meters"
  />
);
export default App;
```
