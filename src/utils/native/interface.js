import native from '@aiot-jhk/native';
import { parseUrl } from '@/utils/url-tool';
import { Dialog } from 'vant';
import { JHKToast } from '@/components/jhkui';
import _global from '../global';

export function getAccount() {
  return native.webBaseApi.getAccount();
}

export function getAccountProfile() {
  return native.webBaseApi.getAccountProfile();
}

export function getNetworkStatus() {
  return native.webBaseApi.getNetworkStatus();
}

export function getSDKVersionCode() {
  return native.jhkLegcayAPi.getSDKVersionCode();
}
export function getAppBaseInfo() {
  return Promise.all([
    native.webBaseApi.getAppBaseInfo().catch(() => ({})),
    native.jhkLegcayAPi.getDeviceId().catch(() => ''),
  ]).then(([appBaseInfo, deviceId]) => {
    appBaseInfo.deviceId = deviceId;
    return appBaseInfo;
  });
}

export function getWebViewInfo() {
  return native.webBaseApi.getWebViewInfo();
}

export const setStatusBarFontColor = async (dark = false) => {
  try {
    /**
     * 这里不要尝试加入缓存
     * 如果通过哈利跳转进入webview，会变成浅色主题，再切回来，缓存阻止变化，导致状态栏文字颜色不对
     */
    console.warn('设置导航栏文字主题', dark);
    // 本项目无 isJHK 环境变量，H5 固定运行在 App webview 中，无需环境判断
    const currentColor = dark ? '#ffffff' : '#000000';
    if (native.isAndroid) {
      if (canUseNativeApi('webBaseApi.setStatusBarColorImmersive')) {
        //isLight boolean 必传，是否浅色，默认false
        await native.webBaseApi.setStatusBarColorImmersive({ isLight: dark });
      } else {
        /**
         * 不支持单独设置状态栏文字颜色的情况下，什么都不做
         * 如果此时执行了setStatusBarColor，会导致状态栏重新出现，并且背景色很难搞定
         * 这里和产品确认过了，不再兼容处理
         */
      }
    } else {
      /**
       * iOS在沉浸式场景下，即使设置了背景颜色，也不会生效
       */
      await native.jhkLegcayAPi.setStatusBarColor(currentColor, dark ? 0 : 1);
    }
  } catch (err) {
    //
  }
};
// 电话报修
export function callFault(number) {
  return native.jhkLegcayAPi.call(`${number}`);
}

export function getDeviceState(deviceInfo) {
  // return JSON.parse(JSON.stringify(deviceStatus));
  return native.aiControlApi.getControlledDeviceState({
    deviceId: deviceInfo.deviceId,
  });
}

export function getWeather() {
  return native.aiControlApi.getWeather();
}

export function getControlledDeviceHomeInfo({ deviceId } = {}) {
  return native.aiControlApi.getControlledDeviceHomeInfo({ deviceId });
}

export function finishWebview() {
  native.jhkLegcayAPi.finish();
}

export function showNativeToast(text) {
  native.jhkLegcayAPi.showNativeToast(text);
}
export function deleteDevice({ deviceId } = {}) {
  if (!deviceId) {
    console.error('无效参数');
    return;
  }
  return native.aiControlApi
    .deleteDevice({
      deviceId,
    })
    .then((deleted) => {
      if (deleted) {
        console.log('success');
        showNativeToast('删除成功');
        finishWebview();
      }
      throw new Error('dnative api return false');
    })
    .catch((error) => {
      console.error(error);
      JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
    });
}

export function jumpToReconnect({ serialNumber, categoryCode } = {}, { replace = false } = {}) {
  console.log(serialNumber, categoryCode);
  if (!categoryCode || !serialNumber) {
    console.error('无效参数');
    return;
  }
  return native.webBaseApi.launchPage({
    url: 'flutter://jhk/addDevice/netConfigActivation',
    params: {
      scanCodeSn: serialNumber,
      scanCategoryCode: categoryCode,
    },
    config: {
      replace,
    },
  });
}

