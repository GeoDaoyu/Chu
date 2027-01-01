# CoordinateConversion

在地图视图中提供坐标格式转换和复制工具。Chu 会为 ArcGIS `CoordinateConversion` 创建实例，并在组件卸载时销毁实例。

## 使用前提

- 传入已经初始化的 ArcGIS `MapView` 或 `SceneView`。
- 组件在浏览器端运行，需要可用的 ArcGIS 地图视图。

## Props / 配置

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `view` | `MapView \| SceneView` | 必填，传给底层 CoordinateConversion widget 的地图视图。 |

管理员权限会控制底层工具的 `settingsButton` 和 `captureButton`。普通用户仍可查看坐标转换结果，但不会看到这两个管理操作。

## 注意事项

- `view` 改变时，组件会重建 widget。
- 组件卸载时会调用 `destroy()`，无需手动清理。
- 坐标格式和单位由 ArcGIS widget 根据当前视图和用户交互处理。

## Usage:

```jsx
import CoordinateConversion from '@geodaoyu/chu-widgets/CoordinateConversion';

const App = () => <CoordinateConversion view={view} />;
export default App;
```
