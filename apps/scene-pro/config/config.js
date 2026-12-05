import process from 'node:process';
import { defineConfig } from '@umijs/max';
import routes from './routes';

const { UMI_ENV } = process.env;

export default defineConfig({
  history: {
    type: 'hash',
  },
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  routes,
  plugins: ['../../plugins/bootScreen.cjs'],
  mfsu: false,
  npmClient: 'pnpm',
  jsMinifier: 'terser',
  favicons: ['./logo.svg'],
  publicPath: process.env.NODE_ENV === 'development' ? '/' : './',
  headScripts: [
    './config/fixHTMLElement.js',
    {
      src: UMI_ENV ? `./config/index.${UMI_ENV}.js` : './config/index.js',
    },
  ],
  styles: ['./assets/esri/themes/light/main.css', './css/overrides-calcite.css'],
});
