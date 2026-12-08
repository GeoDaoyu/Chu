import { Alert, Button } from 'antd';
import { clsx } from 'clsx';
import { useEffect, useRef, useState } from 'react';
import classes from './index.less';

const STATUS_TEXT = {
  booting: '正在初始化应用…',
  basemap: '正在加载底图…',
};

const FADE_DURATION = 300;

/**
 * 应用启动 loading（浅色）。
 *
 * 盖住从 React 挂载到地图首帧的这段时间；失败时不一直转圈，而是退场并给出
 * 底图不可达的说明，让用户能看到应用壳（#78）。
 *
 * `className` / `style` 作用于遮罩层（组件的主视觉节点）；失败提示是另一根节点，
 * 需要定制时用 `classNames.failed`。
 */
const LoadingScreen = ({
  status = 'booting',
  logo = './logo.svg',
  minDuration = 400,
  failedTitle = '底图加载失败',
  failedDescription = '当前网络无法访问 ArcGIS 在线底图 / 地形服务（ArcGIS Online 外网资源），地图区域会是空白。这不是页面渲染的问题，检查网络或代理后重试即可。',
  className,
  style,
  classNames,
}) => {
  const mountedAt = useRef(Date.now());
  const [phase, setPhase] = useState('showing');
  const [failureClosed, setFailureClosed] = useState(false);

  useEffect(() => {
    if (status !== 'ready' && status !== 'failed') {
      setPhase('showing');
      return undefined;
    }
    // 最短展示一会儿，避免加载过快时闪一下
    const wait = Math.max(0, minDuration - (Date.now() - mountedAt.current));
    const leave = window.setTimeout(() => setPhase('leaving'), wait);
    const hide = window.setTimeout(() => setPhase('hidden'), wait + FADE_DURATION);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(hide);
    };
  }, [status, minDuration]);

  const overlayVisible = phase !== 'hidden';
  const failureVisible = status === 'failed' && phase === 'hidden' && !failureClosed;

  return (
    <>
      {overlayVisible && (
        <div
          className={clsx(classes.screen, phase === 'leaving' && classes.leaving, className)}
          style={style}
        >
          <div className={classes.logo}>
            <img src={logo} alt="" />
          </div>
          <div className={classes.spinner} />
          <div className={classes.text}>{STATUS_TEXT[status] ?? STATUS_TEXT.booting}</div>
        </div>
      )}
      {failureVisible && (
        <div className={clsx(classes.failed, classNames?.failed)}>
          <Alert
            type="warning"
            showIcon
            message={failedTitle}
            description={failedDescription}
            closable
            onClose={() => setFailureClosed(true)}
            action={
              <Button size="small" type="primary" onClick={() => window.location.reload()}>
                重试
              </Button>
            }
          />
        </div>
      )}
    </>
  );
};

export default LoadingScreen;
