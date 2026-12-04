import { CATEGORY_CODE } from '@/constants/commonConstants';
const CENTRALAC = 'connector.device.function.Fault.CentralAC';
// 不同机型和故障功能code对应关系
export const FAULT_DEVICE = {
  // WiFi 线控器
  [CATEGORY_CODE.VRVWIFIWIRECONTROLLER]: CENTRALAC,
  // 彩屏线控器
  [CATEGORY_CODE.MULTIACWIRECONTROLLER]: CENTRALAC,
  // 水热中心（同时覆盖 Cat.1 水模块 0x1E，WATERHEATCENTER 与该码同值）
  [CATEGORY_CODE.WATERHEATCENTER]: CENTRALAC,
  // Cat.1 多联机（集控器接入）
  [CATEGORY_CODE.CAT1_AC_YORK]: CENTRALAC,
  // Cat.1 一体式水温控制器 0x4E
  [CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER]: CENTRALAC,
  // 新风机
  [CATEGORY_CODE.FRESHAIRSYSTEM]: 'connector.device.function.Fault.CentralFS',
};

// 故障码对应code关系
export const FAULT_FUNCTIONSHIP = {
  //中央空调、户水wifi线控器
  [CENTRALAC]: 'Fault.CentralAC',
  //  新风机
  'connector.device.function.Fault.CentralFS': 'Fault.CentralFS',
};
