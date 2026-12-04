import Vue from 'vue';

import 'normalize.css';
import '@/utils/deps/vant';
import 'vant/lib/index.less';
// import '@/utils/deps/jsmpeg/jsmpeg.min';
import '@/assets/css/swiper.min.css';
import '@/assets/css/font.css'; // 引入Oswald字体
import '@/assets/css/app.less';
import { isEmpty as $LoIsEmpty } from 'lodash-es';
import { GLOBAL_EVENT } from '@/constants/event';
import _global from '@/utils/global';
import prepare from '@/utils/native/prepare';
import { ENV_TYPE, remoteImage } from '@/hooks/use-remote-images';
import store from '@/store';
import App from '@/App.vue';
import router from '@/router';
import 'animate.css';

function createApp() {
  Vue.config.productionTip = false;

  Vue.filter('toRemoteUrl', function (value, env = ENV_TYPE.ONLINE) {
    return remoteImage(value, env);
  });

  const app = new Vue({
    router,
    store,
    render: (h) => h(App),
  });

  return app;
}

function showLoading() {
  store.commit('setAppStatus', {
    error: false,
    loading: true,
  });
}

function showError() {
  store.commit('setAppStatus', {
    error: true,
    loading: false,
  });
}

function showSuccess() {
  store.commit('setAppStatus', {
    error: false,
    loading: false,
  });
}

async function main() {
  showLoading();
  const app = createApp();
  app.$mount('#app');
  try {
    console.log('开始调用 prepare 函数');
    const [globalData] = await Promise.all([prepare()]);
    console.log('prepare 函数返回数据:', globalData);
    // globalData.deviceControlView = globaTest.deviceControlView;
    // globalData.deviceFunctionView = globaTest.deviceFunctionView;
    store.commit('setDeviceColumns', globalData.deviceControlView);
    store.commit('setDeviceFunctions', globalData.deviceFunctionView);
    // 测试数据
    // globalData.deviceInfo.detail.states['onlineStatus'] = '1';
    // globalData.deviceInfo.detail.states['fault'] = '1';
    // globalData.deviceInfo.detail.states['powerStatus'] = '1';
    // globalData.deviceInfo.detail.states['workMode'] = '3';
    store.commit('appendDeviceStatus', globalData.deviceInfo?.detail.states);
    store.commit('setWebViewInfo', globalData.webViewInfo);
    store.commit('setDeviceInfo', globalData.deviceInfo);
    store.commit('setResourceFileList', globalData.resourceFileList);
    // store.commit('leftRightWindAngle', globaTest.deviceControlView);
    console.log('设备信息:', globalData.deviceInfo);
    console.log('设备控制视图:', globalData.deviceControlView);
    console.log('设备功能视图:', globalData.deviceFunctionView);
    if (globalData.deviceInfo.detail.categoryCode !== 'connector.device.type.gateway.ACCentralizedController') {
      if ($LoIsEmpty(globalData.deviceFunctionView) || $LoIsEmpty(globalData.deviceControlView)) {
        console.error('设备功能视图或控制视图为空');
        showError();
      } else {
        console.log('数据加载成功，显示页面');
        showSuccess();
      }
    } else {
      console.log('集控器设备，显示页面');
      showSuccess();
    }
  } catch (error) {
    console.error('main 函数执行出错:', error);
    showError();
  }
}

main();
_global.EventBus.$on(GLOBAL_EVENT.REFRESH, main);
