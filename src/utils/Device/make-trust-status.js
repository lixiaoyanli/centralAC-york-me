import dayjs from 'dayjs';
import { pickBy as $LoPickBy, each as $LoEach, castArray as $LoCastArray, forEach as $LoForEach } from 'lodash-es';
import store from '@/store';
import { STATE_CODE } from '@/constants/functionCode';

const UN_TRUST_VALUE = '--';
export const STATUS_DEBOUNCE_DEALY = window.APP_CONFIG.VUE_APP_STATUS_DEBOUNCE_DEALY || 3000;

const notTrustStateCodes = {
  // such as
  // [key: string]: [timestamp, delay];
};

function isTrustStateCode(stateCode) {
  if (notTrustStateCodes[stateCode]) {
    const [timestamp, delay] = notTrustStateCodes[stateCode];

    return dayjs().valueOf() - timestamp >= delay;
  }
  return true;
}

export function isValidStateValue(stateValue) {
  return stateValue !== UN_TRUST_VALUE;
}

export function unTrustStatus(stateCodes, delay = STATUS_DEBOUNCE_DEALY) {
  $LoEach($LoCastArray(stateCodes), (stateCode) => {
    notTrustStateCodes[stateCode] = [dayjs().valueOf(), delay];
    if (stateCode === STATE_CODE.HOTSTERILIZESWITCH) {
      notTrustStateCodes[STATE_CODE.POWER_CONTROL] = [dayjs().valueOf(), delay];
    }
    if (stateCode === STATE_CODE.CLEARSWITCH) {
      notTrustStateCodes[STATE_CODE.POWER_CONTROL] = [dayjs().valueOf(), delay];
    }
  });
}

// 标识风速为"--"的情况
function checkWindSpeed(stateValue, stateCode) {
  if (stateCode === 'windSpeed' || stateCode === 'windSpeedStepless') {
    if (!isValidStateValue(stateValue)) {
      store.commit('setWindSpeedFlag', {
        [stateCode]: true,
      });
    } else {
      store.commit('setWindSpeedFlag', {
        [stateCode]: false,
      });
    }
  }
}

export function filterStatus(status) {
  return $LoPickBy(status, (stateValue, stateCode) => {
    // 风速特殊处理
    checkWindSpeed(stateValue, stateCode);
    // 自动风模式 + 无极风速为 '--' 时，允许 '--' 写入 deviceStatus
    // 使下游 WindSpeed.vue 的 isNaN 兜底逻辑能正常触发，将滑条同步至 1%
    if (
      stateCode === 'windSpeedStepless' &&
      stateValue === UN_TRUST_VALUE &&
      status.autoWindStepLess === '1' &&
      isTrustStateCode(stateCode)
    ) {
      return true;
    }
    // remainTime 为 '--' 时，允许写入 deviceStatus，供下游定时相关组件消费
    if (stateCode === STATE_CODE.REMAIN_TIME && stateValue === UN_TRUST_VALUE && isTrustStateCode(stateCode)) {
      return true;
    }
    // senseState 为 '--' 时，允许写入 deviceStatus，表示人感功能关闭
    if (stateCode === STATE_CODE.SENSESTATE && stateValue === UN_TRUST_VALUE && isTrustStateCode(stateCode)) {
      return true;
    }
    return isValidStateValue(stateValue) && isTrustStateCode(stateCode);
  });
}

export function filterStatusByValue(status) {
  return $LoPickBy(status, (stateValue, stateCode) => {
    // 风速特殊处理
    checkWindSpeed(stateValue, stateCode);
    return isValidStateValue(stateValue);
  });
}

// 非1 转换为0
const ZERO_VALUE_KEYS = [STATE_CODE.VENTILATIONWINDSWITCH];
export const replaceValidStateValue = (deviceStatus) => {
  $LoForEach(ZERO_VALUE_KEYS, (item) => {
    if (deviceStatus?.[item] !== '1') {
      deviceStatus[item] = '0';
    }
  });

  return deviceStatus;
};
