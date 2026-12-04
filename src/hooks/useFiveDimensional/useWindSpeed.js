import { WORKMODE_TYPE, WINDSPEED_TYPE, WINDSPEED_CLASS } from '@/hooks/useFiveDimensional/utils';
import { computed } from 'vue';
import store from '@/store';

const workMode = computed(() => {
  return store.state.deviceStatus['workMode'];
});
// 有极风是否返回"--"的标识,是：true，否：false
const windSpeedUnTrustFlag = computed(() => {
  return store.state.windSpeedFlag?.windSpeed;
});
// 有极风是否返回"--"的标识,是：true，否：false
const windSpeedSteplessUnTrustFlag = computed(() => {
  return store.state.windSpeedFlag?.windSpeedStepless;
});
/*
 ** 1.有极风速: 在送风模式下 普通风速 > 自动 (即：送风模式下，不允许出现自动风);在非送风模式下 静音 > 自动 > 普通风速
 ** 2.无极风速：在送风模式下：普通风速 > 自动 (即：送风模式下，不允许出现自动风);在非送风模式下 1% > 自动 > 其余百分比
 ** 备注：windSpeedUnTrustFlag、windSpeedSteplessUnTrustFlag用于解决autoWind:'1',windSpeed:'--',风速上报异常的时候，保证数据正确解析
 */
export function convertAutoWind(windSpeedValue, autoWindValue, flag) {
  const unTrustFlag = flag === WINDSPEED_CLASS.POLAR ? windSpeedUnTrustFlag.value : windSpeedSteplessUnTrustFlag.value;
  if (workMode.value === WORKMODE_TYPE.WIND || (windSpeedValue.value === WINDSPEED_TYPE.SILENT && !unTrustFlag)) {
    return '0';
  }
  return autoWindValue.value;
}
