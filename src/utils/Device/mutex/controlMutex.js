//判断智能功能是否开启，开启则弹窗提示“APP所有功能均无法使用，请先开启遥控器上的智能模式”+“我知道了”
//指令下发时，首先判断当前是否为关机状态,关机则提示“关机状态，是否要开机”，确定，则下发开机指令

import { Dialog } from 'vant';
import store from '@/store';
import { hasCommand } from '@/utils/modelUtils';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
import { execute, controlCurrentDevice } from '@/utils/Device/control';
import _global from '@/utils/global';
import { FUNCTION_CODE, STATE_CODE, COMMAND, MODECODES } from '@/constants/functionCode';
import { STORE_MODELE_NAMESPACES } from '@/store/types';
import { CATEGORY_CODE, isWaterHeatCenter } from '@/constants/commonConstants';
import { unTrustStatus } from '@/utils/Device/make-trust-status';
import { jsonParse } from '@/utils/tool';
import { forEach as $LoForEach } from 'lodash-es';
import { controlPower } from '@/utils/Device/mutex/controlPower';
import { noop } from '@/utils/tool';
import { JHKToast } from '@/components/jhkui';
import { MODE_VALUE, WATER_MODE_VALUE, FLOORHEATING_LIST } from '@/hooks/useFiveDimensional/useSetTemperature';

const LINECONTROLLER_LIST = [
  // 指示灯开关
  {
    command: COMMAND.PILOTLIGHTSWITCH,
  },
  // 指示灯亮度 -
  {
    command: COMMAND.PILOTLIGHTBRIGHTNESS,
  },
  // 指示灯亮度-无极
  {
    command: COMMAND.PILOTLIGHTBRIGHTNESS_STEPLESS,
  },
  // 指示灯自动1
  {
    command: COMMAND.BACKLIGHTAUTOSWITCH,
  },
  // 指示灯自动2
  {
    command: COMMAND.SETPILOTLIGHTAUTO,
  },
  // 背光-无极
  {
    command: COMMAND.BACKLIGHTBRIGHTNESS,
  },
  // 触控音
  {
    command: COMMAND.TOUCHSOUNDSWITCH,
  },
];

/**
 * code {string} 检查的状态 code
 * status {string} 检查的值
 *
 * selfCommand 更改当前状态的指令，如果不传，表示自身无法更改状态、或不通过命令更改状态
 * allowCommands 不在数组里的命令将被拦截，不声明是不执行校验
 * notAllowCommands，在数组里的命令将被拦截，不声明是不执行校验
 * 先判断 notAllowCommands 再判断 allowCommands
 *
 * 被拦截后，会先执行 action, 不声明action执行Toast提示
 */
const mutexArray = [
  {
    code: STATE_CODE.ANTIFREEZINGCONTROLLOCKSTATUS,
    value: '1',
    allowCommands: [],
    toastMes: '防冻模式下，无法执行该操作',
  },
  {
    code: STATE_CODE.ONLINE,
    value: '0',
    toastMes: '设备已离线，无法控制本机功能',
    allowCommands: [],
  },
  {
    code: STATE_CODE.FAULT_STATUS,
    value: '1',
    // 当满足以下任一条件时，跳过该互斥规则
    skipConditions: [{ code: STATE_CODE.FAULT_EXEMPT_STATUS, value: '1' }],
    allowCommands: [
      {
        command: 'connector.device.command.Power',
        value: '0',
      },
      // 控制器设置：
      ...LINECONTROLLER_LIST,
    ],
    toastMes: '当前设备状态不支持该功能调节',
  },
  {
    code: STATE_CODE.POWER_CONTROL,
    value: '0',
    allowCommands: [
      // 开关
      {
        command: COMMAND.POWER,
      },
      {
        command: 'connector.device.command.TimerStart.rt',
      },
      {
        command: 'connector.device.command.SetFloorDryingSwitch',
        value: '1',
      },
      // 自清洁（关机态允许开启；清洁运行中允许在关机态终止）
      {
        command: COMMAND.CLEARSWITCH,
        value: '1',
      },
      {
        command: COMMAND.CLEARSWITCH,
        value: '0',
      },
      // 高温除菌（关机态允许开启；除菌运行中允许在关机态终止）
      {
        command: COMMAND.HOTSTERILIZESWITCH,
        value: '1',
      },
      {
        command: COMMAND.HOTSTERILIZESWITCH,
        value: '0',
      },
      // 强效烘干（干燥运转）关机态仅允许关闭
      {
        command: COMMAND.STRONGDRYING,
        value: '0',
      },
      // 新风
      {
        command: COMMAND.VENTILATIONWINDSWITCH,
      },
      // 风速
      {
        command: COMMAND.WINDSPEED,
      },
      // 滤网重置
      {
        command: COMMAND.FILTER_RESET_SWITCH,
      },
      // 场景模式
      {
        command: COMMAND.TEMPERATURECONTROLMODE,
      },
      {
        command: COMMAND.AiGoodAir,
      },
      // 控制器设置：
      ...LINECONTROLLER_LIST,
    ],
    action: () => {
      controlPower();
    },
    toastMes: '当前设备状态不支持该功能调节',
  },
];

