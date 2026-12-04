import dayjs from 'dayjs';
import { Dialog } from 'vant';
import { parseSearch } from '@/utils/url-tool';
import { cloneDeep } from '@/utils/tool';
import _global from '@/utils/global';
import { setRefreshInterval } from '@/utils/global';
import mutexComfig from '@/utils/Device/mutex/mutexConfig.json';
import { CATEGORYCODE } from '@/constants/functionCode';
import { CATEGORY_CODE } from '@/constants/commonConstants';
import {
  NETWORK_STATUS,
  finishWebview,
  getAccount,
  getAccountProfile,
  getAppBaseInfo,
  getControlledDeviceHomeInfo,
  getNetworkStatus,
  getWeather,
  getWebViewInfo,
  getSDKVersionCode,
  checkDeviceOTAStatus,
  getCustomValue,
  removeCustomValue,
  canUseNativeApi,
  getBaseDeviceInfo,
  setStatusBarFontColor,
} from '@/utils/native/interface';
import {
  getDeviceControlView,
  getDeviceDetail,
  // getGatewayAndSubDeviceFunctions,
  getDeviceFunctionView,
  getResourceFileList,
  refreshDeviceState,
  getMutexDetail,
  getHomeDetail,
  getAfterSaleDetail,
  setAfterSaleSwitch,
  getOpPdfInfo,
} from '@/api/aiot';
import store from '@/store';
import { decrypt } from '@/utils/secretAES';
import native from '@aiot-jhk/native';
import { getDeviceList } from '@/api/deviceList';
import { getFreezeProofingShowInfo } from '@/utils/api-get';
import { getAreaSetting } from '@/api/area';

const { isAndroid } = native;
const shortcutShowRequest = async () => {
  let canShortAddShortcut = false;
  try {
    canShortAddShortcut = canUseNativeApi('webBaseApi.addShortcut');
    if (isAndroid) {
      const res = await getBaseDeviceInfo();
      // addShortcut 1存在，0不存在
      canShortAddShortcut = canShortAddShortcut && +res.addShortcut;
    }
  } catch (e) {
    canShortAddShortcut = false;
  }
  store.commit('setCanShortAddShortcut', canShortAddShortcut);
};
async function parseGlobalData() {
  const globalData = {
    query: parseSearch(window.location.search),
  };

  // 开发环境下，如果没有传递参数，使用默认的 mock 参数
  if (process.env.VUE_APP_DEVELOPMENT === 'true') {
    if (!globalData.query.categoryCode) {
      globalData.query.categoryCode = 'connector.device.type.aircondition';
    }
    if (!globalData.query.productCode) {
      globalData.query.productCode = '1B000001059';
    }
    if (!globalData.query.deviceId) {
      globalData.query.deviceId = '86100c00a01000200000fffe88b86317aaaa:1kk0500pxn000098765aaaa';
    }
    if (!globalData.query.partnerId) {
      globalData.query.partnerId = '1001';
    }
  }

  if (globalData.query.statusBarHeight) {
    store.commit('setWebViewInfo', {
      statusBar: {
        height: globalData.query.statusBarHeight,
      },
    });
  }
  // console.log(globalData);
  const getAccountReq = getAccount();
  const getAppBaseInfoReq = getAppBaseInfo();
  const getWebViewInfoReq = getWebViewInfo();
  const getSdkVersionCodeReq = getSDKVersionCode();
  globalData.deviceInfo = {
    categoryCode: globalData.query.categoryCode,
    productCode: globalData.query.productCode,
    deviceId: globalData.query.deviceId,
    partnerId: globalData.query.partnerId,
  };

  const [accountInfo, appBaseInfo, webViewInfo, version] = await Promise.all([
    getAccountReq,
    getAppBaseInfoReq,
    getWebViewInfoReq,
    getSdkVersionCodeReq,
  ]);
  globalData.accountInfo = accountInfo;
  globalData.appBaseInfo = appBaseInfo;
  globalData.webViewInfo = {
    ...webViewInfo,
    webSDK: { version, ...webViewInfo?.webSDK },
  };
  _global.data = globalData;
  console.log(globalData.webViewInfo, 'globalData.webViewInfo');
  return globalData;
}

