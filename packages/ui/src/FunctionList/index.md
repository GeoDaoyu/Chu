# FunctionList

功能列表组件

示例中的 MediaMixin 和 Weather 从 `useViewStore` 读取视图。
视频图层配置可参考 [scene-pro 的仿真特效页](../../../../apps/scene-pro/src/pages/Effect/config.js)。

```jsx
import { DashboardOutlined, DatabaseOutlined, PlayCircleOutlined } from '@ant-design/icons';
import FunctionList from '@geodaoyu/chu-ui/FunctionList';
import MediaMixin from '@geodaoyu/chu-widgets/MediaMixin';
import Weather from '@geodaoyu/chu-widgets/Weather';

const mediaLayerConfig = {
  // ...
};
const dataSource = [
  {
    key: '1',
    title: '视频融合',
    avatar: <PlayCircleOutlined />,
    component: <MediaMixin mediaLayerConfig={mediaLayerConfig} />,
  },
  {
    key: '2',
    title: '天气',
    avatar: <DashboardOutlined />,
    component: <Weather />,
  },
  {
    key: '3',
    title: '交通流量',
    avatar: <DatabaseOutlined />,
    component: undefined,
  },
];
const App = () => <FunctionList dataSource={dataSource} />;
export default App;
```