/**
 * functionCode {string} 检查的功能视图
 * statusCode {string} 检查的状态
 *
 * allowCommands 不在数组里的命令将被拦截，不声明是不执行校验
 * notAllowCommands，在数组里的命令将被拦截，不声明是不执行校验
 * 先判断 notAllowCommands 再判断 allowCommands
 *
 * 被拦截后，会执行 Toast
 */
const lineControlMutex = [
  {
    functionCode: FUNCTION_CODE.TEMPERATURECONTROL_READONLY,
    statusCode: STATE_CODE.TEMPERATURECONTROL_READONLY,
    notAllowCommands: [
      'connector.device.command.SetTemperature',
      'connector.device.command.SleepModeSwitch',
      'connector.device.command.PowerSavingSwitch',
    ],
    toastMes: '当前温度已设置为不可控状态，请联系服务安装或售后人员',
  },
  {
    functionCode: FUNCTION_CODE.WINDSPEED_READONLY,
    statusCode: STATE_CODE.WINDSPEED_READONLY,
    notAllowCommands: [
      'connector.device.command.SetWindSpeed',
      'connector.device.command.PowerSavingSwitch',
      'connector.device.command.SetMute',
      'connector.device.command.SleepModeSwitch',
      'connector.device.command.SetNatrueWind',
    ],
    toastMes: '当前风速已设置为不可控状态，请联系服务安装或售后人员',
  },
  {
    functionCode: FUNCTION_CODE.MODES_READONLY,
    statusCode: STATE_CODE.MODES_READONLY,
    notAllowCommands: ['connector.device.command.SetModes'],
    toastMes: '当前模式已设置为不可控状态，请联系服务安装或售后人员',
  },
  {
    functionCode: FUNCTION_CODE.HUMIDITY_CONTROL_READONLY,
    statusCode: STATE_CODE.HUMIDITY_CONTROL_READONLY,
    notAllowCommands: ['connector.device.command.setHumidity'],
    toastMes: '当前湿度已设置为不可控状态，请联系服务安装或售后人员',
  },
  {
    functionCode: FUNCTION_CODE.WIND_SPEED_MODE_READONLY,
    statusCode: STATE_CODE.WIND_SPEED_MODE_READONLY,
    notAllowCommands: ['connector.device.command.SetWindSpeedControlMode'],
    toastMes: '当前风速调控方式已设置为不可控状态，请联系服务安装或售后人员',
  },
  {
    functionCode: FUNCTION_CODE.WIND_SPEED_STEPLESS_READONLY,
    statusCode: STATE_CODE.WIND_SPEED_STEPLESS_READONLY,
    notAllowCommands: ['connector.device.command.SetWindSpeed'],
    toastMes: '当前风速已设置为不可控状态，请联系服务安装或售后人员',
  },
];

const categoryCode = _global.data.query?.categoryCode;
const isCommandMatch = (commandCode, commandValue) => {
  return (x) => (x.value ? x.command === commandCode && x.value === commandValue : x.command === commandCode);
};

