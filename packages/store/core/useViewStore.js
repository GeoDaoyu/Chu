import { create } from 'zustand';

/**
 * 应用启动状态。
 *
 * - booting: React 已挂载，地图还没开始初始化
 * - basemap: view 已创建，正在等底图（readyState === 'loading'）
 * - ready:   首帧渲染完成（readyState === 'ready'）
 * - failed:  底图不可达 / 渲染错误 / 超时
 *
 * 不把 view 的创建和底图加载成功绑在一起：底图是外网资源，拉不到时
 * view.when() 既不 resolve 也不 reject，UI 必须能自己先起来（#78）。
 */
const useViewStore = create((set) => ({
  view: null,
  bootStatus: 'booting',
  initialize: (newView) => set({ view: newView }),
  setBootStatus: (bootStatus) => set({ bootStatus }),
}));

export default useViewStore;
