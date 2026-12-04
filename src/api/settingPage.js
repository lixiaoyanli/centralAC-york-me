import native from '@aiot-jhk/native';
import { getAIoTApiParams } from '@/utils/global';

//空调自检配置项
export async function getDiagnosisItems(_http, params) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/1.0/iot/ac/getDiagnosisItems',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: params,
  });
}

// 设备标签保存,payload:需要保存的labels数组
export async function batchSave(payload) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/label/batchSave',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        labels: payload || [],
      },
    },
  });
}
// 虚拟设备删除
export async function virtualDeleteDevice({ customerId, partnerId, deviceId }) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/unbind',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType: 20,
        customerId,
        devices: [
          {
            partnerId,
            deviceId,
          },
        ],
      },
    },
  });
}
