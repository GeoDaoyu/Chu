# UI 组件样式

`@geodaoyu/chu-ui` 的每个组件都接受 `className` 和 `style`。约定是：

- `className` / `style` 落在组件的**主节点**上（用户看到的那个块）；
- 组件内部的块（列表、行、提示条）用 `classNames` 的具名键；
- 组件内部也有行内样式的地方，传入的值优先。

## 用法

### Panel

antd Card 的封装，除 `title` 外所有 props 原样透传：

```jsx
<Panel title="图层列表" className={styles.panel} style={{ height: 320 }}>
  内容
</Panel>
```

`extra`、`loading`、`bordered`、`styles={{ body: … }}` 这些 Card 自己的 props 也能直接用，不需要 className 去戳 `.ant-card-body`。

### Toolbar

FloatButton.Group 的封装：

```jsx
<Toolbar
  dataSource={dataSource}
  className={styles.toolbar}
  style={{ zIndex: 20 }}
  placement="right"
/>
```

`style` 会和组件自己的 `insetInlineEnd` 合并，传入的值优先；`placement`、`shape` 可以覆盖默认的 `shape="square"`。

### FunctionList

```jsx
<FunctionList
  dataSource={dataSource}
  height="calc(100vh - 320px)" // 列表滚动区高度，默认 calc(100vh - 240px)
  className={styles.functionList} // 根节点
  classNames={{ list: styles.scroll, item: styles.row }}
/>
```

`classNames.list` 是列表滚动容器（Listy 根节点），`classNames.item` 是每一行。高度只能通过 `height` 改：Listy 把它写成根节点上的行内 `max-height`，className 覆盖不了。

### LoadingScreen

```jsx
<LoadingScreen
  status={bootStatus}
  className={styles.loading}
  style={{ zIndex: 2000 }}
  classNames={{ failed: styles.failed }}
/>
```

`className` / `style` 给遮罩层；底图不可达时的提示条是另一个固定定位节点，用 `classNames.failed`。

## 覆盖样式时注意

- **CSS Modules 之间没有特异性差**。库里的 `.container` 和页面里的 `.myList` 都是单类选择器，谁生效取决于打包顺序。要稳定覆盖就提权：`.page .myList { … }` 或 `.myList.myList { … }`。
- **行内样式只服 `style`**。遮罩的 `position: fixed`、`z-index` 这类用 class 盖不住，直接传 `style`。
- **antd 封装优先用 antd 的口子**。Panel 的内边距用 `styles={{ body: … }}`，Toolbar 的方位用 `placement`，比写 `.ant-card-body`、`.ant-float-btn-group` 稳。
- **类名合并统一用 `clsx`**。`undefined` / `false` 会被忽略，写条件类名不用自己拼空格。

## 写新组件

- 底层是单个 antd 组件：解构业务 props，`...rest` 交给底层，`className` / `style` 自动通。
- 自己组装结构：`className` / `style` 打到主节点，用 `clsx` 合并。
- 内部块需要定制：`classNames={{ xxx }}`，键名用 DOM 语义，不要开 `xxxClassName`。
- 多根节点 / 条件渲染节点：用 `classNames`，不要发明 `failedClassName`。
- rest 不要无脑摊给 DOM：先想清楚落在哪个节点，必要时 `omit`，或只放行 `aria-*` / `data-*`。
- 组件自己写行内样式时：`{ ...内部值, ...用户值 }`，用户的值在后。
- 库写死的行内值（比如某个高度），要单独成 prop，不要指望调用方用 className 覆盖。
- 文件里的 CSS Modules 导入叫 `classes`，避免和 `styles` prop 重名。

## 依赖

`clsx` 是 `@geodaoyu/chu-ui` 的运行时依赖，负责合并类名。
