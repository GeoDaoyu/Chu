import { FloatButton } from 'antd';

/**
 * 工具栏组件，antd FloatButton.Group 的薄封装。
 *
 * `className` 等其余 props 透传给 FloatButton.Group，可以覆盖 `shape`、`placement`。
 * `style` 与内部定位合并，传入的 style 优先（内部值在前，用户值在后，与 antd 一致）。
 */
const Toolbar = ({ dataSource, insetInlineEnd = 20, style, ...rest }) => {
  return (
    <FloatButton.Group shape="square" {...rest} style={{ insetInlineEnd, ...style }}>
      {dataSource.map((v) => (
        <FloatButton key={v.name} {...v} />
      ))}
    </FloatButton.Group>
  );
};

export default Toolbar;
