import _global from '@/utils/global';
import { STATE_CODE } from '@/constants/functionCode';
export const CATEGORY_CODE = {
  // 中央空调集控器
  gateway_ACCentralizedController: 'connector.device.type.gateway.ACCentralizedController',
  // 三相耦合器
  threePhaseCoupler: 'connector.device.type.ThreePhaseCoupler',
  // WiFi 线控器
  VRVWIFIWIRECONTROLLER: 'connector.device.type.VRVWifiWireController',
  // 彩屏线控器
  MULTIACWIRECONTROLLER: 'connector.device.type.MultiACWireController',
  // 水热中心(水模块)
  WATERHEATCENTER: 'connector.device.type.waterheatcenter',
  // 空气盒子
  AIR_BOX: 'connector.device.type.detector.airQuality',
  // Cat1 多联机
  CAT1_AC_YORK: 'connector.device.type.aircondition.central',
  // Cat1 水温控制器
  CAT1_WATER_TEMP_CONTROLLER: 'connector.device.type.watersystem.central',
  // 新风机
  FRESHAIRSYSTEM: 'connector.device.type.freshairsystem.central',
};
/**
 * 需要根据categoryCode动态匹配，categoryCode动态取 _global.data.query.categoryCode
 * import { SCENE_CODE } from '@/constants/commonConstants';
 * import _global from '@/utils/global';
 * SCENE_CODE[_global.data.query.categoryCode]
 */
export const SCENE_CODE = {
  // WiFi 线控器
  [CATEGORY_CODE.VRVWIFIWIRECONTROLLER]: 'VRVWifiWireTopPic',
  // 彩屏线控器
  [CATEGORY_CODE.MULTIACWIRECONTROLLER]: 'MultiACWireTopPic',
  // 空气盒子
  [CATEGORY_CODE.AIR_BOX]: 'AirQualityYorkMainPageTopPic',
  // Cat1 多联机
  [CATEGORY_CODE.CAT1_AC_YORK]: 'YorkACMainPageTopPic',
  // Cat1 水模块
  [CATEGORY_CODE.WATERHEATCENTER]: 'WaterModuleMainPageTopPic',
  // Cat1 水温控制器
  [CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER]: 'WaterSystemYorkPageTopPic',
  // 新风机
  [CATEGORY_CODE.FRESHAIRSYSTEM]: 'YorkFreshAirMainPageTopPic',
};
// 户水类型
export const WIFI_LINE_CONTROLLER = {
  // 外机
  EXTERNAL_MACHINE: 'hitachiWaterTemperatureController',
  // 内机
  INTERNAL_MACHINE: 'hitachiRoomTemperatureController',
};
// 运行中状态
export const RUNNING_STATUS = '1';
// 虚拟设备，无开关机状态的categoryCode
export const ON_POWEROF_LIST = [CATEGORY_CODE.threePhaseCoupler];

// 线控器列表
export const WIRE_CONTROLLER_LIST = [CATEGORY_CODE.VRVWIFIWIRECONTROLLER, CATEGORY_CODE.MULTIACWIRECONTROLLER];

// 防冻提醒的businessCode
export const FREEZE_REMINDER_BUSINESSCODE = 'hitachi_prevent_freeze_reminder';
//防冻提醒的状态
export const FREEZEPROOFING_STATUS_TYPE = {
  running: 1,
  stop: 0,
};
export const FREEZEPROOFING_STATUS = Object.values(FREEZEPROOFING_STATUS_TYPE);

// 新风机品类
export const FRESHAIRSYSTEM_PRODUCT = ['Default'];

// 需要productCode匹配的设备的productCode
export const PRODUCT_CODE_TYPE = {
  // Cat1 多联机
  HITACHI_CAT1_AC_YORKCAT1: 'hitachi_cat1_ac_yorkCat1',
  // Cat1 水模块
  HITACHI_CAT1_WATER_YORK: 'hitachi_cat1_water_york',
  // Cat1 水温控制器
  WATER_MODE_TEMP_CONTROLLER_YORK: 'waterModeTempControllerYork',
};

// 判断是否是水热中心品类
export const isWaterHeatCenter = () => _global.data.query?.categoryCode === CATEGORY_CODE.WATERHEATCENTER;
// 判断是否是集控器接入的设备（非线控器）
export const isCentralController = () => !WIRE_CONTROLLER_LIST.includes(_global.data.query?.categoryCode);
// 判断是否是水模块
export const isWaterModule = () => {
  const categoryCode = _global.data.query?.categoryCode;
  return [CATEGORY_CODE.WATERHEATCENTER, CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER].includes(categoryCode);
};

// 判断是否是水温控制器
export const isWaterTempController = () =>
  _global.data.query?.categoryCode === CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER;

// 空气盒子有效值区间（超过有效值区间的数值丢弃处理，前端显示--）
export const AIR_BOX_VALID_RANGES = {
  // 温度 -50~99℃
  [STATE_CODE.REAL_TEMPERATURE]: { min: -50, max: 99 },
  // 湿度 0%~100%
  [STATE_CODE.Humidity]: { min: 0, max: 100 },
  // CO2 400~5000ppm
  [STATE_CODE.CO2]: { min: 400, max: 5000 },
  // PM2.5 0~500μg/m³
  [STATE_CODE.PM25]: { min: 0, max: 500 },
  // TVOC 0~9.99mg/m³
  [STATE_CODE.TVOC]: { min: 0, max: 9.99 },
};

/**
 * 描述：判断空气盒子指标值是否超出有效值区间
 * 参数：stateCode {string} 状态码；value {string|number} 指标原始值
 * 返回值：{boolean} true 表示超出有效值区间或非数值（需丢弃，前端显示--）
 */
export function isAirBoxValueOutOfRange(stateCode, value) {
  const range = AIR_BOX_VALID_RANGES[stateCode];
  if (!range) {
    return false;
  }
  const numValue = Number(value);
  if (Number.isNaN(numValue)) {
    return true;
  }
  return numValue < range.min || numValue > range.max;
}
