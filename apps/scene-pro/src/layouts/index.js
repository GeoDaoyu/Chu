import useViewStore from '@geodaoyu/chu-store/useViewStore';
import LoadingScreen from '@geodaoyu/chu-ui/LoadingScreen';
import { Layout } from 'antd';
import { Outlet } from 'umi';
import RouteMenu from '@/components/RouteMenu';
import User from '@/components/User';
import Map from '@/widgets/Map';
import BasemapToggle from '@geodaoyu/chu-widgets/BasemapToggle';
import BaseHeader from './components/BaseHeader';
import styles from './index.less';

const { Content } = Layout;

export default function BasicLayout() {
  const view = useViewStore((state) => state.view);
  const bootStatus = useViewStore((state) => state.bootStatus);

  return (
    <Layout>
      <BaseHeader>
        <User />
      </BaseHeader>
      <Content>
        <div className={styles.container}>
          <Map />
          {view && <Outlet />}
          <RouteMenu />
          <div className={styles.basemap}>
            <BasemapToggle nextBasemap="streets-3d" />
          </div>
          <LoadingScreen status={bootStatus} />
        </div>
      </Content>
    </Layout>
  );
}