// 获取 内机的集控器新信息
const getDeviceListReq = async () => {
  try {
    const meshRole = _global.data.deviceInfo?.detail?.meshRole;
    const homeId = _global.data.deviceInfo?.detail?.homeId;
    if (+meshRole === 2) {
      const res = await getDeviceList({ withMultiSplit: true });
      const payload = res?.data?.payload;
      if (payload?.status === 'SUCCESS') {
        const deviceInfo = payload?.devices?.find(
          (item) => item?.comModuleId && item?.serialNumber === item?.comModuleId,
        );
        const airQualityList = (payload?.devices || [])?.filter(
          (i) => i?.homeId === homeId && i?.categoryCode === CATEGORYCODE.AIRQUALITY,
        );
        store.commit('setAirQualityList', airQualityList);
        store.commit('setCenterDeviceInfo', deviceInfo || {});
      }
    }
  } catch (e) {
    console.log('内机的集控器新信息报错');
  }
};

async function getRestData() {
  try {
    const getAccountProfileReq = getAccountProfile();
    const getNetworkStatusReq = getNetworkStatus();

    const [accountProfile, network] = await Promise.all([getAccountProfileReq, getNetworkStatusReq]);
    _global.data.accountProfile = accountProfile;
    _global.data.network = cloneDeep(network);
    store.commit('setNetwork', _global.data.network);
  } catch (error) {
    //
  }

  try {
    const resourceFileList = await getResourceFileList(_global.data.deviceInfo, _global.data.accountInfo);
    _global.data.resourceFileList = cloneDeep(resourceFileList?.data?.payload?.sceneList);
    const [currentHome, weather] = await Promise.all([
      getControlledDeviceHomeInfo(_global.data.deviceInfo),
      getWeather(),
    ]);
    _global.data.currentHome = currentHome;
    _global.data.weather = weather;
    // 给家庭信息赋值
    store.commit('setCurrentHome', _global.data.currentHome);
    // 查询功能间的关联关系
    await getMutexBale();
    getAreaSetting();
  } catch (error) {
    //
  }
  try {
    // 约克系列设备 OTA 检查 - 直接使用 CATEGORY_CODE 对象的所有值
    const categoryCodes = Object.values(CATEGORY_CODE);

    if (categoryCodes.includes(_global.data.deviceInfo.detail.categoryCode)) {
      checkDeviceOTAStatus({
        deviceId: _global.data.deviceInfo.deviceId,
        otaType: '2',
        theme: 'YORK',
      });
    }
  } catch (error) {}
}

async function getAfterSaleInfo() {
  try {
    const res = await getAfterSaleDetail();
    const payload = res?.data?.payload;
    if (payload?.status === 'SUCCESS' && payload?.activeAfterSaleSwitchDetail) {
      const addressInfo = decrypt(payload?.activeAfterSaleSwitchDetail?.address);
      if (addressInfo) {
        const decryptData = JSON.parse(addressInfo);
        const addressStr = [
          decryptData.provinceName,
          decryptData.cityName,
          decryptData.countyName,
          decryptData.streetName,
          decryptData.address,
        ].join('');
        payload.activeAfterSaleSwitchDetail.address = addressStr;
      }
      store.commit('setAfterSale', {
        ...payload?.activeAfterSaleSwitchDetail,
      });
    }
  } catch (error) {}
}

