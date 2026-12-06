// 天地图瓦片子域
export const subDomains = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'];

// 天地图矢量底图 CSS 滤镜配置，key 为 filterType 取值
export const filterMap = {
  dark: 'invert(100%) hue-rotate(180deg) brightness(96%) contrast(90%)',
  gray: 'grayscale(93%) brightness(92%) contrast(105%)',
};

// 瓦片尺寸
export const TILE_SIZE = 256;

// CGCS2000 坐标参考 wkid
export const WKID_CGCS2000 = 4490;

/**
 * 天地图浏览器端 token，放在应用运行时的 window.appcfg.tdtKey 里，
 * 不写死在库里面（不同部署环境 key / 白名单不一样）。
 */
export const getTianDiTuToken = () => {
  if (typeof window === 'undefined') return '';
  return window.appcfg?.tdtKey || '';
};
