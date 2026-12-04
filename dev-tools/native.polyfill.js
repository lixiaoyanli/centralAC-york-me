import axios from 'axios';
import native from '@aiot-jhk/native';
import _global from '@/utils/global';
// import { JPG } from './pic_mock.js';
const JPG = '';

// import globaData from './mock/global.dev.json';
import globaData from './mock/global.test.json';
// import listData from './mock/global.list.json';

// import globaData from './mock/global.online.json';

window.jsApi4Native = window.jsApi4Native || {};

function createAsyncSimulator(fn, toJSON = false) {
  return async function (config, ...restData) {
    try {
      config = JSON.parse(config);
    } catch (error) {
      //
    }
    // console.log(config);
    const { funcName, ...rest } = config ?? {};
    let data = await fn(rest, ...restData);
    if (toJSON) {
      data = JSON.stringify(data);
    }
    funcName && window.jsApi4Native[funcName](data);
  };
}

function createSimulator(fn, toJSON = false) {
  return function (config) {
    let data = fn(config);
    if (toJSON) {
      data = JSON.stringify(data);
    }
    return data;
  };
}

/**
 * jhkLegcayAPi mock start
 */

function finish() {
  console.log('调用原生 finish 方法了');
  return;
}
function reportLog(data) {
  console.log('调用原生 reportLog 方法了', data);
  return;
}

function getSignOnInfo() {
  return globaData.accountInfo;
}

function getDeviceId() {
  return globaData.appBaseInfo.deviceId;
}

function getLoginStatus() {
  // result {number}
  // status 0登录，2匿名，1失败
  return globaData.accountInfo.anonymous ? 2 : 0;
}

function isNetworkConnected() {
  return globaData.network.status !== '0';
}

function isWifiConnection() {
  return globaData.network.status === '1';
}

function getUserInfoFromNative() {
  return {
    name: globaData.accountProfile.nickName,
    pic_url: globaData.accountProfile.avatarUrl,
  };
}
function getSDKVersionCode() {
  return {
    name: globaData.accountProfile.nickName,
    pic_url: globaData.accountProfile.avatarUrl,
  };
}

function getUserPhone() {
  return globaData.accountProfile.phone;
}

/**
 * jhkLegcayAPi mock end
 */

/**
 * webBaseApi mock start
 */

const mockRequest = axios.create({
  baseURL: '',
});