const validateMutexRule = ({ checkFunc, list = [], stateList, enableAction } = {}) => {
  const mutexArrayFlag = list?.some((i) => {
    if (stateList[i.code] === i.value) {
      // 满足 skipConditions 中任一条件时，跳过该规则
      if (i.skipConditions?.some((c) => stateList[c.code] === c.value)) {
        return false;
      }
      if (i.notAllowCommands) {
        const isNotAllow = i.notAllowCommands.find(checkFunc);
        if (isNotAllow) {
          enableAction && JHKToast({ brandTheme: 'york', message: `${i.toastMes}` });
          return true;
        }
      }
      if (i.allowCommands) {
        const isAllow = i.allowCommands.find(checkFunc);

        if (!isAllow) {
          if (i.action) {
            enableAction && i.action();
            return true;
          }
          enableAction && JHKToast({ brandTheme: 'york', message: `${i.toastMes}` });
          return true;
        }
      }
    }
    return false;
  });
  return mutexArrayFlag;
};

const getLineControlFlag = ({ list = [], commandCode, enableAction } = {}) => {
  return list.some((i) => {
    const supported = findFunctionView(store.state.deviceFunctions, i.functionCode);
    if (supported) {
      if (i.notAllowCommands && i.notAllowCommands.includes(commandCode)) {
        enableAction && JHKToast({ brandTheme: 'york', message: `${i.toastMes}` });
        return true;
      }
      if (i.allowCommands && !i.allowCommands.includes(commandCode)) {
        enableAction && JHKToast({ brandTheme: 'york', message: `${i.toastMes}` });
        return true;
      }
    }
    return false;
  });
};
function checkMutex({ stateList, commandCode, commandValue, enableAction } = {}) {
  const checkFunc = isCommandMatch(commandCode, commandValue);
  const mutexArrayFlag = validateMutexRule({
    checkFunc,
    list: mutexArray,
    stateList,
    enableAction,
  });
  if (mutexArrayFlag) {
    return true;
  }
  const lineControlFlag = getLineControlFlag({
    list: lineControlMutex,
    commandCode,
    enableAction,
  });
  if (lineControlFlag) {
    return true;
  }
  return false;
}

const parseData = (action, item) => {
  // attrValueSet：离散值的集合，attrValueRange：数值范围，只存在一种
  const value = action?.params[item.attribute]?.value || action?.params[item.attribute];
  if (item.attrValueSet !== '') {
    let attrValueSet = [];
    try {
      attrValueSet = JSON.parse(item.attrValueSet);
    } catch (err) {
      attrValueSet = [];
    }
    return attrValueSet.includes(value);
  }
  return value <= item.attrValueRange[1] && value >= item.attrValueRange[0];
};

function findMutexBable(action) {
  const mutexBable = _global.data.mutexRelations;
  // 优先根据commandCode和attribute查找,先查找有值（具体的配置）
  const res1 = mutexBable?.find((item) => {
    if (!hasCommand(item.command)) {
      return false;
    }
    if (item.commandCode === action.command && item.attribute !== '') {
      return parseData(action, item);
    }
    return false;
  });
  // 再查统一的attribute无值的（通用配置）
  const res2 = mutexBable?.find((item) => {
    if (!hasCommand(item.command)) {
      return false;
    }
    if (!item.attribute) {
      return item.commandCode === action.command;
    }
    return false;
  });
  // 如果同时存在 res1 和 res2，需要合并它们的 blockingStates
  // res2 是通用配置，它的阻塞规则应该对所有模式生效
  if (res1 && res2) {
    const mergedResult = {
      ...res1,
      blockingStates: [
        ...(res2.blockingStates || []), // 先添加通用配置的阻塞规则
        ...(res1.blockingStates || []), // 再添加具体配置的阻塞规则
      ],
      linkedFunctions: [
        ...(res1.linkedFunctions || []), // 联动功能以具体配置为主
        ...(res2.linkedFunctions || []),
      ],
    };
    return mergedResult;
  }

  const result = res1 || res2;
  return result;
}

