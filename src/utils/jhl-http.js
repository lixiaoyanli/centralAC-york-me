// import axios from 'axios';
import { getJHLCommonParams, nativeRequest } from '@/utils/native/interface';

function jhlRequest(config) {
  const commonParams = getJHLCommonParams();
  if (config.method === 'get' || config.method === nativeRequest.RequestMethod.GET) {
    config.method = nativeRequest.RequestMethod.GET;
    config.params.accessToken = commonParams.accessToken;
    config.params[commonParams.timestamp] = commonParams.timestamp;
  }
  if (config.method === 'post' || config.method === nativeRequest.RequestMethod.POST) {
    config.method = nativeRequest.RequestMethod.POST;
    config.data.accessToken = config.data.accessToken || commonParams.accessToken;
    config.data.deviceId = config.data.deviceId || commonParams.deviceId;
    config.data.wifiId = config.data.wifiId || commonParams.wifiId;
    config.data.customerId = config.data.customerId || commonParams.customerId;

    //  使用JSON
    config.contentType = nativeRequest.ContentType.JSON;
    if (config.data.useFromData) {
      config.contentType = nativeRequest.ContentType.FORM_DATA;
    }
  }
  return nativeRequest({
    requestSignType: nativeRequest.RequestSignType.NO,
    contentType: config.contentType,
    params: config.params,
    data: config.data,
    url: config.url,
    method: config.method,
    header: {
      ...config.header,
      ...config.headers,
    },
  });
}
jhlRequest.RequestSignType = nativeRequest.RequestSignType;
jhlRequest.RequestMethod = nativeRequest.RequestMethod;
jhlRequest.ContentType = nativeRequest.ContentType;
jhlRequest.ResponseType = nativeRequest.ResponseType;
jhlRequest.get = function (url, config = null) {
  return jhlRequest({
    url,
    ...config,
    method: nativeRequest.RequestMethod.GET,
  });
};
jhlRequest.post = function (url, data = null, config = null) {
  return jhlRequest({
    url,
    ...config,
    data: {
      ...data,
      ...config?.data,
    },
    method: nativeRequest.RequestMethod.POST,
  });
};

export default jhlRequest;
