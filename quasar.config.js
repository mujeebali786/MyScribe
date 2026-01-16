import { configure } from 'quasar/wrappers';

export default configure(function (/* ctx */) {
  return {
    boot: ['axios'],
    css: ['app.scss'],
    extras: ['roboto-font', 'material-icons'],
    build: {
      target: {
        browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'],
        node: 'node20',
      },
      vueRouterMode: 'history',
    },
    devServer: { open: true },
    framework: {
      config: {},
      plugins: ['Dark'],
    },
    animations: [],
    ssr: { pwa: false, prodPort: 3000, middlewares: ['render'] },
    pwa: { workboxMode: 'generateSW', injectPwaMetaTags: true, swFilename: 'sw.js', manifestFilename: 'manifest.json' },
    capacitor: { hideSplashscreen: true },
    electron: { inspectPort: 5858, bundler: 'packager', builder: { appId: 'quasar-project' } },
    bex: { contentScripts: ['my-content-script'] },
  };
});
