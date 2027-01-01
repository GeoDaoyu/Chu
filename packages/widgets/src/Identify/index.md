# Identify

点击地图时，Identify 查询第一个 `map-image` 图层，并在点击位置弹出首个匹配要素的属性。
没有这类图层时不会发起查询，查询结果为空时不会打开弹窗。

请在地图组件将视图存入 `useViewStore` 后挂载 Identify。微件会直接读取视图，无需传入 `view` 属性。

Usage:

```jsx
import Identify from '@geodaoyu/chu-widgets/Identify';

const App = () => <Identify />;
export default App;
```