function mockResponse(config) {
  // if (
  //   config.url ===
  //   window.APP_CONFIG.VUE_APP_API_WG_DOMAIN +
  //     '/4.0/iot/layout/smartHomeApp/control'
  // ) {
  //   return {
  //     httpCode: 200,
  //     httpMsg: '',
  //     data: {
  //       header: {
  //         messageId: 'h5-native-request1680248877534',
  //         timestamp: 1680248877910,
  //         languageId: 0,
  //       },
  //       payload: {
  //         status: 'SUCCESS',
  //         pageInfo: globaData.deviceControlView,
  //       },
  //       signatureServer:
  //         'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //     },
  //   };
  // }
  // if (
  //   config.url ===
  //   window.APP_CONFIG.VUE_APP_API_WG_DOMAIN +
  //     '/4.0/iot/devices/function/getByProduct'
  // ) {
  //   return {
  //     httpCode: 200,
  //     httpMsg: '',
  //     data: {
  //       header: {
  //         messageId: 'h5-native-request1680248877534',
  //         timestamp: 1680248877910,
  //         languageId: 0,
  //       },
  //       payload: {
  //         status: 'SUCCESS',
  //         products: [globaData.deviceFunctionView],
  //       },
  //       signatureServer:
  //         'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //     },
  //   };
  // }
  // if (
  //   config.url ===
  //   window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/detail'
  // ) {
  //   return {
  //     httpCode: 200,
  //     httpMsg: '',
  //     data: {
  //       header: {
  //         messageId: 'h5-native-request1680248877534',
  //         timestamp: 1680248877910,
  //         languageId: 0,
  //       },
  //       payload: {
  //         status: 'SUCCESS',
  //         device: globaData.deviceInfo.detail,
  //       },
  //       signatureServer:
  //         'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //     },
  //   };
  // }
  // if (
  //   config.url ===
  //   window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/list'
  // ) {
  //   return {
  //     httpCode: 200,
  //     httpMsg: '',
  //     data: {
  //       header: {
  //         messageId: 'h5-native-request1680248877534',
  //         timestamp: 1680248877910,
  //         languageId: 0,
  //       },
  //       payload: {
  //         status: 'SUCCESS',
  //         devices: globaData.devicesList,
  //       },
  //       signatureServer:
  //         'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //     },
  //   };
  // }
  //   if (
  //     config.url ===
  //     window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/update'
  //   ) {
  //     return {
  //       httpCode: 200,
  //       httpMsg: '',
  //       data: {
  //         header: {
  //           messageId: 'h5-native-request1680248877534',
  //           timestamp: 1680248877910,
  //         },
  //         payload: {
  //           status: 'SUCCESS',
  //           errorCode: '1111',
  //           errorDesc: '3333',
  //           deviceNickName: '',
  //         },
  //         signatureServer:
  //           'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //       },
  //     };
  //   }
  //   if (
  //     config.url ===
  //     window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/unbindGateway'
  //   ) {
  //     return {
  //       httpCode: 200,
  //       httpMsg: '',
  //       data: {
  //         header: {
  //           messageId: 'h5-native-request1680248877534',
  //           timestamp: 1680248877910,
  //         },
  //         payload: {
  //           status: 'SUCCESS',
  //           errorCode: '1111',
  //           subErrorCode: '36656',
  //           errorDesc: '',
  //         },
  //         signatureServer:
  //           'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //       },
  //     };
  //   }
  //   if (
  //     config.url ===
  //     window.APP_CONFIG.VUE_APP_API_WG_DOMAIN +
  //       '/1.0/iot/service/center/common/fault/category/code/detail'
  //   ) {
  //     return {
  //       httpCode: 200,
  //       httpMsg: '',
  //       data: {
  //         header: {
  //           messageId: 'h5-native-request1680248877534',
  //           timestamp: 1680248877910,
  //           languageId: 0,
  //         },
  //         payload: {
  //           status: 'SUCCESS',
  //           errorCode: '1111',
  //           subErrorCode: '36656',
  //           commonFault: {
  //             faultDesc: [
  //               '未解锁简单的隶属福建省开发技术风俗案说法骷髅法师安徽法律发放',
  //               '不充足',
  //               '没电',
  //             ],
  //             faultCode: '00000qerdw',
  //             faultName: '常见故障',
  //           },
  //         },
  //         signatureServer:
  //           'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //       },
  //     };
  //   }
  // if (
  //   config.url ===
  //   window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/hitachi/queryBinding'
  // ) {
  //   return {
  //     httpCode: 200,
  //     httpMsg: '',
  //     data: {
  //       header: {
  //         messageId: 'h5-native-request1680248877534',
  //         timestamp: 1680248877910,
  //         languageId: 0,
  //       },
  //       payload: {
  //         status: 'SUCCESS',
  //         devices: globaData.productListDevices,
  //       },
  //       signatureServer:
  //         'Hme6FxP6y/sxBFygR1xBkaxY0ae3FtMUB6TsrpPCAm6wMsZeKC74tZZsOsMd8f9EbUBv12uB214zgenzAhW45Q==',
  //     },
  //   };
  // }
}

mockRequest.interceptors.response.use(
  (httpResponse) => {
    const mockResult = mockResponse(httpResponse.config);
    if (mockResult) {
      return mockResult;
    }

    const data = httpResponse.data;

    return {
      httpCode: httpResponse.status,
      httpMsg: httpResponse.statusText,
      data,
    };
  },
  (error) => {
    const mockResult = mockResponse(error?.config);
    if (mockResult) {
      return mockResult;
    }
    throw error;
  },
);

function getCommonParams() {
  const appVersion = _global.data?.appBaseInfo.appVersionName;
  const accessToken = _global.data?.accountInfo.token;
  const deviceId = _global.data?.appBaseInfo.deviceId;
  return {
    accessToken,
    deviceId,
    header: {
      messageId: 'h5-native-request' + Date.now(),
      timestamp: Date.now(),
      languageId: 0,
    },
    appVersion,
  };
}

const contentTypeMap = {
  0: 'application/json;charset=utf-8',
  1: 'application/x-www-form-urlencoded;charset=utf-8',
  2: 'multipart/form-data',
};
const requestMethodMap = {
  0: 'GET',
  1: 'POST',
  2: 'HEAD',
  3: 'PUT',
  4: 'DELETE',
  5: 'PATCH',
};
function filterData(object) {
  return Object.keys(object || {}).reduce((acc, key) => {
    if (object[key] !== undefined && object[key] !== null) {
      acc[key] = object[key];
    }
    return acc;
  }, {});
}
function encodeUrlQuery(object) {
  return Object.entries(object)
    .map(([key, value]) => {
      return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
    })
    .join('&');
}