function regesiterCallback2() {
  window.jsApi4Native.acReceivedBizMessage = (data) => {
    // AI好空气相关逻辑已移除
    console.log('acReceivedBizMessage received but AI features disabled:', data);
  };
}
function regesiterCallback() {
  window.jsApi4Native.acControlledDeviceStateChange = (data) => {
    if (data?.deviceId === _global.data?.deviceInfo.deviceId) {
      console.log('===acControlledDeviceStateChange===', data?.states);
      store.commit('appendDeviceStatus', {
        ...data.states,
      });
    }
  };

  window.jsApi4Native.acControlledDeviceRemoved = (data) => {
    // console.log('acControlledDeviceRemoved call', data?.deviceId);
    store.commit('setRemoveDeviceId', data?.deviceId);
    if (data?.deviceId === _global.data?.deviceInfo.deviceId) {
      Dialog.confirm({
        title: '当前设备已被移除',
        showCancelButton: false,
        confirmButtonText: '退出',
      })
        .then(() => {
          finishWebview();
        })
        .catch(() => {
          finishWebview();
        });
    }
  };

  window.jsApi4Native.acControlledDeviceDetailChange = async (data) => {
    // console.log('acControlledDeviceDetailChange call', data?.deviceId);
    if (data?.deviceId === _global.data?.deviceInfo.deviceId) {
      console.log('acControlledDeviceDetailChange call', data?.deviceId);
      try {
        const deviceDetail = await getDeviceDetail(_global.data.deviceInfo, _global.data.accountInfo);
        _global.data.deviceInfo.detail = cloneDeep(deviceDetail?.data?.payload?.device ?? {});
        store.commit('setDeviceInfo', _global.data.deviceInfo);
      } catch (error) {
        console.log('error occur in acControlledDeviceRemoved callback');
        console.error(error);
      }
    }
  };

  window.jsApi4Native.webViewPageShow = webViewPageShowFuc;
  window.jsApi4Native.networkStatusChanged = async (status) => {
    // console.log('acControlledDeviceDetailChange call', data?.deviceId);
    console.log('networkStatusChanged call', status);
    try {
      status = status ? `${status}` : NETWORK_STATUS.NONE;
      _global.data.network = {
        connected: status !== NETWORK_STATUS.NONE,
        status,
        wifiConnected: status === NETWORK_STATUS.WLAN,
        mobileDataConnected: status === NETWORK_STATUS.MOBILE_DATA,
      };
      store.commit('setNetwork', _global.data.network);
    } catch (error) {
      console.log('error occur in acControlledDeviceRemoved callback');
      console.error(error);
    }
  };
  // 应用前后台切换回调
  window.jsApi4Native.baseAppStatusDidChange = async (/* data */) => {
    // console.log('====baseAppStatusDidChange=====' + JSON.stringify(data));
    // "0"-前台，"1"-后台
  };
  regesiterCallback2();
}

async function webViewPageShowFuc(status) {
  try {
    if (status === 1 && store.state.addressServe) {
      // 标致设置地址服务页
      store.commit('setAddressServe', false);
      const customKey = `autoService:${_global.data.accountInfo.customerId}:${_global.data.deviceInfo.detail.homeId}`;
      const addressRes = await getCustomValue(customKey);
      if (!addressRes) {
        return;
      }
      const addressInfo = JSON.parse(addressRes);
      if (addressInfo.clickType === 'DELETE') {
        store.commit('setAfterSale', {});
      }
      if (addressInfo.clickType === 'CLICK') {
        store.commit('setAfterSale', {
          ...store.state.afterSale,
          address: decodeURIComponent(addressInfo.detailAddress),
          addressId: addressInfo.addressId,
          flag: 1,
        });
        const resSet = await setAfterSaleSwitch({
          flag: 1,
          addressId: addressInfo.addressId,
        });

        if (resSet.data.payload.status === 'ERROR') {
          addressGetError();
          return;
        }
      }
      if (addressInfo.clickType === 'UPDATE') {
        store.commit('setAfterSale', {
          ...store.state.afterSale,
          address: decodeURIComponent(addressInfo.detailAddress),
          addressId: addressInfo.addressId,
          flag: 1,
        });
      }
      removeCustomValue(customKey);
    }
  } catch (error) {
    // 标致设置地址服务页
    store.commit('setAddressServe', false);
    console.log('error occur in webViewPageShow callback');
    console.error(error);
  }
}
async function addressGetError() {
  const resGet = await getAfterSaleDetail();
  const payload = resGet?.data?.payload;
  if (payload.status === 'SUCCESS') {
    const decryptData = decrypt(payload?.activeAfterSaleSwitchDetail.address);
    const addressStr = [
      decryptData.provinceName,
      decryptData.cityName,
      decryptData.countyName,
      decryptData.streetName,
      decryptData.userMobile,
    ].join('');
    payload.activeAfterSaleSwitchDetail.address = addressStr;
    store.commit('setAfterSale', {
      ...payload?.activeAfterSaleSwitchDetail,
    });
  }
}

