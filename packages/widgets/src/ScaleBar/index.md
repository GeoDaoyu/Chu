# ScaleBar

Displays a scale bar for the current ArcGIS map view. The wrapper mounts ArcGIS's `arcgis-scale-bar` map component and connects it to the map component registered as `view`.

## Requirements

The host page must provide the ArcGIS map-components context and a map view element with the reference name `view`. Mount `ScaleBar` after that view is available. The widget does not create a view or a map container itself.

## Props and configuration

The wrapper does not accept or forward props. Scale-bar units, placement, and rendering follow the defaults of the underlying ArcGIS `arcgis-scale-bar` component and its connected view.

## Usage

```jsx
import ScaleBar from '@geodaoyu/chu-widgets/ScaleBar';

const App = () => <ScaleBar />;
export default App;
```

When mounted in a page with the `view` map component, the ArcGIS component renders a scale bar whose distance updates with the current map extent and zoom level.