async function signData(data, signType = 'gw') {
  // console.log(data)
  data = filterData(data);
  const res = await mockRequest({
    url: `http://10.18.208.67:6900/sign/tv/${signType}`,
    method: 'POST',
    data,
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
  });
  return res.data;
}

async function request(config) {
  // console.log(config);
  const url = config.url;

  const methodNum = config.method || 0;
  const method = requestMethodMap[methodNum] || 'GET';
  let parameters = config.parameters;

  // console.log(config.parameters, parameters);
  const headers = config.header || {};
  const contentTypeNum = config.contentType || 0;
  const requestSignType = config.requestSignType || 0;

  let mockSignType = 'gw';
  const parameters1 = filterData(parameters);
  if (method === 'POST') {
    const contentType = contentTypeMap[contentTypeNum];
    headers['Content-Type'] = contentType;
    if (contentTypeNum === 1) {
      parameters = encodeUrlQuery(filterData(parameters));
    }
    mockSignType = contentTypeNum === 0 ? 'json' : 'gw';
  }

  if (requestSignType === 1) {
    const { sign } = await signData(parameters1, mockSignType);
    headers['X-Sign-For'] = sign;
  }
  // console.log(config);
  let axiosConfig;
  if (method === 'POST') {
    axiosConfig = {
      data: parameters,
      url,
      method,
      headers,
    };
  } else {
    axiosConfig = {
      params: parameters,
      url,
      method,
      headers,
    };
  }

  // console.log(method, parameters);

  try {
    const res = await mockRequest(axiosConfig);
    // console.log('parameters', res);
    return {
      resultCode: 0,
      data: res,
    };
  } catch (error) {
    return {
      resultCode: 1,
      errorCode: 1,
      errorMsg: error.mssage,
    };
  }
}

const simulatorOfRequest = createAsyncSimulator(request);

function chooseImage() {
  return {
    resultCode: 0,
    data: {
      tempFiles: [
        {
          data: JPG,
        },
      ],
    },
  };
}

const simulatorOfChooseImage = createAsyncSimulator(chooseImage, true);

function getAppBaseInfo() {
  return {
    resultCode: 0,
    data: globaData.appBaseInfo,
  };
}

const simulatorOfGetAppBaseInfo = createAsyncSimulator(getAppBaseInfo, true);

function getWebViewInfo() {
  return {
    resultCode: 0,
    data: globaData.webViewInfo,
  };
}

const simulatorOfGetWebViewInfo = createAsyncSimulator(getWebViewInfo, true);

/**
 * webBaseApi mock end
 */

/**
 * aiControlApi mock start
 */

function getControlledDeviceState() {
  return {
    resultCode: 0,
    data: globaData.deviceState,
  };
}

const simulatorOfGetControlledDeviceState = createAsyncSimulator(getControlledDeviceState);

function getControlledDeviceHomeInfo() {
  return {
    resultCode: 0,
    data: globaData.currentHome,
  };
}

const simulatorOfGetControlledDeviceHomeInfo = createAsyncSimulator(getControlledDeviceHomeInfo);

function getWeather() {
  return {
    resultCode: 0,
    data: globaData.weather,
  };
}

const simulatorOfGetWeather = createAsyncSimulator(getWeather);

async function controlDevice(config) {
  const { deviceId, cmds: actions } = config;
  const { deviceInfo, accountInfo } = _global.data;
  try {
    const response = await native.webBaseApi.request({
      url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/execute',
      method: native.webBaseApi.RequestMethod.POST,
      requestSignType: native.webBaseApi.RequestSignType.GW,
      data: {
        ...getCommonParams(),
        payload: {
          sourceType: '20',
          exclusionFlag: 1,
          customerId: accountInfo?.customerId ?? '',
          partnerId: deviceInfo?.partnerId ?? '',
          deviceId,
          actions,
        },
      },
    });
    // console.log(response);
    return {
      resultCode: 0,
      data: response.data.payload,
    };
  } catch (error) {
    console.error(error);
    return {
      resultCode: 1,
    };
  }
}

const simulatorOfControlDevice = createAsyncSimulator(controlDevice);

/**
 * aiControlApi mock end
 */

