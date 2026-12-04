import Vue from 'vue';

export const DEFAULTS = {
  LICENSE: '1015',
  APP_PACKAGE_NAME: 'com.hisense.h5-airconditioner',
  LANGUAGE_ID: 0,
  // 移动端=1 电视端=0
  DEVICE_TYPE: 1,
  VERSION: '1.0',
  PROVIDER_HISENSE: 'Hisense',
  URL_HISENSE: 'Hisense',
  WXPUSHSRC: 0,
  DEFAULT_VALUE: '-1',
  DEVICE_ID: '86100400000100100000fffe00000000',
  SETTING_CODE: 'setting',
};

const EventBus = new Vue();

const _global = {
  data: {},
  EventBus,
};

export default _global;

export function getAccountInfo() {
  return _global.data?.accountInfo ?? {};
}

export function getDeviceInfo() {
  return _global.data?.deviceInfo ?? {};
}

export function getDeviceDetail() {
  return _global.data?.deviceInfo?.detail ?? {};
}

export function getLocatioin() {
  const { province, city, district } = _global.data?.currentHome?.homeLocation ?? {};
  return { province, city, district };
}

export function getAIoTApiParams() {
  const appVersion = _global.data?.appBaseInfo.appVersionName;
  const accessToken = _global.data?.accountInfo.token;
  const deviceId = _global.data?.appBaseInfo.deviceId;
  const randomArr = new Uint32Array(1);
  window.crypto.getRandomValues(randomArr);
  const randomNum = randomArr[0] % 100000000;

  return {
    accessToken,
    deviceId,
    header: {
      messageId: 'h5-native-request' + Date.now() + randomNum,
      timestamp: Date.now(),
      languageId: 0,
    },
    appVersion,
  };
}

export function getPayloadParams() {
  // const accessToken = _global.data?.accountInfo.token;
  // const customerId = _global.data?.accountInfo.customerId;
  // const deviceId = _global.data.deviceInfo?.detail?.serialNumber;
  const deviceId = _global.data.deviceInfo?.detail?.deviceId;
  // const wifiId = _global.data.deviceInfo?.detail?.comModuleId;
  const homeId = _global.data.deviceInfo?.detail?.homeId;
  const categoryCode = _global.data.deviceInfo?.categoryCode;
  const productCode = _global.data.deviceInfo?.productCode;
  const partnerId = _global.data.deviceInfo?.partnerId;
  return {
    // 取值参考wiki，新版爱家App为20
    sourceType: 20,
    deviceId,
    homeId,
    categoryCode,
    productCode,
    partnerId,
  };
}

export function clearRefreshInterval() {
  clearInterval(_global.data.refreshInterval);
  _global.data.refreshInterval = null;
}

export function setRefreshInterval(refreshFunc) {
  clearRefreshInterval();
  _global.data.refreshInterval = setInterval(refreshFunc, 30000);
}

export function getJHLApiParams() {
  const accessToken = _global.data?.accountInfo.token;
  const customerId = _global.data?.accountInfo.customerId;
  const deviceId = _global.data.deviceInfo?.detail?.serialNumber;
  const wifiId = _global.data.deviceInfo?.detail?.comModuleId;
  const homeId = _global.data.deviceInfo?.detail?.homeId;
  const categoryCode = _global.data.deviceInfo?.categoryCode;
  const productCode = _global.data.deviceInfo?.productCode;
  const partnerId = _global.data.deviceInfo?.partnerId;
  const deviceIdJHK = _global.data.deviceInfo?.detail?.deviceId;
  return {
    accessToken,
    token: accessToken,
    customerId,
    deviceId,
    wifiId,
    homeId,
    categoryCode,
    productCode,
    timestamp: Math.floor(Date.now() / 1000),
    partnerId,
    deviceIdJHK,
  };
}

/**
 * 获取移动会员子系统参数
 */
export function getHIVIPParams() {
  const accessToken = _global.data?.accountInfo.token;
  const customerId = _global.data?.accountInfo.customerId;
  const subscriberId = _global.data?.accountInfo.subscriberId;
  const deviceId = _global.data.deviceInfo?.deviceId;
  const appVersion = _global.data?.appBaseInfo.appVersionName;
  return {
    customerId,
    subscriberId,
    deviceId,
    accessToken,
    license: DEFAULTS.LICENSE,
    appPackageName: DEFAULTS.APP_PACKAGE_NAME,
    languageId: DEFAULTS.LANGUAGE_ID,
    appVersionName: DEFAULTS.DEFAULT_VALUE,
    appVersionCode: DEFAULTS.DEFAULT_VALUE,
    deviceExt: DEFAULTS.DEFAULT_VALUE,
    deviceType: DEFAULTS.DEVICE_TYPE,
    timeStamp: Math.floor(Date.now() / 1000),
    appVersion,
    version: DEFAULTS.VERSION,
  };
}
