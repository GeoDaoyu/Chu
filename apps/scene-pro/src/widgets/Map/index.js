import esriConfig from '@arcgis/core/config.js';
import { watch } from '@arcgis/core/core/reactiveUtils.js';
import Map from '@arcgis/core/Map';
import SceneView from '@arcgis/core/views/SceneView';
import { createTianDiTuBasemap, isTianDiTuConfigured } from '@geodaoyu/chu-lib';
import useViewStore from '@geodaoyu/chu-store/useViewStore';
import useLayerTreeStore from '@geodaoyu/chu-store/useLayerTreeStore';
import { useEffect, useRef } from 'react';
import getLayerTree from '@/services/getLayerTree.js';
import styles from './index.less';

esriConfig.assetsPath = './assets';

// 底图和地形都是外网资源，拉不到时 view.when() 既不 resolve 也不 reject，
// readyState 会先在 loading 停着，再转成 map-content-error。这里给个兜底时间。
const BOOT_TIMEOUT = 15 * 1000;

const MapComponent = () => {
  const initializeView = useViewStore((state) => state.initialize);
  const setBootStatus = useViewStore((state) => state.setBootStatus);
  const setTreeData = useLayerTreeStore((state) => state.setTreeData);
  const ref = useRef();

  useEffect(() => {
    const map = new Map({
      // 线上走天地图（key 白名单只放开了部署域名），本地开发回退 ArcGIS 底图
      basemap: isTianDiTuConfigured() ? createTianDiTuBasemap() : 'topo-3d',
      ground: 'world-elevation',
    });
    const view = new SceneView({
      map,
      zoom: 9,
      center: [120, 30],
      container: ref.current,
      ui: {
        components: [],
      },
      attributionVisible: false,
    });
    // binding view for map-components
    ref.current.view = view;

    // 先挂 view，应用壳不再等底图加载成功
    initializeView(view);

    // 底图图层全挂时 view 依然会 ready（ArcGIS 留个灰底），单独看一眼，
    // 失败也把提示挂出来，免得用户以为是页面坏了（#78）
    const basemapUnavailable = () => {
      const baseLayers = view.map?.basemap?.baseLayers;
      if (!baseLayers?.length) return true;
      return baseLayers.every((layer) => layer.loadStatus === 'failed');
    };

    const report = (next) => {
      const { bootStatus } = useViewStore.getState();
      // 已经出过图了，就别因为后续 ready 周期又把 loading 盖回来
      if (bootStatus === 'ready' || bootStatus === next) return;
      setBootStatus(next);
    };

    const handle = watch(
      () => view.readyState,
      (state) => {
        if (state === 'ready') {
          report(basemapUnavailable() ? 'failed' : 'ready');
        } else if (state === 'map-content-error' || state === 'rendering-error') {
          report('failed');
        } else {
          report('basemap');
        }
      },
      { initial: true },
    );

    const timeout = window.setTimeout(() => {
      if (useViewStore.getState().bootStatus !== 'ready') report('failed');
    }, BOOT_TIMEOUT);

    // 图层树是本地 REST，和底图能不能加载没关系
    // TODO: 到底放哪儿？map 组件里面应该放 treeData 吗？
    getLayerTree()
      .then(({ data }) => setTreeData(data))
      .catch(() => {});

    return () => {
      window.clearTimeout(timeout);
      handle.remove();
      if (!view.destroyed) view.destroy();
    };
  }, [initializeView, setBootStatus, setTreeData]);

  return <div id="view" ref={ref} className={styles.container} />;
};

export default MapComponent;
