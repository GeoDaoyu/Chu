# Screenshot

Captures the current ArcGIS view and downloads the result as `screenshot.png`.

## Requirements

Pass an ArcGIS view through the required `view` prop. The widget calls `view.takeScreenshot()` when the button is clicked, so the view must be initialized before the widget is used.

## Props

| Prop | Required | Description |
| --- | --- | --- |
| `view` | Yes | The ArcGIS view whose current display should be captured. |

The wrapper has no other configuration props.

## Usage

```jsx
import Screenshot from '@geodaoyu/chu-widgets/Screenshot';

const App = ({ view }) => <Screenshot view={view} />;
export default App;
```

Clicking the button calls `view.takeScreenshot()`, creates a temporary download link from the returned `dataUrl`, and downloads the PNG as `screenshot.png`. The temporary link is removed after the click. The widget does not change the view or persist the image.
