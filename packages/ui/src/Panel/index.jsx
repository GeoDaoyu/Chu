import { Card, Empty } from 'antd';

/**
 * 面板组件，antd Card 的薄封装。
 *
 * 除 `title` 和空态逻辑外，其余 props（含 `className`、`style`）原样透传给 Card，
 * 因此 Card 的 `extra`、`loading`、`bordered` 等能力也可以直接用。
 */
const Panel = ({ title = '', children, ...rest }) => {
  return (
    <Card title={title} {...rest}>
      {children || <Empty description={false} />}
    </Card>
  );
};

export default Panel;
