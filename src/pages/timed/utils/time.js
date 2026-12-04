import store from '@/store';

// 云定时：定时错误信息
export const TIMER_ERROR_MESSAGE = {
  taskOutRange: '定时数量已达上限，请删除后再进行添加',
  taskOnceTimeInvalid: '一次性任务必须大于当前时间，请重新选择',
  taskTimeConflicts: '选定时间已设置定时，请修改时间后再试',
  taskOutRangeShortcut: '快捷定时任务单个设备仅允许定义一个，请删除后再进行添加',
  dataNotFound: '此定时已被删除，无法编辑',
  default: '系统繁忙，请重试',
};
// 云定时：定时错误，需要重新请求接口的code
export const GE_TIME_LIST = ['taskOutRangeShortcut', 'dataNotFound'];
// 默认数据：不存在快捷定时时，添加的一条数据
export const DEFAULT_QUICK_TIME_ITEM = {
  cloudTimerId: '',
  timerWay: 2,
  timerCycleDays: '',
  timerStatus: 0,
  ignoreNext: '1',
  timerCycleDetail: [
    {
      seqNumber: '0',
      timePoint: '',
      actions: [],
    },
  ],
};

// 设备定时
// 定时操作的command
export const TIMER_COMMAND = {
  // 设备定时-开关机定时
  TIMER_ONOFF: 'connector.device.command.TimerStart.rt',
  // 设备定时-取消定时
  CANCEL_TIMER: 'connector.device.command.CancelTimer',
};

// 时间设置attributes的code
export const CODE_TYPE = {
  // 时间信息
  relativeTime: 'relativeTime',
  // 剩余时间
  remainTime: 'remainTime',
  // 操作
  action: 'timerAction',
};

export const TIMING_SETTINGS_INIT = {
  step: 0.5,
  range: {
    min: 0.5,
    max: 72,
  },
  // 定时单位
  timeUnit: '小时',
};
// 定时开和定时关，与开关机状态相反
export const OPERATE_TIMER = {
  0: '1',
  1: '0',
};

// 定时操作信息
export const OPERATE_MESSAGE = {
  success: '定时成功',
  cancelSuccess: '取消定时成功',
  cancelError: '此定时已被取消',
};

export const STATUS_CLEAN_TIME = 6000;

let preTimer = null;
export const clearInfoTimer = () => clearTimeout(preTimer);
export const setPreTimerInfoValue = (value) => {
  clearInfoTimer();
  store.commit('setPreTimerInfo', value);
};
// 防止定时跳变，6秒后，清空定时相关预状态，并清除定时
export const setPreTimerInfo = (value) => {
  setPreTimerInfoValue(value);
  store.commit('setPreTimerInfo', value);
  preTimer = setTimeout(() => {
    store.commit('setPreTimerInfo', null);
  }, STATUS_CLEAN_TIME);
};
