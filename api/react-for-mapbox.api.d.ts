import { MapboxViewStateInterface } from '@mapconductor/js-for-mapbox';
export { MapboxConfig, MapboxDesign, MapboxMapDesignType, MapboxProvider, MapboxViewController, ZoomAltitudeConverter } from '@mapconductor/js-for-mapbox';
import React from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, MapProjection } from '@mapconductor/js-sdk-core';
export { useMapboxViewState } from './state.js';
export { MapboxViewState, MapboxViewStateInterface } from '@mapconductor/js-for-mapbox/state';

interface MapBoxMapViewProps extends MapViewBaseProps<MapboxViewStateInterface> {
    maxZoom?: number;
    minZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    containerStyle?: React.CSSProperties;
    onError?: (error: Error) => void;
    children?: React.ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    /**
     * 投影法。省略時は 3D 版が Globe、2D 版が Mercator。
     * android-sdk / ios-sdk の `projection: MapProjection` と同じ役割で、
     * 変更すると実行時に切り替わる。
     */
    projection?: MapProjection;
}
declare function MapBoxMapView(props: MapBoxMapViewProps): React.JSX.Element;
declare function MapBoxMapView2D(props: MapBoxMapViewProps): React.JSX.Element;

export { MapBoxMapView, MapBoxMapView2D };
export type { MapBoxMapViewProps };
