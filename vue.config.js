const { resolve } = require('node:path');
const { defineConfig } = require('@vue/cli-service');
const ZipPlugin = require('zip-webpack-plugin');
const { getIpAddress } = require('./dev-tools/local-server');
// const pkg = require('./package.json');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');

const appVersion = process.env.VUE_APP_VERSION;
const zipName = process.env.ZIP_NAME;
const zipDist = process.env.ZIP_OUTPUT_CLOUD === 'true' ? '' : `dist/${appVersion}`;
const localServeIp = getIpAddress();
const localServePort = Number(process.env.PORT) || 8900;
const serveAddress = `${localServeIp}:${localServePort}`;

process.env.LOCAL_SERVE_ADDRESS = serveAddress;

module.exports = defineConfig({
  configureWebpack: {
    plugins: [new NodePolyfillPlugin()],
  },
  productionSourceMap: process.env.DEBUG_PRODUCET === 'true' || process.env.VUE_APP_DEVELOPMENT === 'true',
  devServer: {
    client: {
      overlay: false,
    },
    port: localServePort,
    proxy: {
      ['/iot-aihome']: {
        target: 'https://iot-aihome.hismarttv.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          ['^/iot-aihome']: '',
        },
      },
      ['/old-iot-aihome']: {
        target: 'https://business-iot-aihome.hismarttv.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          ['^/old-iot-aihome']: '',
        },
      },
      ['/juhaolian']: {
        target: 'https://shop.juhaolian.cn',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          ['^/juhaolian']: '',
        },
      },
      ['/api-wg']: {
        target: 'https://api-wg.hismarttv.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          ['^/api-wg']: '',
        },
      },
      ['/hivip']: {
        target: 'https://api-vipgw-launcher.hismarttv.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          ['^/hivip']: '',
        },
      },
      // 本地验签服务（native.polyfill signData）
      ['/sign']: {
        target: 'http://10.18.208.67:6900',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  transpileDependencies: true,
  lintOnSave: false,
  publicPath: './',
  indexPath: 'launcher.html',
  outputDir: `dist/${appVersion}/html`,
  filenameHashing: true,
  /* 修改其他 webpack 配置 */
  chainWebpack(config) {
    /**
     * 本地开发时引入 native 垫片代码
     * 模拟原生端 native 行为
     */
    if (process.env.VUE_APP_DEVELOPMENT) {
      config.entry('app').prepend(resolve('dev-tools/native.polyfill.js'));
    }

    config.resolve.alias.set('@', resolve('src'));
    /**
     * 将 lodash 引用切换到 lodash-es
     * 两者源码相同，只是导出模块类型不同
     * lodash-es 以 ES Module 导出的，支持 Tree-Shaking
     * 可降低打包体积
     */
    config.resolve.alias.set('lodash$', 'lodash-es');
    config.resolve.alias.set('lodash/*', 'lodash-es/*');
    config.resolve.alias.set('videojs$', 'video.js');

    if (process.env.MODE === 'production') {
      /**
       * html 插件实际使用了 HTML Webpack Plugin
       * 配置文档参考
       * https://www.npmjs.com/package/html-webpack-plugin
       * 可以通过以下方法自定义打包配置
       */
      config.plugin('html').tap((args) => [
        {
          ...(args[0] || {}),
          minify: {
            minifyCSS: true,
            removeComments: true,
            minifyJS: true,
            collapseWhitespace: true,
          },
        },
      ]);
      /**
       * zip-webpack-plugin 可能没对 indexPath 进行优化
       * 所以需要使用 pathMapper 将 'index.html' 转换成 'launcher.html'
       */
      config.plugin('zip').use(ZipPlugin, [
        {
          path: resolve(zipDist),
          pathPrefix: 'html',
          filename: `${zipName}_${appVersion}.zip`,
          pathMapper: function (assetPath) {
            if (assetPath.endsWith('index.html')) {
              return assetPath.replace('index.html', 'launcher.html');
            }
            return assetPath;
          },
        },
      ]);
    }

    if (process.env.DEBUG_PRODUCET === 'true') {
      config.optimization.minimize(false);
    }

    config.module.rule('images').set('parser', {
      dataUrlCondition: {
        maxSize: 1, // 1B
      },
    });
  },
  css: {
    loaderOptions: {
      less: {
        lessOptions: {
          modifyVars: {
            'nav-bar-height': '44px',
            'nav-bar-arrow-size': '16px',
            'nav-bar-icon-color': 'rgba(34,34,34,1)',
            'nav-bar-text-color': '#333',
            'nav-bar-title-font-size': '17px',
            'nav-bar-title-text-color': '4px',
            'nav-bar-background-color': '#D7E3EA',
            // 调整完参数后统一提取到theme.less文件中
            hack: 'true; @import "~@/assets/css/theme.less";',
            'img-cloud-path': `"${process.env.VUE_APP_STATIC_FILE_PATH}"`,
            'img-wind-cloud-path': `"${process.env.VUE_APP_STATIC_TEST_FILE_PATH}"`,
            'img-test-cloud-path': `"${process.env.VUE_APP_STATIC_TEST_FILE_PATH}"`,
          },
        },
      },
    },
  },
});
