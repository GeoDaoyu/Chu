import Basemap from '@arcgis/core/Basemap.js';
import TianDiTuLayer from './index.js';
import { getTianDiTuToken } from './config.js';

// 天地图 WMTS 图层：vec/cva 是矢量底图 + 注记，img/cia 是影像 + 注记
const LAYER_TYPES = {
  vec: {
    base: 'vec',
    reference: 'cva',
    matrixSet: 'w',
    baseTitle: '天地图矢量底图',
    referenceTitle: '天地图矢量注记',
  },
  img: {
    base: 'img',
    reference: 'cia',
    matrixSet: 'w',
    baseTitle: '天地图影像底图',
    referenceTitle: '天地图影像注记',
  },
};

const createUrlTemplate = (layer, matrixSet, token) =>
  `https://{subDomain}.tianditu.gov.cn/${layer}_${matrixSet}/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${layer}&STYLE=default&TILEMATRIXSET=${matrixSet}&FORMAT=tiles&TILEMATRIX={level}&TILEROW={row}&TILECOL={col}&tk=${token}`;

/**
 * 是否启用天地图底图。由应用运行时配置决定：
 * window.appcfg.basemap === 'tianditu' 且配置了 tdtKey。
 *
 * 天地图 key 是浏览器端 key，白名单跟域名绑定，本地开发通常不放开，
 * 所以默认走 ArcGIS 底图，只在线上环境切过来。
 */
export const isTianDiTuConfigured = () => {
  if (typeof window === 'undefined') return false;
  const { appcfg } = window;
  return appcfg?.basemap === 'tianditu' && Boolean(appcfg?.tdtKey);
};

/**
 * 创建一个天地图底图（矢量或影像 + 注记）。
 * 没有配置 token 时返回 null，调用方回退到 ArcGIS 底图。
 */
export const createTianDiTuBasemap = ({ type = 'vec', token = getTianDiTuToken() } = {}) => {
  if (!token) return null;

  const config = LAYER_TYPES[type] ?? LAYER_TYPES.vec;
  const { base, reference, matrixSet, baseTitle, referenceTitle } = config;

  return new Basemap({
    title: baseTitle,
    baseLayers: [
      new TianDiTuLayer({
        id: `tdt-${base}`,
        title: baseTitle,
        url: createUrlTemplate(base, matrixSet, token),
      }),
    ],
    referenceLayers: [
      new TianDiTuLayer({
        id: `tdt-${reference}`,
        title: referenceTitle,
        url: createUrlTemplate(reference, matrixSet, token),
      }),
    ],
  });
};