const dialogAction = {
  // 烘房除醛action
  [STATE_CODE.DRYROOMCLEARMETHANAL]: async ({
    noticeText,
    // action,
    askStopDryingRoom,
    changeStatusActions,
  }) => {
    askStopDryingRoom({
      afterConfirm: changeStatusActions,
      text: noticeText,
      isNotQuquest: true,
    });
  },
};
const STATE_KEY_PARAMS = {
  onAndOff: 'powerStatus',
};
const DRYROOMCLEARMETHANAL_NAME = {
  ...STATE_KEY_PARAMS,
  setTemperatureCold: 'setTemperature',
  setTemperatureHeat: 'setTemperature',
  setTemperatureAuto: 'setTemperature',
};
// 查看是否是dialog显示
const checkDialog = ({
  running,
  askStopDryingRoom,
  noticeText,
  stateKeys,
  state: stateCheckObj,
  action,
  changeStatusActions,
  commandCode,
  commandValue,
  enableAction,
}) => {
  const state = {
    [STATE_CODE.DRYROOMCLEARMETHANAL]: running ? '1' : '0',
  };

  const dialogKey = stateKeys?.find((i) => {
    const getterValue = store.getters[`${STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES}/${i}/status`];
    return stateCheckObj[i] === (state[i] ?? getterValue);
  });
  // 判断下发指令是否是当前指令，如果不是烘房除醛才弹窗显示
  const isChangeValue =
    +commandValue !== +store.state.deviceStatus[DRYROOMCLEARMETHANAL_NAME[commandCode] || commandCode];
  if (dialogKey && dialogAction?.[dialogKey] && isChangeValue) {
    enableAction &&
      dialogAction[dialogKey]({
        noticeText,
        action,
        askStopDryingRoom,
        changeStatusActions,
      });
    return true;
  }
  return false;
};

const blockingFunc = ({ blockingStates, action, changeStatusActions, commandCode, commandValue, enableAction }) => {
  try {
    const running = false;
    const askStopDryingRoom = async () => false;
    const canExecute = [];
    let toastMessage = '';
    $LoForEach(blockingStates, (element) => {
      // effectiveCondition 跳过逻辑：若设备支持指定 functionCode，则该条阻塞规则不生效
      if (element.effectiveCondition) {
        const effectiveCondition = jsonParse(element.effectiveCondition);
        if (
          effectiveCondition?.type === 'functionConflict' &&
          store.state.deviceFunctions?.functions?.some((f) => f.code === effectiveCondition.match)
        ) {
          return; // 跳过此条阻塞规则
        }
      }

      // // 阻塞状态
      const state = jsonParse(element.state);
      const stateKeys = Object.keys(state);
      // // 提示文案
      const noticeText = element.noticeText;
      const checkParams = {
        running: running,
        noticeText,
        stateKeys,
        state,
        action,
        // actionsExecute,
        askStopDryingRoom,
        changeStatusActions,
        commandCode,
        commandValue,
        enableAction,
      };
      // stateFlag：ture表示不阻塞，false阻塞
      const stateFlag = !stateKeys.every((key) => {
        const currentStatus =
          store.getters[`${STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES}/${key}/status`] ?? store.state.deviceStatus[key];
        return state[key] === currentStatus;
      });
      // 其他状态阻塞toast提示
      if (element.noticeMode == 1 && !stateFlag) {
        // JHKToast({ brandTheme: 'york', message: `${element.noticeText}` });
        // 前置优先提示
        if (!toastMessage) {
          toastMessage = element.noticeText;
          enableAction && JHKToast({ brandTheme: 'york', message: `${element.noticeText}` });
        }
        canExecute.push(element);
      }

      if (!canExecute?.length) {
        if (element.noticeMode === 2 && noticeText && checkDialog(checkParams)) {
          canExecute.push(element);
        }
      }
    });

    return !!canExecute?.length;
  } catch (error) {
    return false;
  }
};