export function openDeviceSetting({ deviceId, brandTheme } = {}, { replace = false } = {}) {
  if (!deviceId) {
    console.error('无效参数');
    return Promise.reject(new Error('无效参数'));
  }
  const params = {
    deviceId,
  };

  if (brandTheme) {
    params.theme = brandTheme;
    params.nativeViewBgColor = '#FF222426';
  }

  return native.webBaseApi.launchPage({
    url: 'flutter://jhk/main/deviceSetting',
    params,
    config: {
      replace,
    },
  });
}
export function openDeviceSearch(
  { imei, categoryCode, productCode, searchType, homeId } = {},
  { replace = true } = {},
) {
  if (!imei || !categoryCode) {
    console.error('无效参数');
    return Promise.reject(new Error('无效参数'));
  }
  return native.webBaseApi.launchPage({
    url: 'flutter://jhk/addDevice/findHitachiCentralAirConditionerPage',
    params: {
      imei,
      categoryCode,
      productCode,
      searchType,
      homeId,
    },
    config: {
      isPresent: false,
      replace,
    },
  });
}

export function openServices({ categoryCode, serviceRemark = '', addressId = '' } = {}, { replace = false } = {}) {
  if (!categoryCode) {
    console.error('无效参数');
    return Promise.reject(new Error('无效参数'));
  }
  const serialNumber = _global.data.deviceInfo?.detail?.serialNumber;
  const deviceId = _global.data.deviceInfo?.detail?.deviceId;
  // 拼接预约服务页地址
  const appointQuery = [
    `deviceCategoryCode=${categoryCode}`,
    `serviceRemark=${encodeURIComponent(serviceRemark)}`,
    `autoServiceAddressId=${addressId}`,
    'navigationColor=f7f6f8',
    `serialNumber=${serialNumber}`,
    `deviceId=${deviceId}`,
  ].join('&');
  const appointBase = 'https://public-wxtv.hismarttv.com/weixintv/web/online-service.html';
  return native.webBaseApi.launchPage({
    url: `${appointBase}?${appointQuery}#/appoint-service`,
    config: {
      replace,
      hideBottomToolBar: true,
      addBottomSafePadding: false,
      hideCloseButton: true,
    },
  });
}

/**
 * 跳转地址管理页
 * @param {Object} options 业务参数
 * @param {string} [options.jumpSource='autoService'] 跳转来源
 * @param {string} [options.addressId=''] 地址 ID
 * @param {Object} config 页面配置
 * @param {boolean} [config.replace=false] 是否替换当前页
 * @returns {Promise}
 */
export function addressManagementPage({ jumpSource = 'autoService', addressId = '' } = {}, { replace = false } = {}) {
  const customerId = _global.data.accountInfo?.customerId;
  const homeId = _global.data.deviceInfo?.detail?.homeId;
  const addressQuery = [
    `.customerId=${customerId}`,
    `homeId=${homeId}`,
    `jumpType=${jumpSource}`,
    `addressId=${addressId}`,
  ].join('&');
  const addressBase = 'https://public-wxtv.hismarttv.com/weixintv/web/online-service.html';
  return native.webBaseApi.launchPage({
    url: `${addressBase}?${addressQuery}#/addressManagementPage`,
    config: {
      replace,
      hideBottomToolBar: true,
      addBottomSafePadding: false,
      hideCloseButton: true,
    },
  });
}

export function openWebWith({ url } = {}) {
  return native.jhkLegcayAPi.openWebWith({
    url,
    hideNavigation: false,
    hideBottomToolBar: true,
  });
}

