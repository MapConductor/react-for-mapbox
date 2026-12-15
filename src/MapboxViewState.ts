import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  MapboxViewState,
  type MapboxViewStateInterface,
  type MapboxViewStateParams,
} from '@mapconductor/js-for-mapbox/state';

// The view state itself lives in @mapconductor/js-for-mapbox, shared with
// vue-for-mapbox. Only the React hook stays here.
export { MapboxViewState };
export type { MapboxViewStateInterface, MapboxViewStateParams };

export function useMapboxViewState(params: MapboxViewStateParams = {}): MapboxViewStateInterface {
  const [state] = useState(() => new MapboxViewState(params));
  useObservedMapViewState(state);
  return state;
}
