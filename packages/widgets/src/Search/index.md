# Search

Searches for places or addresses in the current ArcGIS map view. The wrapper mounts ArcGIS's `arcgis-search` map component and uses the map component registered as `view`.

## Requirements

The host page must provide the ArcGIS map-components context and a map view element with the reference name `view`. Mount `Search` after that view is available. The widget does not create a view or a map container itself.

## Props and configuration

The wrapper does not accept or forward props. Search configuration, including the active locator/search service and interaction behavior, comes from the underlying ArcGIS `arcgis-search` component and its surrounding map-components context.

## Usage

```jsx
import Search from '@geodaoyu/chu-widgets/Search';

const App = () => <Search />;
export default App;
```

When mounted in a page with the `view` map component, the search box uses the default ArcGIS search service and lets the user search for a place or address. The selected result is handled by the ArcGIS component and its connected view.
