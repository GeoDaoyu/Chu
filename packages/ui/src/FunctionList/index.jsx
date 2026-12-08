import { clsx } from 'clsx';
import { useState } from 'react';
import List from './components/List';
import Zone from './components/Zone';
import classes from './index.less';

/**
 * 功能列表组件。
 *
 * `className` / `style` 作用于组件根节点；列表滚动区和每一行需要单独定制时，
 * 用 `classNames.list` / `classNames.item`。`height` 是列表滚动区高度，会传给 Listy。
 */
const FunctionList = ({
  dataSource,
  height = 'calc(100vh - 240px)',
  className,
  style,
  classNames,
}) => {
  const [activeItem, setActiveItem] = useState();

  return (
    <div className={clsx(classes.container, className)} style={style}>
      {activeItem ? (
        <Zone goBack={() => setActiveItem(null)}>{activeItem}</Zone>
      ) : (
        <List
          dataSource={dataSource}
          height={height}
          goTo={setActiveItem}
          classNames={classNames}
        />
      )}
    </div>
  );
};

export default FunctionList;
