import store from '@/store';
import _global from '@/utils/global';
import { removeUnit } from '@/utils/tool';
import native from '@aiot-jhk/native';
import { serialPromise } from '@/utils/serialPromise';

function getLocation() {
  const { province, city, district } = _global.data?.currentHome?.homeLocation ?? {};
  return { province, city, district };
}
/**
 * 获取温区设置
 */
export const getWarmAreaSetting = async ({ areaName } = {}) => {
  try {
    const { province } = getLocation();
    areaName = areaName || (province ?? '北京');
    const accessToken = _global.data?.accountInfo?.token ?? '';
    const url = `${window.APP_CONFIG.VUE_APP_JHL_API_DOMAIN}/wg/ac/temperature/zone/v2/getWarmArea`;
    const params = {
      areaName,
      accessToken,
    };
    const { data: res = {} } = await native.webBaseApi.request({
      url,
      method: native.webBaseApi.RequestMethod.GET,
      requestSignType: native.webBaseApi.RequestSignType.NO,
      params,
    });
    const { response = {} } = res;
    const { resultCode } = response;
    let { warmArea, maxTemperature, minTemperature, maxHumidity, minHumidity } = response;
    if (resultCode !== 0 || !warmArea) {
      throw response;
    }
    warmArea = +warmArea;
    maxTemperature = +removeUnit(maxTemperature) || 0;
    minTemperature = +removeUnit(minTemperature) || 0;
    maxHumidity = +removeUnit(maxHumidity) || 0;
    minHumidity = +removeUnit(minHumidity) || 0;
    const temperature = [minTemperature, maxTemperature];
    const temperatureRangeText = temperature.join('-');
    const humidity = [minHumidity, maxHumidity];
    const humidityRangeText = humidity.join('-');
    const result = {
      warmArea,
      minHumidity,
      maxHumidity,
      minTemperature,
      maxTemperature,
      temperature,
      humidity,
      temperatureRangeText,
      humidityRangeText,
    };
    store.commit('setWarmAreaSetting', result);
    return result;
  } catch (err) {
    return store.state.warmAreaSetting;
  }
};

export const getAreaSetting = serialPromise({})(async () => {
  await getWarmAreaSetting();
});
