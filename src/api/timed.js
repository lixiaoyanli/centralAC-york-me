import native from '@aiot-jhk/native';
import { getAIoTApiParams } from '@/utils/global';
import _global from '@/utils/global';
// import { result } from '@/pages/timed/component/commonData.js';

// 获取设备的云定时列表
export function getCloudTimersList() {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/list',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
      },
    },
  });
}
// 获取设备支持的云定时指令列表
export function getCloudTimersConfig() {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/config/get',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
      },
    },
  });
}
export function getCloudTimersRecents(params) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/getLast',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
        ...params,
      },
    },
  });
}
// 新增云定时
export function cloudTimersAdd(cloudTimer) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/add',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
        cloudTimer,
      },
    },
  });
}
// 删除云定时
export function cloudTimersDelete(cloudTimerIds) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/delete',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
        cloudTimerIds,
      },
    },
  });
}
// 更新云定时
export function cloudTimersUpdate(cloudTimer) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/update',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
        cloudTimer,
      },
    },
  });
}
// 更新云定时的开关状态
export function cloudTimersUpdateStatus(payload) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/updateStatus',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        deviceId: _global.data.deviceInfo.deviceId,
        ...payload,
      },
    },
  });
}
