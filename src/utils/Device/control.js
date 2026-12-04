import native from '@aiot-jhk/native';
import { handleControlErrorCodeToast, handleControlErrorToast } from '@/utils/Device/mutex/controlErrorHandler';
import { canIExecute } from '@/utils/Device/mutex/controlMutex';
import { getAIoTApiParams, getAccountInfo, getDeviceInfo } from '@/utils/global';
import store from '@/store';
import { JHKToast } from '@/components/jhkui';
import { refreshDeviceState } from '@/api/aiot';
import { STATUS_DEBOUNCE_DEALY } from './make-trust-status';
import { debounce as $LoDebounce } from 'lodash-es';
import { COMMAND } from '@/constants/functionCode';
import { executeCallbackOperate } from '@/constants/executeCallback';
import { fixActionsWhenParamIsStates } from './analysis';

let refreshDeviceTimer = null;

export async function controlDeviceRemote(config) {
  const { deviceId, cmds: actions } = config;
  const apiParams = getAIoTApiParams();
  const accountInfo = getAccountInfo();
  const deviceInfo = getDeviceInfo();
  try {
    const response = await native.webBaseApi.request({
      url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/execute',
      method: native.webBaseApi.RequestMethod.POST,
      requestSignType: native.webBaseApi.RequestSignType.GW,
      data: {
        ...apiParams(),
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
    return response.data.payload;
  } catch (error) {
    console.error(error);
    return {
      status: 'ERROR',
    };
  }
}
const noop = () => {};
export async function controlDevice(deviceInfo, actions, { callback = noop, isIgnoreToast = false } = {}) {
  const params = {
    deviceId: deviceInfo.deviceId,
    cmds: actions,
  };
  try {
    const result = await native.aiControlApi.controlDevice(params);
    if (result?.status === 'ERROR' || result?.errorDesc || !result) {
      // 忽略提示
      if (isIgnoreToast) {
        return false;
      }
      const subErrorCode = result?.subErrorCode;
      if (subErrorCode) {
        handleControlErrorCodeToast(subErrorCode);
        console.warn(result);
        return false;
      }
      throw new Error(result.errorDesc ?? '');
    }
    callback && callback();
    return result;
  } catch (error) {
    // 忽略提示
    if (isIgnoreToast) {
      return false;
    }
    if (store.getters.isNetDisconnected) {
      JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络' });
      return false;
    }
    console.error(error);
    handleControlErrorToast(error);
    return false;
  }
}

export function controlCurrentDevice(actions) {
  const deviceInfo = getDeviceInfo();
  return controlDevice(deviceInfo, actions);
}

/**
 * 延迟刷新设备状态，避免连续控制时频繁请求
 * @param {Object} deviceInfo 设备信息
 * @returns {void}
 */
function delayRefreshDeviceState(deviceInfo) {
  clearTimeout(refreshDeviceTimer);
  refreshDeviceTimer = setTimeout(() => {
    refreshDeviceState(deviceInfo);
  }, STATUS_DEBOUNCE_DEALY + 2000);
}

// 多次点击存量发送
let actionsStorage = {};
async function sendCommand() {
  const actions = Object.values(actionsStorage);
  console.log('发送指令：', actions);
  if (actions && actions.length !== 0) {
    actionsStorage = {};
    try {
      delayRefreshDeviceState(store.state.deviceInfo);
      const data = await controlCurrentDevice(actions);
      if (data && data?.status !== 'ERROR') {
        executeCallbackOperate.setTrigger(true, actions);
        // store.commit('appendTrustedDeviceStatus', data.states);
        return true;
      }
    } catch (error) {
      console.log('执行命异常：');
      console.warn(error);
    }
  }
  executeCallbackOperate.setTrigger(false, actions);
  return false;
}
// 控制指令防抖间隔（毫秒）
const debounceTime = 500;
const executeDeb = $LoDebounce(sendCommand, debounceTime, {
  leading: false,
  trailing: true,
});

// 哈利点击时发送指令
export const haliExecute = async (actions) => {
  actions = fixActionsWhenParamIsStates(actions);
  actions.map((ele) => {
    if (ele?.command) {
      actionsStorage[ele?.command] = ele;
    }
  });
  const localMutex = actions.some((action) => {
    return canIExecute(action);
  });

  if (!localMutex) {
    return false;
  }
  return sendCommand();
};
export async function execute(actions, isExecute = false) {
  if (isExecute) {
    let canExecute = null;
    const localMutex = actions.some((action) => {
      canExecute = canIExecute(action, true);
      return !canExecute;
    });

    if (!localMutex && Array.isArray(canExecute)) {
      actions.push(...canExecute);
    }
  }
  actions.map((ele) => {
    if (ele?.command) {
      actionsStorage[ele?.command] = ele;
    }
  });
  executeDeb();
  return true;
}

// useActionFunction中使用，防止重复使用防抖节流
export async function executeActions(actions, isExecute = false) {
  if (isExecute) {
    let canExecute = null;
    const localMutex = actions.some((action) => {
      canExecute = canIExecute(action, true);
      return !canExecute;
    });

    if (!localMutex && Array.isArray(canExecute)) {
      actions.push(...canExecute);
    }
  }
  actions.map((ele) => {
    if (ele?.command) {
      actionsStorage[ele?.command] = ele;
    }
  });
  return sendCommand();
}
const UNSHIFT_COMMAND = [COMMAND.NATRUEWIND];

// 是否不使用节流或防抖
export async function executeDeviceActions(actions = [], isNotDbOrThr = false) {
  let canExecute = null;
  const localMutex = actions.some((action) => {
    canExecute = canIExecute(action, true);
    return !canExecute;
  });

  if (localMutex) {
    console.warn('Blocked by local mutex check; Your actions');
    console.log(actions);
    return false;
  }
  if (typeof canExecute !== 'boolean') {
    if (UNSHIFT_COMMAND.includes(actions[0]?.command)) {
      actions.unshift(...canExecute);
    } else {
      actions.push(...canExecute);
    }
  }

  if (isNotDbOrThr) {
    return executeActions(actions);
  }
  return execute(actions);
}

export async function executeActionsSerial(...actions) {
  for (let i = 0, l = actions.length; i < l; i++) {
    const success = await execute(actions[i]);
    // console.log(actions[i], success);
    if (!success) {
      return false;
    }
    if (l > 0) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
  return true;
}
