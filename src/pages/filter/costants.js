import { STATE_CODE, FUNCTION_CODE, CATEGORYCODE, PRODUCTCODE } from '@/constants/functionCode';
import _global from '@/utils/global';

const categoryCode = _global.data?.deviceInfo?.categoryCode;
const productCode = _global.data?.deviceInfo?.productCode;
const isFreshairsystemCentral = categoryCode === CATEGORYCODE.FRESHAIRSYSTEM;
const productPreName = isFreshairsystemCentral ? '新风机' : '空调';
// 滤网健康提示
export const filtertext = [`当前${productPreName}滤网状态健康。`];

// 所有滤网统一为三状态：0:正常, 1:需清洁, 2:需更换（物模型会将需更换统一处理为 2）
export const FILTER_STATE_TEXT = ['正常', '需清洁', '需更换'];

// 新接入的新风设备（如 cat1-8d、i-yes 0d/4d）滤网枚举值为 10/11/12，分别对应原来的 0/1/2
const FILTER_STATE_ALIAS = {
  10: '0',
  11: '1',
  12: '2',
};

/**
 * 描述：将滤网状态值归一为 0/1/2
 * 参数：state {string} 设备上报的滤网状态值
 * 返回值：{string} 归一后的状态值，非 10/11/12 的值原样返回
 */
export const normalizeFilterState = (state) => {
  return FILTER_STATE_ALIAS[state] ?? state;
};

// 滤网状态全集：stateCode 与 functionCode 的对应关系
export const FILTER_FUNCTION_LIST = [
  { stateCode: STATE_CODE.FILTER_STATUS, functionCode: FUNCTION_CODE.FILTER_STATUS },
  { stateCode: STATE_CODE.VENTILATIONFILTERSTATUS, functionCode: FUNCTION_CODE.VentilationFilterStatus },
  {
    stateCode: STATE_CODE.EFFICIENTVENTILATIONFILTERSTATUS,
    functionCode: FUNCTION_CODE.EfficientVentilationFilterStatus,
  },
  { stateCode: STATE_CODE.RETURN_AIR, functionCode: FUNCTION_CODE.RETURN_AIR },
  { stateCode: STATE_CODE.COREBODYSTATUS, functionCode: FUNCTION_CODE.COREBODYSTATUS },
  { stateCode: STATE_CODE.WETFILMSTATUS, functionCode: FUNCTION_CODE.WETFILMSTATUS },
];

const CORE_BODY_DESC = `室外新风与室内排风的热量交换通道，用于回收室内排风的热量，避免新风温度过高或过低，${
  isFreshairsystemCentral ? '同时降低新风机能耗' : '同时降低空调的能耗'
}。`;
const WET_FILM_DESC = '中央加湿器的蒸发滤网，用于增大水与空气的接触面积，实现快速加湿。';
const EFFICIENT_FILTER_DESC = '过滤 PM2.5、花粉、霉菌孢子、部分细菌等微小污染物。';
const RETURN_AIR_FILTER_DESC = '过滤空气中灰尘、毛发、纤维碎屑等大颗粒杂质，保护芯体。';

// 通用滤网方案：按顺序展示，仅展示设备实际支持的项
export const COMMON_FILTER_LIST = [
  { name: '初效滤网', code: STATE_CODE.FILTER_STATUS },
  { name: '新风侧初效滤网', code: STATE_CODE.VENTILATIONFILTERSTATUS },
  {
    name: '新风侧高效滤网',
    code: STATE_CODE.EFFICIENTVENTILATIONFILTERSTATUS,
    desc: EFFICIENT_FILTER_DESC,
  },
  {
    name: '回风侧初效滤网',
    code: STATE_CODE.RETURN_AIR,
    desc: RETURN_AIR_FILTER_DESC,
  },
  { name: '芯体', code: STATE_CODE.COREBODYSTATUS, desc: CORE_BODY_DESC },
  { name: '湿膜', code: STATE_CODE.WETFILMSTATUS, desc: WET_FILM_DESC },
];

// 彩屏线控器滤网方案：保留原有名称
export const COLOR_SCREEN_FILTER_LIST = [
  { name: '初效滤网', code: STATE_CODE.FILTER_STATUS },
  { name: '湿膜更换', code: STATE_CODE.WETFILMSTATUS, desc: WET_FILM_DESC },
  { name: '活性炭滤网', code: STATE_CODE.COREBODYSTATUS, desc: CORE_BODY_DESC },
  {
    name: '新风侧PM2.5滤网',
    code: STATE_CODE.EFFICIENTVENTILATIONFILTERSTATUS,
    desc: EFFICIENT_FILTER_DESC,
  },
  {
    name: '回风侧PM2.5滤网',
    code: STATE_CODE.RETURN_AIR,
    desc: RETURN_AIR_FILTER_DESC,
  },
];

// 是否是彩屏线控器：品类 + 产品型号同时匹配
export const isColorScreenWireController =
  categoryCode === CATEGORYCODE.MULTIACWIRECONTROLLER && productCode === PRODUCTCODE.YCWA17NCWQ;
