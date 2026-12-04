import store from '@/store';
import _global, { getPayloadParams } from '@/utils/global';
import createLogger from '@aiot-jhk/log';

const PAGETYPE = 24;
function getCommonParams() {
  const { homeId, deviceId } = getPayloadParams();
  return {
    customerid: _global.data?.accountInfo?.customerId,
    mdeviceid: _global.data?.deviceInfo?.detail?.deviceId,
    appversioncode: _global.data?.appBaseInfo?.appVersionCode,
    appversionname: _global.data?.appBaseInfo?.appVersionName,
    appname: _global.data?.appBaseInfo?.appName,
    homeid: homeId,
    pagetype: PAGETYPE,
    deviceId,
    bindtime: _global.data?.deviceInfo?.detail?.bindDate,
    status: store.state.deviceStatus?.onlineStatus,
    h5version: window.APP_CONFIG.VUE_APP_VERSION,
  };
}
export default function getLoggerFunc() {
  try {
    const { clickEventLog, pageViewLog, deviceControlLog } = createLogger(getCommonParams);
    return { clickEventLog, pageViewLog, deviceControlLog };
  } catch (error) {
    //
  }
}
