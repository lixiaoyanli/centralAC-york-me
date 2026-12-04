import native from '@aiot-jhk/native';
import { getAIoTApiParams } from '@/utils/global';
import _global from '@/utils/global';
// 获取空调内机设备列表
export function getDeviceList(params = {}) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/list',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        ...params,
      },
    },
  });
}
// 名称更新接口
export function updateName(config) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/update',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        partnerId: _global.data.deviceInfo.partnerId,
        device: {
          id: _global.data.deviceInfo.deviceId,
        },
        nickname: config,
      },
    },
  });
}
// 解除设备

export function unbindGateway() {
  console.log('=================');
  console.log(_global.data.deviceInfo);
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/unbindGateway',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        homeId: _global.data.deviceInfo.detail.homeId,
        device: {
          categoryCode: _global.data.query.categoryCode,
          comModuleId: _global.data.deviceInfo.detail.comModuleId,
        },
      },
    },
  });
}

// 待绑定列表
export function getTobBeBinding() {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/hitachi/queryBinding',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId: _global.data.accountInfo.customerId,
        devices: [
          {
            homeId: _global.data.deviceInfo.detail.homeId,
            comModuleId: _global.data.deviceInfo.detail.comModuleId,
          },
        ],
      },
    },
  });
}
