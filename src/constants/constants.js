import { FUNCTION_CODE } from '@/constants/functionCode';
export const SCENE_CODE = 'AIRMainPageTopPic';

// 滤网类型
export const FILTER_WASH_PIC_TYPE = {
  AIR_CONDITION: 1, // 空调滤网
  VENTILATION: 2, // 新风滤网
  CLEANSE: 3, // 净化滤网
  HEAT_EXCHANGE: 4, // 换热滤网
};

export const DEVICE_LABEL_KEY = {
  // ‘1’，是新风共轴机型；value：‘0’，非新风共轴机型
  IS_VENTILATOR_COAXIAL: 'is_ventilator_coaxial',
  JHQ_FILTERTIME: 'jhq_filtertime',
  AIR_HEATTIME: 'air_heattime',
};

export const FUNCTIONS_PAGE_TYPE = {
  // 常用功能
  COMMON: 0,
  // 推荐功能
  RECOMMEND: 1,
};

export const OFF_ON = {
  off: '0',
  on: '1',
};

export const FROM_PAGE_TYPE = {
  NATIVE: 1,
};

export const FIRSTDEVICEBINDINFO = 'firstDeviceBindInfo';
export const FIRSTVOICESHOW = 'firstVoiceShow';
export const NOT_SHOW_ERROR = { isShowError: false };
export const SHOW_ERROR = { isShowError: true };
export const sourceType = 20;

export const IMAGE_CLOUD_PATH = window.APP_CONFIG.VUE_APP_STATIC_FILE_PATH + '/central-aircondition/images';

export const DEHYDESCENE_TEXT = {
  CLOSE_TEXT: '除醛尚未运行完毕，如提前终止，空气中可能还会存在残留甲醛气体，确定要关闭场景吗？',
};

export const FAULT_TOAST_TEXT = '当前设备状态不支持该功能调节';
export const OFF_LINE_TEXT = '设备已离线，无法控制本机功能';
export const VENTILATIONWINDSWITCH_SHOW_VALUES = ['0', '1', '--'];
export const VENTILATIONWINDSWITCH_FAULT = '1';
export const VENTILATIONWINDSWITCH_FAULT_TEXT = {
  defectName: '新风模块故障',
  reason: '为快速恢复设备正常运转，请联系官方客服进行解决。',
};

// 温度模块
export const TEMP_FUNCTION_LIST = [FUNCTION_CODE.TEMPERATURECONTROL, FUNCTION_CODE.TEMPERATURECONTROL_READONLY];

// 场景设置模块
export const TEMPERATURECONTROLMODE_TYPE = {
  // 水温控制
  waterTemperatureControl: '1',
  // 室温控制
  roomTemperatureControl: '2',
  // 智能控制
  intelligentControl: '3',
};

// 场景设置选项
export const SCENE_SETTING_TYPE = {
  [TEMPERATURECONTROLMODE_TYPE.waterTemperatureControl]: {
    title: '水温控制',
    bottomDesc: '设定供水温度',
    value: TEMPERATURECONTROLMODE_TYPE.waterTemperatureControl,
    cardText: '设定水温',
  },
  [TEMPERATURECONTROLMODE_TYPE.intelligentControl]: {
    title: '智能控制',
    bottomDesc: '以室温控制为主，若长时间未达到室温目标，则自动调整目标水温',
    value: TEMPERATURECONTROLMODE_TYPE.intelligentControl,
    cardText: '设定室温',
  },
  [TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl]: {
    title: '室温控制',
    bottomDesc: '设定室内温度，自动转化为目标水温，启停条件以室温为目标',
    value: TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl,
    // keynoteText: '仅支持地暖模式',
    cardText: '设定室温',
  },
};

export const SCENE_SETTING_OPTIONS = [SCENE_SETTING_TYPE[1], SCENE_SETTING_TYPE[3], SCENE_SETTING_TYPE[2]];

export const WATER_SYSTEM_RED_MODE_3 = {
  COLD: '1',
  HEAT: '2',
  UNDERFLOORHEATING: '3',
};

