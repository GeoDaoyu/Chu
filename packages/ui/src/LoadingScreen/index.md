# LoadingScreen

应用启动 loading，浅色全屏。

`status` 由 `@geodaoyu/chu-store/useViewStore` 的 `bootStatus` 驱动：`booting` / `basemap` 时展示，`ready` 时淡出，`failed` 时退场并在底部给出底图不可达的提示。UI 只负责展示，进度从哪来由业务决定。

完整用法见 `apps/*/src/layouts/index.js`（配合 `apps/*/src/widgets/Map/index.js` 里的 `view.readyState`）。

```jsx
import LoadingScreen from '@geodaoyu/chu-ui/LoadingScreen';

const App = () => <LoadingScreen status="basemap" />;

export default App;
```