const storeSetDeviceStatusItem = (workModeValue) => {
  store.commit('setDeviceStatusItem', {
    code: 'workMode',
    value: workModeValue,
  });
  store.commit('setDeviceStatusItem', {
    code: 'floorDryingSwitch',
    value: '1',
  });
  store.commit('setDeviceStatusItem', {
    code: 'powerStatus',
    value: '1',
  });
  unTrustStatus(['workMode', 'floorDryingSwitch', 'powerStatus']);
};
const supportedHotWaterAction = async ({ modeSupported, actionFloorHeat, action, workModeValue, actions } = {}) => {
  const list = [action, ...actions];
  if (modeSupported) {
    list.unshift(actionFloorHeat);
  }
  await controlCurrentDevice(list);
  storeSetDeviceStatusItem(workModeValue);
};
const FloorDryingHandle = (action) => {
  const powerOnOff = store.getters.powerOnOff;
  Dialog.confirm({
    message: powerOnOff
      ? '运行地板干燥预计需要7天，期间无法使用其他功能，确定开启？'
      : '运行地板干燥预计需要7天，期间无法使用其他功能，确定开机并运行？',
    confirmButtonText: '确定',
  })
    .then(async () => {
      const workModeList = store.getters?.workModeInfo?.list || [];
      // 是否支持生活热水
      const isSupportHotWater = !!store.getters?.workModeInfo?.workModeType?.[MODECODES.HOTWATER];
      //  开机 + 生活热水模式时，需要切换到地暖+生活热水模式，且不下发开机指令
      const isHotWaterMode =
        isSupportHotWater && powerOnOff && +store.state.deviceStatus?.workMode === +MODE_VALUE.HotWater;
      const floorHeatingHotWaterValue = `${MODE_VALUE.FloorHeatingHotWater}`;
      const modeUnderHotWaterValue =
        workModeList.find((item) => FLOORHEATING_LIST.includes(item.code))?.value ||
        `${WATER_MODE_VALUE.UnderfloorHeating}`;
      const actionFloorHeat = {
        command: 'connector.device.command.SetModes',
        params: {
          modes: {
            value: isHotWaterMode ? floorHeatingHotWaterValue : modeUnderHotWaterValue,
          },
        },
      };
      // 发送开机指令
      const actions = [
        {
          command: 'connector.device.command.Power',
          params: {
            onAndOff: {
              value: '1',
            },
          },
        },
      ];
      // 固定模式
      const modeSupported = findFunctionView(store.state.deviceFunctions, FUNCTION_CODE.MODES);
      const workModeValue = isHotWaterMode ? floorHeatingHotWaterValue : modeUnderHotWaterValue;
      // 是否是水热中心
      if (isWaterHeatCenter()) {
        supportedHotWaterAction({
          modeSupported,
          actionFloorHeat,
          action,
          workModeValue,
          actions,
          powerOnOff,
        });
        return;
      }
      // 如果支持模式，则下发
      if (modeSupported) {
        // 下发地暖模式， 使用async/await减少请求速度不一导致地板干燥设置失败情况
        await controlCurrentDevice([actionFloorHeat]);
      }
      setTimeout(async () => {
        // 地板干燥必须在地暖模式开启之后
        // 必须在地板干燥设置成功之后，不可设置地暖后下发指令后立即下发地板干燥指令，无法设置成功
        await controlCurrentDevice([action]);
        // 关机状态下
        if (!powerOnOff) {
          await execute(actions);
        }
        storeSetDeviceStatusItem(workModeValue);
        // store.commit('setDeviceStatusItem', {
        //   code: 'workMode',
        //   value: workModeValue,
        // });
        // store.commit('setDeviceStatusItem', {
        //   code: 'floorDryingSwitch',
        //   value: '1',
        // });
        // store.commit('setDeviceStatusItem', {
        //   code: 'powerStatus',
        //   value: '1',
        // });
        // // 将模式、附加功能（地板干燥）、开机状态加锁
        // unTrustStatus(['workMode', 'floorDryingSwitch', 'powerStatus']);
      }, 200);
    })
    .catch(() => {
      console.log('取消开启地板干燥');
    });
  return false;
};

