import TemperatureSlider from '@/components/fiveDimensional/TemperatureSlider';
import WindSpeed from '@/components/fiveDimensional/WindSpeed';
import HumiditySlider from '@/components/fiveDimensional/HumiditySlider';
import { FUNCTION_CODE } from '@/constants/functionCode';
import UpDownWind from '@/components/windDirection/UpDownWind.vue';
import LeftRightWind from '@/components/windDirection/LeftRightWind.vue';
import Humidification from '@/components/fiveDimensional/Humidification.vue';
import { isBooleanAttribute } from '@/hooks/useDeviceFunctionView/utils';
// 开关功能
import SwitchFunctionComponent from '@/components/windDirection/SwitchFunctionComponent.vue';
// 新风
import VentilationWindSwitch from '@/components/fiveDimensional/VentilationWindSwitch.vue';
import { hasAutoWetRegular } from '@/hooks/useFiveDimensional';

// 对应FUNCTION_COMPONENTS_RELATIONSHIP的HumiditySlider
export const HUMIDITYSLIDER_LIST = [FUNCTION_CODE.HUMIDITY_CONTROL, FUNCTION_CODE.HUMIDITY_CONTROL_READONLY];

// 湿度组件对应的functionCode列表：Humidification、HumiditySlider
export const HUMIDITYSLIDER_COMPONENT_LIST = [...HUMIDITYSLIDER_LIST, FUNCTION_CODE.HUMIDIFICATIONSWITCH];
// 对应FUNCTION_COMPONENTS_RELATIONSHIP的TemperatureSlider
export const TEMP_COMPONENT_LIST = [
  FUNCTION_CODE.TEMPERATURECONTROL_MODES_2,
  FUNCTION_CODE.TEMPERATURECONTROL_MODES_WATER,
  FUNCTION_CODE.TEMPERATURECONTROL_MODES,
  FUNCTION_CODE.TEMPERATURECONTROL,
  FUNCTION_CODE.TEMPERATURECONTROL_READONLY,
];
// 编排数据function与组件对应关系
export const FUNCTION_COMPONENTS_RELATIONSHIP = {
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES_2]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES_WATER]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL_READONLY]: TemperatureSlider,
  [FUNCTION_CODE.WINDSPEED]: WindSpeed,
  [FUNCTION_CODE.WINDSPEED_READONLY]: WindSpeed,
  [FUNCTION_CODE.HUMIDITY_CONTROL]: HumiditySlider,
  [FUNCTION_CODE.HUMIDITY_CONTROL_READONLY]: HumiditySlider,
  [FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION]: HumiditySlider,
  [FUNCTION_CODE.LEFTRIGHTWINDANGLE_HITACHI1]: LeftRightWind,
  [FUNCTION_CODE.LEFTRIGHTWINDANGLE_HITACHI2]: LeftRightWind,
  [FUNCTION_CODE.UPDOWNWIND_HITACHI1]: UpDownWind,
  [FUNCTION_CODE.UPDOWNWIND_HITACHI2]: UpDownWind,
  [FUNCTION_CODE.UPDOWNWIND_HITACHI3]: UpDownWind,
  // 独立风向控制
  [FUNCTION_CODE.UPDOWNWINDANGLE_HITACHI1_INDEPENDENT]: UpDownWind,
  [FUNCTION_CODE.UPDOWNWINDANGLE_HITACHI2_INDEPENDENT]: UpDownWind,
  [FUNCTION_CODE.UPDOWNWINDANGLE_HITACHI3_INDEPENDENT]: UpDownWind,
  [FUNCTION_CODE.LEFTRIGHTWINDANGLE_HITACHI1_INDEPENDENT]: LeftRightWind,
  [FUNCTION_CODE.LEFTRIGHTWINDANGLE_HITACHI2_INDEPENDENT]: LeftRightWind,
  [FUNCTION_CODE.LEFTRIGHTWINDANGLE_HITACHI3_INDEPENDENT]: LeftRightWind,
  [FUNCTION_CODE.HUMIDIFICATIONSWITCH]: Humidification,
  // AI场景
  // 烘房除醛
  // 新风
  [FUNCTION_CODE.VentilationWindSwitch]: VentilationWindSwitch,
};

export function matchFunctionAndComponent(tile, attribute = {}) {
  const isBooleanType = attribute ? isBooleanAttribute(attribute) : false;
  const modelFunction = tile?.actionInfo?.modelFunction;
  // 是否是湿度控制modelFunction
  const isSetSetHumidity = [FUNCTION_CODE.HUMIDITY_CONTROL].includes(tile?.actionInfo?.modelFunction);
  // 如果存在智慧调湿
  const resultModelFunction =
    isSetSetHumidity && hasAutoWetRegular(modelFunction) ? FUNCTION_CODE.HUMIDIFICATIONSWITCH : modelFunction;
  if (FUNCTION_COMPONENTS_RELATIONSHIP[resultModelFunction]) {
    return {
      functionComponent: FUNCTION_COMPONENTS_RELATIONSHIP[resultModelFunction],
      ...tile,
      resultModelFunction: resultModelFunction,
    };
  } else if (isBooleanType) {
    return {
      functionComponent: SwitchFunctionComponent,
      ...tile,
      resultModelFunction: resultModelFunction,
    };
  }
  return {};
}