if (native.isIOS) {
  if (!window.webkit) {
    window.webkit = {
      messageHandlers: {},
    };

    // native.jhkLegcayAPi
    window.webkit.messageHandlers['finish'] = {
      postMessage: createAsyncSimulator(finish),
    };
    window.webkit.messageHandlers['baseReportLog'] = {
      postMessage: createAsyncSimulator(reportLog),
    };
    window.webkit.messageHandlers['getSignOnInfo'] = {
      postMessage: createAsyncSimulator(getSignOnInfo, true),
    };
    window.webkit.messageHandlers['getDeviceId'] = {
      postMessage: createAsyncSimulator(getDeviceId),
    };
    window.webkit.messageHandlers['isNetworkConnected'] = {
      postMessage: createAsyncSimulator(isNetworkConnected),
    };
    window.webkit.messageHandlers['isWifiConnection'] = {
      postMessage: createAsyncSimulator(isWifiConnection),
    };
    window.webkit.messageHandlers['getLoginStatus'] = {
      postMessage: createAsyncSimulator(getLoginStatus, true),
    };
    window.webkit.messageHandlers['getUserPhone'] = {
      postMessage: createAsyncSimulator(getUserPhone),
    };
    window.webkit.messageHandlers['getUserInfoFromNative'] = {
      postMessage: createAsyncSimulator(getUserInfoFromNative, true),
    };
    window.webkit.messageHandlers['getSDKVersionCode'] = {
      postMessage: createAsyncSimulator(getSDKVersionCode, true),
    };

    // native.webBaseApi
    window.webkit.messageHandlers['baseRequest'] = {
      postMessage: simulatorOfRequest,
    };
    window.webkit.messageHandlers['baseChooseImage'] = {
      postMessage: simulatorOfChooseImage,
    };
    window.webkit.messageHandlers['baseGetAppBaseInfo'] = {
      postMessage: simulatorOfGetAppBaseInfo,
    };
    window.webkit.messageHandlers['baseGetWebViewInfo'] = {
      postMessage: simulatorOfGetWebViewInfo,
    };

    // native.aiControlApi
    window.webkit.messageHandlers['acGetControlledDeviceState'] = {
      postMessage: simulatorOfGetControlledDeviceState,
    };
    window.webkit.messageHandlers['acGetControlledDeviceHomeInfo'] = {
      postMessage: simulatorOfGetControlledDeviceHomeInfo,
    };
    window.webkit.messageHandlers['acGetWeather'] = {
      postMessage: simulatorOfGetWeather,
    };
    window.webkit.messageHandlers['acControlDevice'] = {
      postMessage: simulatorOfControlDevice,
    };
  }
} else {
  // native.jhkLegcayAPi
  if (!window.vodwebapp) {
    window.vodwebapp = {};

    // mock request
    window.vodwebapp['reportLog'] = createSimulator(reportLog);
    window.vodwebapp['finish'] = createSimulator(finish);
    window.vodwebapp['getDeviceId'] = createSimulator(getDeviceId);
    window.vodwebapp['isNetworkConnected'] = createSimulator(isNetworkConnected);
    window.vodwebapp['isWifiConnection'] = createSimulator(isWifiConnection);
    window.vodwebapp['getSignOnInfo'] = createSimulator(getSignOnInfo, true);
    window.vodwebapp['getLoginStatus'] = createSimulator(getLoginStatus, true);
    window.vodwebapp['getUserPhone'] = createSimulator(getUserPhone, true);
    window.vodwebapp['getUserInfoFromNative'] = createSimulator(getUserInfoFromNative, true);
    window.vodwebapp['getSDKVersionCode'] = createSimulator(getSDKVersionCode, true);
  }

  // native.webBaseApi
  if (!window.webbaseapi) {
    window.webbaseapi = {};

    // mock request
    window.webbaseapi['request'] = simulatorOfRequest;
    window.webbaseapi['chooseImage'] = simulatorOfChooseImage;
    window.webbaseapi['getAppBaseInfo'] = simulatorOfGetAppBaseInfo;
    window.webbaseapi['getWebViewInfo'] = simulatorOfGetWebViewInfo;
  }

  // native.aiControlApi
  if (!window.aiControlApi) {
    window.aiControlApi = {};

    window.aiControlApi['getControlledDeviceState'] = simulatorOfGetControlledDeviceState;
    window.aiControlApi['getControlledDeviceHomeInfo'] = simulatorOfGetControlledDeviceHomeInfo;
    window.aiControlApi['getWeather'] = simulatorOfGetWeather;
    window.aiControlApi['controlDevice'] = simulatorOfControlDevice;
  }
}
