# Viewshed

在三维场景中进行视域分析。点击按钮进入绘制状态，在场景中点击放置观测点后，微件会以该点为观察位置创建视域分析。

## 挂载前提

- 微件从 `useViewStore` 读取 `view`，无需传入 `view` 属性。
- 需要先初始化三维视图并将视图写入 `useViewStore`，再挂载微件；[scene-pro 的地图组件](@/apps/scene-pro/src/widgets/Map/index.js) 展示了如何将视图关联到地图容器并存入 `useViewStore`。

## Props / 配置

无 props，也没有可配置项。

## 使用说明

- 点击“点击绘制观测点”按钮进入绘制状态。
- 在三维场景中点击，绘制完成后会用该点创建 `Viewshed` 与 `ViewshedAnalysis`，并添加到视图中。
- 当前固定参数：远距离 `farDistance` 为 `600`，水平视场角 `horizontalFieldOfView` 为 `85`，垂直视场角 `verticalFieldOfView` 为 `52`；`tilt` 与 `heading` 取自视图的 `camera`。分析视图会被设为可交互，并选中新建的 `Viewshed`。
- 清理行为：卸载微件时会从 `view.map` 移除绘制用的 `GraphicsLayer`，并从 `view.analyses` 移除 `ViewshedAnalysis`。

Usage:

```jsx
import Viewshed from '@geodaoyu/chu-widgets/Viewshed';

const App = () => <Viewshed />;
export default App;
```
