# Weather

调整三维场景的天气。卸载微件时会恢复挂载前的天气设置。

请在三维视图初始化后挂载 Weather。微件从 `useViewStore` 读取 `SceneView`，无需传入 `view` 属性。
[scene-pro 的地图组件](../../../../apps/scene-pro/src/widgets/Map/index.js) 展示了如何将视图关联到地图容器并存入 `useViewStore`。

Usage:

```jsx
import Weather from '@geodaoyu/chu-widgets/Weather';

const App = () => <Weather />;
export default App;
```
