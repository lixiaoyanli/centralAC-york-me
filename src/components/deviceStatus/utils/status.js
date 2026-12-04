import { CATEGORY_CODE } from '@/constants/commonConstants';

export const DEVICE_STATUS = {
  // 自清洁/地板干燥/高温除菌运行中
  CLEANING: '1',
  // 自清洁/高温除菌冷却中，协议状态值 2、3 均表示冷却中
  COOLING: ['2', '3'],
  // 模式运转中
  RUNNING: '1',
};

export const MAX_DEVICE_STATUS = 2;

// 判断状态值是否为有效数值
export const isValidNumberValue = (value) => {
  return value !== undefined && value !== null && value !== '' && !Number.isNaN(Number(value));
};
// 特殊的resourceCodeValue
export const SPECIAL_RESOURCECODE_VALUE = {
  // 三相耦合器
  [CATEGORY_CODE.threePhaseCoupler]: {
    appearance: '1',
  },
  // 水热中心
  [CATEGORY_CODE.WATERHEATCENTER]: {
    appearance: '1',
  },
  // 空气盒子
  [CATEGORY_CODE.AIR_BOX]: {
    appearance: '1',
  },
  // 新风机
  [CATEGORY_CODE.FRESHAIRSYSTEM]: {
    appearance: '1',
  },
  // Cat1 多联机
  [CATEGORY_CODE.CAT1_AC_YORK]: {
    appearance: '1',
  },
  // Cat1 水模块
  [CATEGORY_CODE.WATERHEATCENTER]: {
    appearance: '1',
  },
  // Cat1 水温
  [CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER]: {
    appearance: '1',
  },
};

// 只展示静态拟物图的categoryCode
export const ONLY_SHOW_DEVICEPICTURE_LIST = [CATEGORY_CODE.threePhaseCoupler, CATEGORY_CODE.WATERHEATCENTER];

// 只有静图，离线和在线一致
export const ONLY_DEVICEPICTURE_LIST = [
  CATEGORY_CODE.WATERHEATCENTER,
  CATEGORY_CODE.AIR_BOX,
  CATEGORY_CODE.FRESHAIRSYSTEM,
];

// 人感
export const SENSOR_CODE = {
  // 节能
  ENERGY_SAVEING: '1',
  // 舒适
  COMFORTABLE: '2',
  // 人感异常
  SENSE_FAULT: '0',
  // 风口异常
  WIND_FAULT: '3',
};

export const SENSOR_TEXT = {
  [SENSOR_CODE.ENERGY_SAVEING]: '人感节能中',
  [SENSOR_CODE.COMFORTABLE]: '人感舒适中',
  [SENSOR_CODE.SENSE_FAULT]: '人感异常',
  [SENSOR_CODE.WIND_FAULT]: '风口异常',
};