async function nativeRequest(config) {
  try {
    const response = await native.webBaseApi.request(config);

    const { httpCode } = response || {};
    if (httpCode >= 200 && httpCode < 400) {
      return response.data;
    }
    throw response;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
nativeRequest.RequestSignType = native.webBaseApi.RequestSignType;
nativeRequest.RequestMethod = native.webBaseApi.RequestMethod;
nativeRequest.ContentType = native.webBaseApi.ContentType;
nativeRequest.ResponseType = native.webBaseApi.ResponseType;
nativeRequest.get = function (url, config = null) {
  const { query, purePath } = parseUrl(url);
  return nativeRequest({
    requestSignType: native.webBaseApi.RequestSignType.GW,
    ...config,
    params: {
      ...query,
      ...config?.params,
    },
    url: purePath,
    method: nativeRequest.RequestMethod.GET,
  });
};
nativeRequest.post = function (url, data = null, config = null) {
  return nativeRequest({
    requestSignType: native.webBaseApi.RequestSignType.GW,
    ...config,
    data: {
      ...data,
      ...config?.data,
    },
    url,
    method: nativeRequest.RequestMethod.POST,
  });
};

export { nativeRequest };

export const NETWORK_STATUS = native.webBaseApi.NetworkStatus;
/**
 * 自动包装 try catch
 * 并约定以 [error, result] 的格式返回
 * 进入 catch 分支时，保证 error 为真值时
 * @param {AsyncFunction} asyncFn 异步函数
 * @returns {Promise<[error, result]>}
 */
function withCatch(asyncFn) {
  return async function (...args) {
    let result;
    let error;
    try {
      result = await asyncFn(...args);
    } catch (e) {
      error = e || new Error('[withCatch]: error occur. but no message.');
    }
    return [error, result];
  };
}

async function updateApp() {
  return native.updateApp();
}

const confirmUpdateApp = withCatch(async function ({ updateTip = '请更新至App最新版本进行体验' } = {}) {
  return Dialog.confirm({
    title: updateTip,
    showCancelButton: true,
    confirmButtonText: '升级',
  });
});

// 检查接口是否存在？
export function canUseNativeApi(nativeApiName) {
  return native.canIUse(nativeApiName)?.[nativeApiName] === true;
}

// 接口存在，但是相关参数定义在高版本才支持
// 通过检查 sdkVersion 来判断是否支持是否
export function canUseSdkVersion(sdkVersion) {
  if (!sdkVersion) {
    return false;
  }
  const version = _global.data?.webViewInfo?.webSDK?.version;
  if (!version) {
    return false;
  }
  return +version >= +sdkVersion;
}

/**
 * 为调用 native 接口的函数，附加原生接口检查能力
 * 当没有对应的原生接口时，将弹出提示框
 * @param {function} fn 调用native接口的函数
 * @param {function} checkNeedUpdate 需要检查的native接口名称
 * @param {any} { updateTip } 升级弹窗文本
 * @returns {Promise<any>} { needUpdate, cancelUpdate }
 * needUpdate 是否需要更新
 * cancelUpdate 用户是否取消更新
 * 其他为接口正常返回值
 */
export function withUpdateCheck(fn, checkNeedUpdate, { updateTip, needTip = true } = {}) {
  if (typeof fn !== 'function') {
    return () => Promise.reject(new Error('fn is not function.'));
  }

  if (typeof checkNeedUpdate !== 'function') {
    return () => Promise.reject(new Error('fn is not function.'));
  }

  return async function (...args) {
    const needUpdate = checkNeedUpdate();
    if (needTip && needUpdate) {
      const [cancelUpdate] = await confirmUpdateApp({
        updateTip,
      });

      if (cancelUpdate) {
        return {
          needUpdate,
          cancelUpdate: true,
        };
      }

      updateApp();
      return {
        needUpdate,
      };
    }
    if (!needTip && needUpdate) {
      return {
        needUpdate,
      };
    }

    return fn(...args);
  };
}

export const batchDeleteDevice = withUpdateCheck(
  async function ({ deviceId } = {}) {
    return native.aiControlApi.batchDeleteDevice({ deviceId });
  },
  () => !canUseNativeApi('aiControlApi.batchDeleteDevice'),
);
export const updateDeviceInfo = withUpdateCheck(
  async function ({ deviceId, nickname } = {}) {
    return native.aiControlApi.updateDeviceInfo({ deviceId, nickname });
  },
  () => !canUseNativeApi('aiControlApi.updateDeviceInfo'),
);

// 绑定设备的app版本
const BINDING_VERSION = 1012;
// 跳转到设备绑定
export const hitachiACUnbindedListPage = withUpdateCheck(
  async function (
    { deviceId, imei, categoryCode, productCode, homeId } = {},
    { replace = true, isPresent = false } = {},
  ) {
    if (!imei || !categoryCode || !deviceId) {
      console.error('无效参数');
      return Promise.reject(new Error('无效参数'));
    }

    return native.webBaseApi.launchPage({
      url: 'flutter://jhk/addDevice/hitachiACUnbindedListPage',
      params: {
        deviceId,
        imei,
        categoryCode,
        productCode,
        homeId,
      },
      config: {
        isPresent,
        replace,
      },
    });
  },
  () => !canUseSdkVersion(BINDING_VERSION),
);
// 绑定跳转到相关智控页面
export const launchDeviceDetailPage = withUpdateCheck(
  async function ({ deviceId } = {}) {
    return native.aiControlApi.launchDeviceDetailPage({ deviceId });
  },
  () => !canUseNativeApi('aiControlApi.launchDeviceDetailPage'),
);

// 触发检查设备OTA状态，具体状态对应交互由原生处理
export const checkDeviceOTAStatus = withUpdateCheck(
  async function ({ deviceId, otaType, theme } = {}) {
    return native.aiControlApi.checkDeviceOTAStatus({ deviceId, otaType, theme });
  },
  () => !canUseNativeApi('aiControlApi.checkDeviceOTAStatus'),
  { needTip: false },
);
// 离线引导页面
export const offlineGuidePage = withUpdateCheck(
  async function ({ replace = false } = {}) {
    const deviceSn = _global.data.deviceInfo?.detail?.serialNumber;
    const deviceId = _global.data.deviceInfo?.detail?.deviceId;
    const categoryCode = _global.data.deviceInfo?.detail?.categoryCode;
    const productCode = _global.data.deviceInfo?.detail?.product?.code;
    if (!deviceSn || !deviceId) {
      return Promise.reject(new Error('无效参数'));
    }
    return native.webBaseApi.launchPage({
      url: 'flutter://jhk/control/offlineGuidePage',
      params: {
        deviceSn,
        deviceId,
        categoryCode,
        productCode,
        theme: 'YORK',
        nativeViewBgColor: '#FF222426',
      },
      config: {
        replace,
      },
    });
  },
  () => !canUseSdkVersion(1006),
  { needTip: false },
);
// 主动售后获取地址
export const getCustomValue = withUpdateCheck(
  async function (key) {
    return native.jhkLegcayAPi.getCustomValue(key);
  },
  () => !canUseSdkVersion(1018),
);

// 主动售后设置地址
export const saveCustomValue = withUpdateCheck(
  async function (key, value) {
    return native.jhkLegcayAPi.saveCustomValue(key, value);
  },
  () => !canUseSdkVersion(1018),
);
// 主动售后删除地址
export const removeCustomValue = withUpdateCheck(
  async function (key) {
    return native.jhkLegcayAPi.removeCustomValue(key);
  },
  () => !canUseSdkVersion(1018),
);
// 1018版本升级判断
export const checkVersion1018 = withUpdateCheck(
  async function () {
    return { needUpdate: false };
  },
  () => !canUseSdkVersion(1018),
);

export const addShortcut = withUpdateCheck(
  async function (param) {
    return native.webBaseApi.addShortcut(param);
  },
  () => !canUseSdkVersion(1026),
);

export const getBaseDeviceInfo = () => {
  return native.webBaseApi.getDeviceInfo();
};

/**
 * 打开电子说明书
 * @param {string} instructionCode 说明书编码
 * @returns {Promise}
 */
export async function openElectronicManual(instructionCode) {
  const manualBase = 'https://public-wxtv.hismarttv.com/weixintv/web/online-service.html';
  const manualQuery = 'showNavBar=auto&transHeader=1';
  const url = `${manualBase}?${manualQuery}#/instructionManualDetail?instructionCode=${instructionCode}`;
  return await native.webBaseApi.launchPage({
    url,
    config: {
      replace: false,
      hideNavigation: true,
      hideBottomToolBar: true,
      hideCloseButton: true,
      addTopSafePadding: false,
      addBottomSafePadding: false,
    },
  });
}

// 判断是否鸿蒙手机
export const isHarmonyOS = navigator?.userAgent?.includes('com.hisense.fly2tv_harmony');
