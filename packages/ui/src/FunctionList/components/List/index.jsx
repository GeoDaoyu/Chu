import { RightOutlined } from '@ant-design/icons';
import { Button, Listy } from 'antd';
import { clsx } from 'clsx';
import classes from './index.less';

const FunctionList = ({ dataSource, height, goTo, classNames }) => {
  return (
    <Listy
      className={clsx(classes.list, classNames?.list)}
      height={height}
      virtual={false}
      items={dataSource}
      rowKey="key"
      itemRender={({ avatar, title, description, component }) => (
        <div className={clsx(classes.item, classNames?.item)}>
          <div className={classes.meta}>
            <div className={classes.avatar}>{avatar}</div>
            <div className={classes.content}>
              <div className={classes.title}>{title}</div>
              {description && <div className={classes.description}>{description}</div>}
            </div>
          </div>
          <Button
            type="link"
            icon={<RightOutlined />}
            iconPosition="end"
            disabled={!component}
            onClick={() => goTo(component)}
          >
            立即使用
          </Button>
        </div>
      )}
    />
  );
};
export default FunctionList;