// 是否互斥联动
export const IS_EXECUTE = true;
export const FILTER_LIST = [
  // 滤网和芯体和湿膜
  FUNCTION_CODE.FILTER_STATUS,
  // 回风粗效滤网
  FUNCTION_CODE.RETURN_AIR,
  // 新风粗效滤网
  FUNCTION_CODE.VentilationFilterStatus,
  // 新风高效滤网
  FUNCTION_CODE.EfficientVentilationFilterStatus,
  // 湿膜
  FUNCTION_CODE.WETFILMSTATUS,
  // 芯体
  FUNCTION_CODE.COREBODYSTATUS,
];

export const WARM_AREA = {
  // 制热季
  WINTER: 1,
  SPRING: -2,
  // 制冷季
  SUMMER: 4,
  AUTUMN: -3,
};

export const WIDGETS_TEMPLATE_ID = {
  // 哈利的总控开关
  HALI: '5713',
};

export const legalWorkday = 'legalWorkday';
export const weekdays = 'weekdays';
// 重复类型枚举（星期数字字符串格式，与后端 cloudTimer.weekList 对齐）
export const REPEAT_TYPE = {
  once: 1, // 仅一次
  everyday: '1,2,3,4,5,6,7', // 每天
  legalWorkday: '1,2,3,4,5', // 法定工作日
  weekdays: '1,2,3,4,5', // 周一至周五
  weekend: '6,7', // 周末
  custom: 6, // 自定义
};

// 星期数字→中文映射
export const WEEK_TEXT_MAP = {
  1: '一',
  2: '二',
  3: '三',
  4: '四',
  5: '五',
  6: '六',
  7: '日',
};

// 星期选择列表
export const WEEK_LIST = [
  { text: '一', value: 1 },
  { text: '二', value: 2 },
  { text: '三', value: 3 },
  { text: '四', value: 4 },
  { text: '五', value: 5 },
  { text: '六', value: 6 },
  { text: '日', value: 7 },
];

export const REPEATCOLUMNS = [
  { text: '仅一次', value: REPEAT_TYPE.once },
  { text: '每天', value: REPEAT_TYPE.everyday },
  {
    text: '法定工作日',
    value: REPEAT_TYPE.legalWorkday,
    id: legalWorkday,
    desc: '（智能跳过节假日并补充调休上班）',
  },
  {
    text: '周一至周五',
    value: REPEAT_TYPE.weekdays,
    id: weekdays,
  },
  { text: '周末', value: REPEAT_TYPE.weekend },
  { text: '自定义', value: REPEAT_TYPE.custom },
];

export const TIMER_TYPE = {
  // 定时热水
  domesticHotWater: 2,
  // 地暖定时（分时地暖）
  underfloorHeating: 1,
};

// 定时错误信息
export const TIMER_ERROR_MESSAGE = {
  taskOutRange: '定时数量已达上限，请删除后再进行添加',
  taskOnceTimeInvalid: '一次性任务必须大于当前时间，请重新选择',
  taskTimeConflicts: '选定时间已设置定时，请修改时间后再试',
  taskOutRangeShortcut: '快捷定时任务单个设备仅允许定义一个，请删除后再进行添加',
  dataNotFound: '此定时已被删除，无法编辑',
  default: '系统繁忙，请重试',
};

export const DOMESTICHOTWATER_TIMER_ERROR_MESSAGE = {
  ...TIMER_ERROR_MESSAGE,
  taskInvalid: '请先关闭定时热水场景',
};

export const FLOORHEAT_TIMER_ERROR_MESSAGE = {
  ...TIMER_ERROR_MESSAGE,
  taskInvalid: '请先关闭分时地暖场景',
  sameTimeDeviceConflict: '当前时间点已有定时',
  SAME_TIME_SAME_DEVICE_CONFLICT: '当前时间点已有定时',
  dataNotFound: '当前没有待执行的定时，请先添加定时',
};