const getOpPdf = async () => {
  // 日立设备取OP配置
  try {
    const resOp = await getOpPdfInfo();
    const payload = resOp?.data?.payload;
    if (payload?.status === 'SUCCESS' && payload?.categoryInstructions.length) {
      const info = payload.categoryInstructions?.[0].instructions?.[0].instructionCode;
      store.commit('setPdfInstructionCode', info);
    }
  } catch (e) {
    console.error('电子说明书获取失败');
  }
};

const cloneDeepProcessing = (params) => cloneDeep(params ?? {});

export default async function prepare() {
  const start = dayjs().valueOf();

  // 状态栏内容切换为浅色，适配深色页面背景
  setStatusBarFontColor(true);
  const globalData = await parseGlobalData();

  // 开发模式下,如果mock数据已加载完整数据,直接使用mock数据
  if (process.env.VUE_APP_DEVELOPMENT === 'true' && globalData.deviceFunctionView) {
    console.log('✅ 使用Mock完整数据，跳过三大接口请求');
    // mock数据已经包含完整的三大视图，直接使用
    _global.data = globalData;
    // 将数据存储到 store (使用正确的 mutation 名称)
    store.commit('setDeviceInfo', globalData.deviceInfo);
    store.commit('setDeviceFunctions', globalData.deviceFunctionView);
    store.commit('setDeviceColumns', globalData.deviceControlView);
    // 可选的辅助功能
    shortcutShowRequest();
    regesiterCallback();
    // 开发时快速查看数据
    if (window.APP_CONFIG?.VUE_APP_DEVELOPMENT) {
      window._globalData = globalData;
    }
    console.log('Mock数据加载完成，耗时:', dayjs().valueOf() - start, 'ms');
    return globalData;
  }

  // 正常模式：请求三大接口
  const [deviceFunctionView, deviceControlView, deviceDetail] = await Promise.all([
    getDeviceFunctionView(globalData.deviceInfo, globalData.accountInfo),
    getDeviceControlView(globalData.deviceInfo, globalData.accountInfo, 'mainPage'),
    getDeviceDetail(globalData.deviceInfo, globalData.accountInfo),
  ]);

  // // 除本机外的功能视图
  // const unitProductFunctions = deviceFunctionView?.data?.payload?.products
  //   ?.filter((item) => item.deviceId !== globalData.deviceInfo.deviceId)
  //   .reduce((arr, cur) => {
  //     return [...arr, ...cur.functions];
  //   }, []);

  // // 当前内机功能视图
  // const currentProduct = deviceFunctionView?.data?.payload?.products?.find(
  //   (item) => item.deviceId === globalData.deviceInfo.deviceId,
  // );
  // // 能耗功能视图
  // const PowerFunctionView = unitProductFunctions?.find(
  //   (i) => i?.code === FUNCTION_CODE.POWER_CONSUMPTION,
  // );
  // if (PowerFunctionView) {
  //   const newProduct = {
  //     ...currentProduct,
  //     functions: [...currentProduct?.functions, PowerFunctionView],
  //   };
  //   globalData.deviceFunctionView = cloneDeepProcessing(newProduct);
  // } else {
  //   // 这里克隆一下，避免传存到store之后，开发者工具中接口返回值无法显示
  //   globalData.deviceFunctionView = cloneDeepProcessing(currentProduct);
  // }

  // 这里克隆一下，避免传存到store之后，开发者工具中接口返回值无法显示
  globalData.deviceFunctionView = cloneDeepProcessing(deviceFunctionView?.data?.payload?.products?.[0]);
  globalData.deviceControlView = cloneDeepProcessing(deviceControlView?.data?.payload?.pageInfo);
  globalData.deviceInfo.detail = cloneDeepProcessing(deviceDetail?.data?.payload?.device);
  _global.data = globalData;
  shortcutShowRequest();

  // 非关键API请求，失败时不影响主流程
  try {
    await getRestData();
  } catch (e) {
    console.warn('getRestData 失败:', e);
  }

  // 获取售后信息
  try {
    await getAfterSaleInfo();
  } catch (e) {
    console.warn('getAfterSaleInfo 失败:', e);
  }

  getOpPdf(); //获取是否存在pdf文件
  // 日立内机查询线控器
  getDeviceListReq();

  getFreezeProofingShowInfo();
  if (window.APP_CONFIG.VUE_APP_DEVELOPMENT) {
    // 开发时快速查看数据
    window._globalData = globalData;
  }

  try {
    const homeDetail = await getHomeDetail(globalData);
    console.log(homeDetail?.data, 'homeDetail?.data');
    store.commit('setHomeDetail', homeDetail?.data?.payload?.home);
  } catch (e) {
    console.warn('getHomeDetail 失败:', e);
  }

  regesiterCallback();
  setRefreshInterval(() => {
    refreshDeviceStateFunc(globalData.deviceInfo);
  });

  console.log(dayjs().valueOf() - start);
  return globalData;
}

