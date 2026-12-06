import SpatialReference from '@arcgis/core/geometry/SpatialReference.js';
import TileInfo from '@arcgis/core/layers/support/TileInfo.js';
import WebTileLayer from '@arcgis/core/layers/WebTileLayer.js';
import esriRequest from '@arcgis/core/request.js';
import tileInfoWGS84 from '../tileInfo.js';
import { filterMap, subDomains, TILE_SIZE, WKID_CGCS2000 } from './config.js';

class TianDiTuLayer extends WebTileLayer {
  constructor(props) {
    super(props);
    this.id = props.id;
    this.title = props.title;
    this.urlTemplate = props.url;
    this.subDomains = subDomains;
    // 矢量底图滤镜类型：'dark' | 'gray' | 不赋值则无滤镜
    this._filterType = props.filterType;
    this.setSpatialReference(props.url);
  }
  setSpatialReference(url) {
    const [, tileMatrixSet] = url.split('/')[3].split('_');
    const isWebMercator = tileMatrixSet === 'w';
    this.tileInfo = isWebMercator ? TileInfo.create() : tileInfoWGS84;
    this.spatialReference = isWebMercator
      ? SpatialReference.WebMercator
      : new SpatialReference({ wkid: WKID_CGCS2000 });
  }

  async fetchTile(level, row, col, options) {
    const url = this.getTileUrl(level, row, col);

    const response = await esriRequest(url, {
      responseType: 'image',
      signal: options?.signal,
    });

    const filter = filterMap[this._filterType];
    return filter ? this._applyFilter(response.data, filter) : response.data;
  }

  _applyFilter(image, filter) {
    const canvas = document.createElement('canvas');
    canvas.width = TILE_SIZE;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext('2d');

    ctx.filter = filter;
    ctx.drawImage(image, 0, 0, TILE_SIZE, TILE_SIZE);

    return canvas;
  }
}

export default TianDiTuLayer;
