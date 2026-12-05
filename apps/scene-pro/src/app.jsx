import { ConfigProvider } from 'antd';
import { isNotEmpty } from 'ramda';
import { useEffect } from 'react';
import { DEFAULT_INITIALSTATE } from '@/constants';
import { getAuthority } from '@/utils/authority';
// 运行时配置

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState() {
  const authority = getAuthority();

  return isNotEmpty(authority) ? authority : DEFAULT_INITIALSTATE;
}

export const request = {
  requestInterceptors: [],
  responseInterceptors: [],
};

// index.html 里的静态 loading 只负责撑住首帧，React 一接管就交给 LoadingScreen，
// 这里统一移除（login / sso 这类没有地图的页面也靠它清掉，否则会一直盖着）
const BootScreenCleanup = ({ children }) => {
  useEffect(() => {
    document.getElementById('boot-screen')?.remove();
  }, []);
  return children;
};

export function rootContainer(container) {
  return (
    <BootScreenCleanup>
      <ConfigProvider
        theme={{
          token: {
            // colorPrimary: '#00b96b',
          },
        }}
      >
        {container}
      </ConfigProvider>
    </BootScreenCleanup>
  );
}
