import native from '@aiot-jhk/native';
import _global, { getAIoTApiParams, getPayloadParams, getJHLApiParams } from '@/utils/global';
import { SCENE_CODE, FREEZE_REMINDER_BUSINESSCODE } from '@/constants/commonConstants';

const sourceType = 20;

// 构造设备相关 payload 参数
function getDevicePayloadParams(data = {}) {
  const { detail, partnerId } = _global.data.deviceInfo;
  const { deviceId, homeId } = detail ?? {};
  const customerId = _global.data.accountInfo?.customerId;
  return {
    sourceType,
    customerId,
    deviceId,
    partnerId,
    homeId,
    ...data,
  };
}

export function getDeviceControlView(deviceInfo, accountInfo, sceneCode) {
  return native.webBaseApi
    .request({
      url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/layout/smartHomeApp/control',
      method: native.webBaseApi.RequestMethod.POST,
      requestSignType: native.webBaseApi.RequestSignType.GW,
      data: {
        ...getAIoTApiParams(),
        payload: {
          customerId: accountInfo.customerId,
          categoryCode: deviceInfo.categoryCode,
          productCode: deviceInfo.productCode,
          sceneCode,
          terminalTypeCode: native.isIOS ? '002' : '001',
        },
      },
    })
    .then((response) => {
      // 背景图片预加载
      const bgImg = response?.data?.payload?.pageInfo?.backgroundImage;
      if (bgImg) {
        Object.keys(bgImg)?.forEach((v) => {
          const imgPreload = new Image();
          imgPreload.src = bgImg[v];
        });
      }
      return response;
    });
}

export function getGatewayAndSubDeviceFunctions(deviceInfo) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/function/getGatewayAndSubDeviceFunctions',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType,
        deviceInfo: {
          categoryCode: deviceInfo.categoryCode,
          productCode: deviceInfo.productCode,
          // 动态物模型
          partnerId: deviceInfo.partnerId,
          deviceId: deviceInfo.deviceId,
        },
      },
    },
  });
}

export function getDeviceFunctionView(deviceInfo) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/function/getByProduct',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType,
        products: [
          {
            categoryCode: deviceInfo.categoryCode,
            productCode: deviceInfo.productCode,
            // 动态物模型
            partnerId: deviceInfo.partnerId,
            deviceId: deviceInfo.deviceId,
          },
        ],
      },
    },
  });
}

export function getDeviceDetail(deviceInfo, accountInfo) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/detail',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType,
        customerId: accountInfo.customerId,
        deviceId: deviceInfo.deviceId,
        partnerId: deviceInfo.partnerId,
      },
    },
  });
}

export function getResourceFileList(deviceInfo) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/layout/resourceFile/list',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        productCodeInfo: {
          categoryCode: deviceInfo.categoryCode,
          productCode: deviceInfo.productCode,
        },
        sceneCodeList: [SCENE_CODE?.[_global.data.query.categoryCode] || 'HitachiACMainPageTopPic'],
      },
    },
  });
}

export function refreshDeviceStatus(deviceInfo) {
  try {
    if (!deviceInfo?.detail?.serialNumber || !deviceInfo?.detail?.comModuleId) {
      console.log('serialNumber or comModuleId is null');
      return;
    }
    return native.webBaseApi.request({
      url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/refreshDeviceStatus',
      method: native.webBaseApi.RequestMethod.POST,
      requestSignType: native.webBaseApi.RequestSignType.GW,
      data: {
        ...getAIoTApiParams(),
        payload: {
          sourceType,
          serialNumber: deviceInfo?.detail?.serialNumber,
          comModuleId: deviceInfo?.detail?.comModuleId,
        },
      },
    });
  } catch (error) {
    console.log(error);
  }
}
export function refreshDeviceState(deviceInfo) {
  try {
    if (!deviceInfo?.detail?.serialNumber || !deviceInfo?.detail?.comModuleId) {
      console.log('serialNumber or comModuleId is null');
      return;
    }
    return native.webBaseApi.request({
      url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/state/refreshDeviceState',
      method: native.webBaseApi.RequestMethod.POST,
      requestSignType: native.webBaseApi.RequestSignType.GW,
      data: {
        ...getAIoTApiParams(),
        payload: {
          deviceIds: [
            {
              partnerId: deviceInfo.partnerId,
              deviceId: deviceInfo.deviceId,
            },
          ],
        },
      },
    });
  } catch (error) {
    console.log(error);
  }
}
// 查询功能间的关联关系
export function getMutexDetail(activeFunctions) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/function/relations',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        // 必传
        sourceName: 'h5',
        sourceType,
        partnerId: _global.data?.deviceInfo?.partnerId,
        deviceId: _global.data?.deviceInfo?.deviceId,
        categoryCode: _global.data?.deviceInfo?.categoryCode,
        productCode: _global.data?.deviceInfo?.productCode,
        activeFunctions,
      },
    },
  });
}

