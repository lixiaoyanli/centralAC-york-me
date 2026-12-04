import dayjs from 'dayjs';

//计算时间
// const weekList = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
const getTimeByHour = (hours = 1) => {
  const now = new Date();
  const actTime = now.getTime() + 1000 * 60 * 60 * hours;
  const dateItem = new Date(actTime);
  const [year, month, day, hour, minute] = [
    dateItem.getFullYear(),
    dateItem.getMonth() + 1,
    dateItem.getDate(),
    dateItem.getHours(),
    dateItem.getMinutes(),
  ];
  const [actM, actD, actH, actMin] = [addDateTo(month), addDateTo(day), addDateTo(hour), addDateTo(minute)];
  const timeByDay = [year, actM, actD].join('-');
  return {
    timeByDay,
    time: actH + ':' + actMin,
  };
};
const addDateTo = (time) => {
  if (time.toString().length == 1) {
    time = '0' + time.toString();
  }
  return time;
};
const aroundDay = (value) => {
  const current = getTimeByHour(0);
  const startArr = current?.time?.split(':');
  const endArr = value?.split(':');
  return startArr?.[0] * 60 + +startArr?.[1] >= endArr?.[0] * 60 + +endArr?.[1];
};
// 定时任务类型：1 开机定时，2 关机定时
const CLOUD_TIMER_TASK_TYPE = {
  ON: 1,
  OFF: 2,
};

// 开关机指令值：'1' 开机，'0' 关机
const POWER_ACTION = {
  ON: '1',
  OFF: '0',
};

// 获取单个定时点的开关机指令
const getDetailPowerAction = (detail) => {
  const value = detail?.actions?.[0]?.params?.onAndOff?.value;
  return value === undefined || value === null ? undefined : String(value);
};

// 计算定时点下一次执行的时间（当前业务仅支持一次性定时）
const getNextExecuteTime = (timer, timePoint, now) => {
  const time = dayjs(`${timer.timerCycleDays} ${timePoint}`);
  return time.isAfter(now) ? time : null;
};

// 获取云定时下一次执行的日期文案，按日期计算
const getTimerDayText = (cloudTimer) => {
  const timePoint = cloudTimer?.timerCycleDetail?.[0]?.timePoint;
  if (!timePoint) {
    return '';
  }
  const now = dayjs();
  const time = getNextExecuteTime(cloudTimer, timePoint, now);
  if (!time) {
    return '';
  }
  const diffDays = time.startOf('day').diff(now.startOf('day'), 'day');
  if (diffDays <= 0) {
    return '';
  }
  if (diffDays === 1) {
    return '明天';
  }
  if (diffDays === 2) {
    return '后天';
  }
  return `${time.month() + 1}月${time.date()}日`;
};

// 全量列表中，找出指定方向、已启用、最近将要执行的一条定时
const findRecentCloudTimer = (cloudTimers = [], taskType = CLOUD_TIMER_TASK_TYPE.ON) => {
  const targetAction = taskType === CLOUD_TIMER_TASK_TYPE.OFF ? POWER_ACTION.OFF : POWER_ACTION.ON;
  const now = dayjs();
  let result = null;
  let resultTime = null;
  (cloudTimers || []).forEach((timer) => {
    // timerStatus 为 1 表示定时开关已打开
    if (timer?.timerStatus !== 1) {
      return;
    }
    (timer.timerCycleDetail || []).forEach((detail) => {
      if (!detail?.timePoint || getDetailPowerAction(detail) !== targetAction) {
        return;
      }
      const time = getNextExecuteTime(timer, detail.timePoint, now);
      if (time && (!resultTime || time.isBefore(resultTime))) {
        resultTime = time;
        result = { ...timer, timerCycleDetail: [detail] };
      }
    });
  });
  return result;
};

export { getTimeByHour, aroundDay, CLOUD_TIMER_TASK_TYPE, getTimerDayText, findRecentCloudTimer };
