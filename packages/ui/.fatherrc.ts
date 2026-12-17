import { defineConfig } from 'father';

// Umi 只对经过 Babel 处理的 CSS 导入追加 ?modules 才会启用 CSS Modules。
// 包内编译产物不再经过应用的 Babel，所以在构建时补上这段 query。
const cssModulesQueryPlugin = () => ({
  visitor: {
    ImportDeclaration(path: { node: { specifiers: unknown[]; source: { value: string } } }) {
      const { specifiers, source } = path.node;
      if (specifiers.length && /\.(css|less)$/.test(source.value) && !source.value.includes('?')) {
        source.value = `${source.value}?modules`;
      }
    },
  },
});

export default defineConfig({
  esm: {
    output: 'dist',
    redirect: { js: { extension: true } },
    resolveDepSubpath: true,
    extraBabelPlugins: [cssModulesQueryPlugin],
  },
});