const isLinkWind = (command) => {
  return (
    (command === 'connector.device.command.SleepModeSwitch' ||
      command === 'connector.device.command.SetWindlessSwitch') &&
    categoryCode !== CATEGORY_CODE.VRVWIFIWIRECONTROLLER
  );
};

const canIExecuteLinkWind = (canExecute, action) => {
  // 睡眠、无风感不特殊处理
  if (!isLinkWind(action.command) || !Array.isArray(canExecute)) {
    return;
  }
  const index = canExecute.findIndex((item) => item.command === COMMAND.WINDSPEED);
  if (index !== -1) {
    canExecute.splice(index, 1);
  }
};

// 进行数据处理
const performDataProcessing = (data) => {
  const [action, flag = false, changeStatusActions = noop, state, ...props] = data || [];
  return {
    action,
    flag,
    changeStatusActions,
    enableAction: state?.enableAction ?? true,
    ...props,
  };
};

// 判断是否有互斥提示，false表示互斥，true表示无互斥,可继续执行指令下发
// flag:true时判断互斥，并联动状态和指令，flag:false时只判断互斥
// changeStatusActions执行后的actions
// enableAction：是否执行actions
/**
 * data: []
 *
 * action,
 * flag = false,
 * changeStatusActions,
 * { enableAction: true }
 */
export const canIExecute = function (...data) {
  const { action, flag, changeStatusActions, enableAction } = performDataProcessing(data || []);
  const stateList = store.state.deviceStatus;
  const commandCode = action.command;
  const commandStatus = Object.keys(action.params)?.[0];
  const commandValue = action.params[commandStatus].value;
  if (checkMutex({ stateList, commandCode, commandValue, enableAction })) {
    return false;
  }
  console.log(action, flag, changeStatusActions, enableAction, '===enableAction');

  // 解决切换模式时，点击已触发模式附加功能跳变
  if (commandCode === 'connector.device.command.SetModes' && stateList[STATE_CODE.MODES] === commandValue) return true;

  let canExecute = true;
  // 查找互斥
  const mutex = findMutexBable(action);
  console.log(mutex, '互斥表');
  // 没找到返回true
  if (!mutex) {
    return canExecute;
  }

  // blockingStates中有一项阻塞，既互斥
  canExecute = !blockingFunc({
    changeStatusActions,
    action,
    blockingStates: mutex.blockingStates,
    commandCode: commandStatus,
    commandValue,
    enableAction,
  });

  // 阻塞直接返回false
  if (!canExecute) {
    return canExecute;
  }

  if (flag) {
    const canExecuteList = [];
    const priority = [];
    const states = [];
    mutex.linkedFunctions.forEach((element) => {
      if (priority.includes(element.functionCode)) {
        return;
      }
      if (element.priority === '1') {
        priority.push(element.functionCode);
      }
      // 联动状态
      try {
        const state = JSON.parse(element.state);
        const stateKeys = Object.keys(state);
        stateKeys.forEach((key) => {
          stateList[key] = state[key];
          states.push(key);
        });

        store.commit('setDeviceStatus', stateList);
      } catch (error) {
        console.log(error, 'state');
      }

      // 联动指令
      // if (!Array.isArray(canExecute)) {
      //   canExecute = [];
      // }
      if (hasCommand(element.command) && element.execTogether === 1) {
        if (element?.commandType === '2') {
          const statusCode = Object.keys(element.params)[0];
          const statusVal = store.state.deviceStatus[STATE_KEY_PARAMS[statusCode] || statusCode];
          element.params[statusCode].value = statusVal;
          canExecuteList.push({
            command: element.command,
            params: element.params,
          });
        } else {
          canExecuteList.push({
            command: element.command,
            params: element.params,
          });
        }
      }
    });
    // 联动状态加锁
    unTrustStatus(states);
    canIExecuteLinkWind(canExecuteList, action);

    // 地板干燥先下发地暖模式指令
    if (action.command === 'connector.device.command.SetFloorDryingSwitch' && commandValue === '1') {
      return FloorDryingHandle(action);
    }

    return canExecuteList;
  }
  console.log(canExecute, 'canExecute');
  return canExecute;
};