export const getHomeDetail = ({ accountInfo, deviceInfo }) => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/home/detail',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType,
        customerId: accountInfo.customerId,
        homeId: deviceInfo?.detail?.homeId,
        device: {
          partnerId: deviceInfo?.partnerId,
          deviceId: deviceInfo?.deviceId,
        },
      },
    },
  });
};
// 获取主动售后状态
export const getAfterSaleDetail = () => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/1.0/iot/service/center/aftersale/active/switch/detail',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        customerId: _global.data.accountInfo?.customerId,
        homeId: _global.data.deviceInfo.detail.homeId,
      },
    },
  });
};
// 设置主动售后状态与地址
export const setAfterSaleSwitch = ({ flag, addressId }) => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/1.0/iot/service/center/aftersale/active/switch',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        customerId: _global.data.accountInfo?.customerId,
        homeId: _global.data.deviceInfo.detail.homeId,
        flag,
        addressId,
      },
    },
  });
};
//op配置查询pdf文件
export async function getOpPdfInfo() {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/1.0/iot/service/center/instruction/list',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        featureCode: _global.data?.deviceInfo?.detail?.product?.featureCode,
        serialNumber: _global.data?.deviceInfo?.detail?.serialNumber,
      },
    },
  });
}

// 获取防冻提醒信息
export const getFreezeProofingInfo = () => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/device/notifyReceiveSetting/query',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType,
        customerId: _global.data.accountInfo?.customerId,
        partnerId: _global.data?.deviceInfo?.partnerId,
        deviceId: _global.data?.deviceInfo?.deviceId,
        homeId: _global.data.deviceInfo.detail.homeId,
        businessCodes: FREEZE_REMINDER_BUSINESSCODE,
      },
    },
  });
};

// 切换防冻提醒状态
export const setFreezeProofingSwitch = (enableReceiveNotify) => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/device/notifyReceiveSetting/switch',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        sourceType,
        customerId: _global.data.accountInfo?.customerId,
        partnerId: _global.data?.deviceInfo?.partnerId,
        deviceId: _global.data?.deviceInfo?.deviceId,
        homeId: _global.data.deviceInfo.detail.homeId,
        businessCode: FREEZE_REMINDER_BUSINESSCODE,
        enableReceiveNotify,
      },
    },
  });
};

// 查询当日，当月用电量，除湿量
export function getLectricityStatistics(data) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/databoard/aircondition/hitachi/lectricityStatistics',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: getDevicePayloadParams(data),
    },
  });
}

// 查询环境数据历史数据
export function getCentralAirIndexHistoryData(data) {
  return native.webBaseApi.request({
    url:
      window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/databoard/aircondition/hitachi/getCentralAirIndexHistoryData',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: getDevicePayloadParams(data),
    },
  });
}

// 查询空气质量详情页统计数据
export function getCentralAirIndexStatisticData(data) {
  return native.webBaseApi.request({
    url:
      window.APP_CONFIG.VUE_APP_API_WG_DOMAIN +
      '/4.0/iot/databoard/aircondition/hitachi/getCentralAirIndexStatisticData',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: getDevicePayloadParams(data),
    },
  });
}

export function getModesFunctionsFun(modeCodes = []) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/function/getModesFunctions',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        ...getPayloadParams(),
        modeCodes,
      },
    },
  });
}

// 哈利提示列表查询
export async function getHaliTipsList() {
  try {
    const { deviceIdJHK: deviceId, categoryCode, partnerId } = getJHLApiParams();
    const res = await native.webBaseApi.request({
      url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/home/harley/query',
      method: native.webBaseApi.RequestMethod.POST,
      requestSignType: native.webBaseApi.RequestSignType.GW,
      data: {
        ...getAIoTApiParams(),
        payload: {
          sourceType,
          categoryCode,
          partnerId,
          deviceId,
        },
      },
    });
    const { data: { payload: { data = [] } = {} } = {} } = res;
    if (!data.length) {
      throw { empty: true };
    }
    console.warn('哈利数据查询成功', data);
    return data;
  } catch (err) {
    console.warn('哈利数据查询异常', err);
    throw err;
  }
}
