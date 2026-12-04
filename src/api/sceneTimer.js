import native from '@aiot-jhk/native';
import _global, { getAIoTApiParams, getPayloadParams } from '@/utils/global';
import { checkIsNetDisconnected } from '@/utils/checkError';

/**
 * 获取基础 payload 参数（sourceType/customerId/partnerId/deviceId）
 * @returns {Object}
 */
function getBasePayload() {
  const { sourceType, deviceId, partnerId } = getPayloadParams();
  const customerId = _global.data?.accountInfo?.customerId;
  return {
    sourceType,
    customerId,
    partnerId,
    deviceId,
  };
}

/**
 * 获取云定时信息
 * 接口路径：/4.0/iot/cloudTimers/smartlink/get
 * 返回 payload.cloudTimers，type=1 为分时地暖，否则为定时热水
 * @returns {Promise}
 */
export function smartlinkGet() {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/smartlink/get',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        ...getBasePayload(),
      },
    },
  });
}

/**
 * 云定时开关状态更新
 * 接口路径：/4.0/iot/cloudTimers/smartlink/updateStatus
 * @param {Object} params - { cloudTimerId, timerStatus }
 * @returns {Promise}
 */
export const smartlinkUpdateStatus = checkIsNetDisconnected((params) => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/smartlink/updateStatus',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        ...getBasePayload(),
        cloudTimerId: params.cloudTimerId,
        timerStatus: params.timerStatus,
        type: params.type,
      },
    },
  });
});

/**
 * 删除云定时任务
 * 接口路径：/4.0/iot/cloudTimers/smartlink/delete
 * @param {Object} params - { type, cloudTimerId?, detailIds? }
 * @returns {Promise}
 */
export const smartlinkDeleteTimer = checkIsNetDisconnected((params) => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/smartlink/delete',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        ...getBasePayload(),
        type: params.type,
        cloudTimerId: params.cloudTimerId,
        detailIds: params.detailIds,
      },
    },
  });
});

/**
 * 新增/更新水模块场景云定时（合并定时设置与重复周期更新）
 * 接口路径：/4.0/iot/cloudTimers/smartlink/add
 * @param {Object} params - { type, cloudTimer }
 * @returns {Promise}
 */
export const smarthlinkAddAndUpdate = checkIsNetDisconnected((params) => {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudTimers/smartlink/add',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        ...getBasePayload(),
        type: params.type,
        cloudTimer: params.cloudTimer,
      },
    },
  });
});
