import _global from '@/utils/global';
import { forEach as $LoForEach } from 'lodash-es';

function getDeviceId() {
  const { serialNumber: deviceId } = _global.data.deviceInfo?.detail ?? {};
  return deviceId;
}
function getCustomerId() {
  return _global.data?.accountInfo?.customerId ?? {};
}
function getHomeId() {
  return _global.data?.currentHome?.homeId ?? '';
}
export function getStorage(name, params) {
  const storage = window.localStorage.getItem(name + getDeviceId());
  if (storage && storage != 'undefined') {
    return JSON.parse(storage);
  }
  return params;
}

export function setStorage(name, data) {
  if (data) window.localStorage.setItem(name + getDeviceId(), JSON.stringify(data));
}
export function getSessionStorage(name, params) {
  const storage = window.sessionStorage.getItem(name + getDeviceId());
  if (storage && storage != 'undefined') {
    return JSON.parse(storage);
  }
  return params;
}

export function setSessionStorage(name, data) {
  if (data) window.sessionStorage.setItem(name + getDeviceId(), JSON.stringify(data));
}

export function removeStorage(name) {
  window.localStorage.removeItem(name + getDeviceId());
}

const KET_TYPE = {
  customerId: getCustomerId,
  deviceId: getDeviceId,
  homeId: getHomeId,
};
const getKeyItem = (otherNameList = {}) => {
  let key = '';
  $LoForEach(otherNameList, (i) => {
    const name = KET_TYPE[i]();
    if (name) {
      key += name;
    }
  });
  return key;
};

/**
 * 设置通用存储项
 *
 * @param {string} name 存储项的主名称
 * @param {string[]} otherNameList 维度名称列表，用于生成唯一键（deviceId、homeId、customerId）
 * @param {any} data 要存储的数据
 */
export function setGeneralStorage({ name, otherNameList = [] }, data) {
  if (data !== undefined) window.localStorage.setItem(name + getKeyItem(otherNameList), JSON.stringify(data));
}

/**
 * 获取通用存储项
 *
 * @param {string} name 存储项的主名称
 * @param {string[]} otherNameList 维度名称列表，用于生成唯一键（deviceId、homeId、customerId）
 * @param {any} params 异常返回兜底数据
 */
export function getGeneralStorage({ name, otherNameList = [] }, params) {
  const storage = window.localStorage.getItem(name + getKeyItem(otherNameList));
  if (storage && storage != 'undefined') {
    return JSON.parse(storage);
  }
  return params;
}
