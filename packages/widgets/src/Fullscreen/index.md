# Fullscreen

切换地图容器的全屏显示，适合需要扩大地图浏览区域的场景。

## 使用前提

- 组件运行在已经初始化的 ArcGIS `MapView` 或 `SceneView` 中。
- Chu 的地图容器需要通过 `domId="view"` 提供 `reference-element="view"` 所指向的 map-components 上下文。
- 浏览器和当前页面必须允许 Fullscreen API。部分浏览器要求全屏切换由用户点击等手势触发。

## Props / 配置

当前封装只渲染 `<arcgis-fullscreen reference-element="view" />`，没有向底层组件透传额外 props，因此没有 Chu 自己定义的配置项。

## 注意事项

进入或退出全屏由用户通过组件交互触发，浏览器可能因为权限、嵌入上下文或缺少用户手势而拒绝请求。退出全屏也可以使用浏览器提供的退出操作或键盘快捷键。

## Usage

```jsx
import Fullscreen from '@geodaoyu/chu-widgets/Fullscreen';

const App = () => <Fullscreen />;
export default App;
```