async function refreshDeviceStateFunc(deviceInfo) {
  const res = await refreshDeviceState(deviceInfo);
  if (res?.data?.payload?.status === 'SUCCESS') {
    console.log('ERROR');
  }
}

async function retryGetMutexDetail(params, retries) {
  try {
    const res = await getMutexDetail(params);
    if (res?.data?.payload?.status !== 'SUCCESS' && retries > 0) {
      return retryGetMutexDetail(params, retries - 1);
    }
    return res;
  } catch (err) {
    if (retries > 0) {
      return retryGetMutexDetail(params, retries - 1);
    }
    // throw new Error('已经重试3次了', err);
    return Promise.resolve({
      data: {
        payload: {
          status: 'Fail',
          activeFunctions: [],
        },
      },
    });
  }
}

// 获取设备互斥详情
async function getMutexRelations() {
  const maxRetries = 3; // 设置最大重试次数
  const maxCount = 10; // 最大请求数量
  let mutexRelations = [];
  const functions = _global.data.deviceFunctionView.functions
    ?.filter((item) => item.action && item.code)
    .map((i) => ({ functionCode: i.code, commandCode: i.action.command }));
  for (let i = 0; i <= functions?.length; i += maxCount) {
    const activeFunctions = functions.slice(i, i + maxCount);
    // 如果长度为0，则不再请求，防止请求接口错误
    if (!activeFunctions?.length) {
      break;
    }
    const res = await retryGetMutexDetail(activeFunctions, maxRetries);
    if (res?.data?.payload?.status === 'SUCCESS') {
      const relations = res?.data?.payload?.activeFunctions || [];
      mutexRelations.push(...relations);
      continue;
    }
    console.error('已经重试3次了', res?.data?.payload);
    mutexRelations = [];
    break;
  }
  console.log('mutexRelations', mutexRelations);
  _global.data.mutexRelations = mutexRelations;
}

// 获取设备互斥详情
async function getMutexBale() {
  try {
    // 优先使用接口获取互斥关系
    await getMutexRelations();

    // 如果接口返回了数据，直接使用
    if (_global.data.mutexRelations && _global.data.mutexRelations.length > 0) {
      console.log('使用接口返回的互斥关系');
      return;
    }

    // 接口没有返回数据，使用本地配置作为兜底
    console.log('接口未返回数据，尝试使用本地配置');
    const categoryCode = _global.data?.deviceInfo?.categoryCode;
    const productCode = _global.data?.deviceInfo?.productCode;
    const mutexBable = mutexComfig.find((item) => {
      return item.categoryCode === categoryCode && item.productCode.includes(productCode);
    })?.mutexBable;

    if (mutexBable) {
      console.log('使用本地配置的互斥关系');
      _global.data.mutexRelations = mutexBable;
    } else {
      console.warn('本地配置也未找到互斥关系');
      _global.data.mutexRelations = [];
    }
  } catch (error) {
    console.error('获取互斥关系失败，使用本地配置兜底', error);
    // 接口异常时，使用本地配置兜底
    const categoryCode = _global.data?.deviceInfo?.categoryCode;
    const productCode = _global.data?.deviceInfo?.productCode;
    const mutexBable = mutexComfig.find((item) => {
      return item.categoryCode === categoryCode && item.productCode.includes(productCode);
    })?.mutexBable;

    if (mutexBable) {
      _global.data.mutexRelations = mutexBable;
    } else {
      _global.data.mutexRelations = [];
    }
  }
}
