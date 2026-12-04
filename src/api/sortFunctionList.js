import native from '@aiot-jhk/native';
import { getAIoTApiParams, getJHLApiParams } from '@/utils/global';
import _global from '@/utils/global';
import { cloneDeep } from 'lodash-es';

// 云缓存业务类型
export const BUSSINESS_DATA_TYPE = {
  // 附加功能云缓存排序key
  additionalFunction: 'sortCommonFunctions',
};

/**
 * 查询云端排序数据
 * @param {Array} businessDataTypes - 业务类型数组
 * @returns {Promise} 接口响应
 */
export async function getSortedFunctionList(businessDataTypes = []) {
  // 兜底为空对象，避免 deviceInfo 缺失时解构抛 TypeError
  const { partnerId, deviceId } = _global?.data?.deviceInfo ?? {};
  const res = getJHLApiParams();
  const { customerId } = res;
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudCache/operationData/query',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        customerId: customerId,
        homeId: _global.data?.currentHome?.homeId,
        partnerId: partnerId,
        deviceId: deviceId,
        businessDataTypes: businessDataTypes,
      },
    },
  });
}

/**
 * 更新云端排序数据
 * @param {String} businessType - 业务类型
 * @param {String} data - JSON字符串格式的排序数据
 * @returns {Promise} 接口响应
 */
export async function updateFunctionList(businessType, data) {
  // 兜底为空对象，避免 deviceInfo 缺失时解构抛 TypeError
  const { partnerId, deviceId } = _global?.data?.deviceInfo ?? {};
  const res = getJHLApiParams();
  const { customerId } = res;
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/cloudCache/operationData/update',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        customerId: customerId,
        businessDataDim: {
          customerId: customerId,
          homeId: _global.data?.currentHome?.homeId,
          partnerId: partnerId,
          deviceId: deviceId,
        },
        businessDataType: businessType,
        businessData: data,
      },
    },
  });
}

/**
 * 根据排序后的数组和原数组，得到最终排序后的数据
 * @param {Array} sortedKeys - 排序后的 modelFunction 数组
 * @param {Array} originData - 原始数据数组
 * @returns {Array} 排序后的数据数组，新增功能排在末尾
 */
export function getFinalFunctionsBySortedList(sortedKeys = [], originData = []) {
  const cloneKeys = cloneDeep(sortedKeys);
  const cloneFunctions = cloneDeep(originData);

  // 建立 modelFunction → index 的映射
  const sortsMap = {};
  cloneKeys.forEach((key, index) => {
    sortsMap[key] = index;
  });

  // 排序：已排序的按顺序，未排序的（新增功能）排在末尾（index = 999）
  const res = cloneFunctions.sort(
    (a, b) => (sortsMap[a?.actionInfo?.modelFunction] ?? 999) - (sortsMap[b?.actionInfo?.modelFunction] ?? 999),
  );

  return res;
}
