import { WIFI_LINE_CONTROLLER } from '@/constants/commonConstants';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { parseSearch } from '@/utils/url-tool';
const WORK_MODE_LIST = [
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  // 暂无设备模式
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
];

// 如果使用_global获取，需要再动态获取和使用
const { productCode } = parseSearch(window.location.search);
// const STATUS_OPTIONS = {
//   /**
//    * 户水：
//    * 制冷/除湿：1/5 蓝色动图
//    * 制热/地暖：2/3 红色动图
//    * 送风：4 无图
//    */
//   [CATEGORY_CODE.wifi_line_controller]: ['1', '2', '3', '5'],
//   DEFAULT: [
//     '1', '4', '16', '17', '18', '19',
//     '20', '21', '22', '12',
//   ],
//   [PRODUCT_CODE_TYPE.hitachiHSXCFH01]: Object.values(WATER_SYSTEM_RED_MODE_3),
//   [PRODUCT_CODE_TYPE.hitachiHSXCFG01]: ['16'],
// };

const supportPower = [].includes(productCode);
// 展示设备面板（关机、开机），无动效
const waterTempControllerList = [
  // 星耀水温控制器
  WIFI_LINE_CONTROLLER.EXTERNAL_MACHINE,
];
const isWaterTempController = waterTempControllerList.includes(productCode);
// 展示设备面板（关机、开机、模式），无动效
const isWaterTempControllerNoActionPic = [].includes(productCode);

const getStatusOptions = (isDefault = true) => {
  if (isDefault) {
    // 返回完整的工作模式列表，支持根据模式匹配不同图片
    return WORK_MODE_LIST;
  }
  return WORK_MODE_LIST;
};

const statusOptions = getStatusOptions(isWaterTempController);

// 支持新风并且关机状态的图片
// 关机状态下，支持的图片列表
export const SUPPORTED_IMG_STATE_POWEROFF = [
  {
    stateName: '新风',
    stateCode: STATE_CODE.VENTILATIONWINDSWITCH,
    functionCode: FUNCTION_CODE.VentilationWindSwitch,
    statusOptions: ['1'],
    hasActionPic: true,
    // 是否添加开机状态
    isSuportPowerStatus: true,
  },
  {
    stateName: '开关机',
    stateCode: 'powerStatus',
    functionCode: 'connector.device.function.PowerControl',
    statusOptions: ['0'],
    hasActionPic: false,
  },
];
// 开机状态下，支持图片的列表
export const SUPPORTED_IMG_STATE = [
  {
    stateName: '模式',
    stateCode: 'workMode',
    functionCode: 'connector.device.function.Modes',
    statusOptions: statusOptions,
    hasActionPic: !isWaterTempControllerNoActionPic,
    isSuportPowerStatus: supportPower,
  },
  {
    stateName: '模式只读',
    stateCode: 'workMode',
    functionCode: 'connector.device.function.Modes.Readonly',
    statusOptions: statusOptions,
    // 彩屏线控器不需要 actionPic 维度
    hasActionPic: false,
    // 彩屏线控器需要 powerStatus 维度来匹配不同图片
    isSuportPowerStatus: true,
  },
  {
    stateName: '开关机',
    stateCode: 'powerStatus',
    functionCode: 'connector.device.function.PowerControl',
    statusOptions: ['1'],
    hasActionPic: false,
  },
];

// 首页支持动图的列表-精灵图
export const SUPPORTED_ANIMATION_STATE = [
  {
    stateName: '新风',
    stateCode: 'ventilationWindSwitch',
    functionCode: 'connector.device.function.VentilationWindSwitch',
    statusOptions: ['1'],
    hasActionPic: true,
    isSuportPowerStatus: true,
  },
  {
    stateName: '模式',
    stateCode: 'workMode',
    functionCode: 'connector.device.function.Modes',
    // 5: 除湿
    // statusOptions 历史示例（已由 WORK_MODE_LIST 替代）:
    // MODEVALUES.AUTO / COLD / DEHUMIDIFICATION / WIND / HEAT /
    // AUTODEHUMIDIFICATION / DEHUMIDIFICATION2 / DEHUMIDIFICATION3 /
    // '12'..'22'
    statusOptions: WORK_MODE_LIST,
    hasActionPic: true,
  },
];

// 设置页支持图片的列表
export const SUPPORTED_IMG_STATE_SETTING = [
  {
    stateName: '开关机',
    stateCode: 'powerStatus',
    functionCode: 'connector.device.function.PowerControl',
    statusOptions: ['1'],
  },
];

export const TYPE = {
  PICTURE: 1,
  ANIMATION: 2,
  VIDEO: 3,
  TEXT: 4,
};
