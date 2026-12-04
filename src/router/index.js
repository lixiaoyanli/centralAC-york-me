import Router from 'vue-router';
import Vue from 'vue';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { ROUTE_NAME } from './routeName.js';
import store from '@/store';

// const { pageViewLog } = getLoggerFunc();

Vue.use(Router);
// 解决报错 此方法只针对VueRouter3.0以上
const originalPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err);
};
const routes = [
  {
    path: '/',
    name: ROUTE_NAME.MainLauncher,
    component: () => import('@/layout/MainLauncher'),
    meta: {
      offlineNoBackFlag: true,
    },
  },
  //设置页面-
  {
    path: '/SettingUp',
    name: ROUTE_NAME.SettingUp,
    component: () => import('@/pages/setting/SettingUp.vue'),
    meta: {
      curpagename: '空调设置页面',
      offlineNoBackFlag: true,
    },
  },
  // 离线详情-
  {
    path: '/OfflinePage',
    name: ROUTE_NAME.OfflinePage,
    component: () => import('@/pages/deviceStatus/OfflinePage.vue'),
    meta: {
      offlineNoBackFlag: true,
    },
  },
  {
    path: '/TimedListPage',
    name: ROUTE_NAME.TimedListPage,
    component: () => import('@/pages/timed/TimedListPage.vue'),
  },
  {
    //空调滤网页面
    path: '/FilterDetailPage',
    name: ROUTE_NAME.FilterDetailPage,
    component: () => import('@/pages/filter/NewFilterDetailPage.vue'),
    meta: {
      curpagename: '空调滤网页面',
    },
  },
  {
    //故障排除页面
    path: '/FaultDetailPage',
    name: ROUTE_NAME.FaultDetailPage,
    component: () => import('@/pages/fault/FaultDetailPage.vue'),
    meta: {
      curpagename: '故障排除页面',
      offlineNoBackFlag: true,
    },
  },
  {
    //控制器设置页
    path: '/lineController',
    name: ROUTE_NAME.lineController,
    component: () => import('@/pages/lineController/LineController.vue'),
    meta: {
      curpagename: '控制器设置页',
    },
  },
  // 附加功能排序
  {
    path: '/AdditionalFunctionSort',
    name: ROUTE_NAME.AdditionalFunctionSort,
    component: () => import('@/pages/additionalFunctionSort/AdditionalFunctionSort.vue'),
    meta: {
      curpagename: '附加功能排序页面',
      offlineNoBackFlag: true,
    },
  },
  // 空气盒子空气质量详情
  {
    path: '/AirQualityDetailPage',
    name: ROUTE_NAME.AirQualityDetailPage,
    component: () => import('@/pages/airQuality/AirQualityDetailPage.vue'),
    meta: {
      curpagename: '空气质量详情',
      offlineNoBackFlag: true,
    },
  },
];

const router = new Router({
  routes,
});

router.afterEach((to, from) => {
  // report log-页面浏览埋点
  // if (to?.meta?.curpagename) {
  //   pageViewLog({ curpagename: to?.meta?.curpagename });
  // }
  store.commit('setPreHistoryRoute', from?.name);
});

export default router;
