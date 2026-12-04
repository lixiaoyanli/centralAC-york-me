import store from '@/store';
import { buildActionsByStatesAndStateMap, revertActionsToStatesByFunctionMap } from './build';
import { ConfigManager } from './configManager';
import { canIExecute } from '../mutex/controlMutex';
import { AIOT_CATEGORY_CODE, NOT_SUPPORT } from './constants';

export const getFunctionMap = () => store.state.functionMap;
export const getStateMap = () => store.state.stateMap;

/**
 * 取得所有的设备状态
 */
export const getStates = () => store.state.deviceStatus;
/**
 * 根据需要改编的设备状态构建发送指令用的action数组
 */
export const buildAction = (states) => {
  return buildActionsByStatesAndStateMap(states, getStateMap(), getCurrentConfig());
};
export const fixCommandWhenParamIsStateCode = (command = '') => {
  if (command?.indexOf('.command.') === -1) {
    const stateCode = command;
    const stateMap = getSingleStateMap(stateCode);
    return stateMap?.command;
  }
  return command;
};
export const fixActionsWhenParamIsStates = (actions = []) => {
  if (!(actions instanceof Array)) {
    return buildAction(actions);
  }
  return actions;
};
/**
 * 还原actions为原来的states
 * (通常用于兼容部分项目中已经使用了的execute方法参数actions)
 */
export const revertActionsToStates = (actions = []) => {
  return revertActionsToStatesByFunctionMap(actions, getFunctionMap());
};
// 根据某个键值获取状态相关参数
export const getState = (key) => {
  return getStateMap()[key] || { support: false };
};
export const getSingleStateMap = getState;

/**
 * 空调相关配置对象
 */
const conditionConfig = new ConfigManager({
  DEFAULT_STATES: {},
  canIExecute: ({ command, value, enableAction, states = {} }) => {
    return canIExecute(command, { enableAction, states, value });
  },
  useStateCodeAsCommand: false,
  // 功能视图中不进行有效性过滤的数据
  validStateWhitelist: [],
  // 经过过滤以后，还需要进行的额外调整
  modifyRemoteState: (states) => {
    return states;
  },
});
const DEFAULT_CATEGORY = AIOT_CATEGORY_CODE.DEFAULT;
/**
 * 多配置并存时根据品类区分配置
 */
const configMap = {
  [AIOT_CATEGORY_CODE.DEFAULT]: conditionConfig,
};
/**
 * 根据设备类别获取配置信息的出口
 */
export const getAIOTConfig = (category = DEFAULT_CATEGORY) => {
  return configMap[category] || {};
};
let _config = conditionConfig;
export const setAIOTConfig = (category = DEFAULT_CATEGORY) => {
  _config = getAIOTConfig(category);
};
/**
 * 获取当前的配置信息出口
 */
export const getCurrentConfig = () => _config;

export const checkStates = (states = '') => {
  let stateArray = [];
  if (typeof states === 'string') {
    stateArray = states.split(',');
  } else if (states instanceof Array) {
    stateArray = states;
  } else {
    stateArray = [states];
  }
  const stateIndex = stateArray.findIndex((x) => x in store.state.stateMap);
  const notExists = stateIndex === -1;

  const exists = !notExists;
  return {
    notExists,
    stateIndex,
    stateArray,
    exists,
    singleState: exists ? store.state.stateMap[stateArray[stateIndex]] : NOT_SUPPORT,
  };
};
/**
 * 检查状态是否可以使用
 * @param {String} states 状态码，多个用逗号分隔
 * @param {Object} options 选项
 * @param {Boolean} options.powerTest 是否检查开机后可用状态
 */
export const checkStatesCanUse = (states = '', { powerTest = false } = {}) => {
  let notExists;
  let stateIndex;
  let stateArray;
  let exists;
  if (typeof states === 'object' && states !== null && Object.prototype.hasOwnProperty.call(states, 'stateArray')) {
    ({ notExists, stateIndex, stateArray, exists } = states);
  } else {
    ({ notExists, stateIndex, stateArray, exists } = checkStates(states));
  }
  if (notExists) {
    return {
      canUse: false,
      notExists,
      stateIndex,
      stateArray,
      exists,
      stateCode: null,
      singleState: NOT_SUPPORT,
      command: undefined,
    };
  }
  // 检查指令发送好不好用
  const stateCode = stateArray[stateIndex];
  const singleState = store.state.stateMap[stateCode];
  const currentDeviceStatus = { ...getStates() };
  let canUse = singleState.canIExecute({
    enableAction: false,
  });
  let preStates = {};
  ({ canUse, preStates } = checkPowerTest({
    canUse,
    powerTest,
    singleState,
    currentDeviceStatus,
    preStates,
  }));
  return {
    canUse,
    preStates,
    command: singleState.command,
    notExists,
    stateIndex,
    stateArray,
    exists,
    stateCode,
    singleState,
  };
};
function checkPowerTest({ canUse, powerTest, singleState, currentDeviceStatus, preStates }) {
  if (!canUse && powerTest) {
    const powerPreState = {
      powerStatus: '1',
    };
    const powerTestResult = singleState.canIExecute({
      enableAction: false,
      states: {
        ...currentDeviceStatus,
        ...powerPreState,
      },
    });
    if (powerTestResult) {
      canUse = true;
      preStates = Object.assign(preStates, powerPreState);
      // console.warn('开机后可用状态', singleState.code);
    }
  }
  return { canUse, preStates };
}
