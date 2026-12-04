import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { parseRange } from '@/hooks/useDeviceFunctionView/useRangeAttribute';
import { find as $LoFind, forEach as $LoForEach } from 'lodash-es';
import { computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import store from '@/store';
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import { TEMPERATURECONTROLMODE_TYPE } from '@/constants/constants.js';

// 所有定暖的code，每次新型号存在地暖需要添加 ！！！
export const FLOORHEATING_LIST = ['FloorHeating', 'UnderfloorHeating'];
const SETTEMPERATURE_CODE = 'setTemperature';
const SETTEMPERATURE_CODE_LIST = {
  // 制冷
  Cold: 'setTemperatureCold',
  // 制热
  Heat: 'setTemperatureHeat',
  // 自动
  Auto: 'setTemperatureAuto',
  // 送风
  Wind: 'setTemperatureWind',
  // 除湿
  Dehumidification: 'setTemperatureDehumidification',
  // 地暖
  UnderfloorHeating: 'setTemperatureUnderfloorHeating',
  // 生活热水
  HotWater: 'setTemperatureHotWater',
  // 地暖+生活热水
  FloorHeatingHotWater: 'setTemperatureUnderfloorHeating',
  // 场景设置
  SetTemperatureScene: 'setTemperatureScene',
  // 25-迭代八
  // 智慧调湿
  AutolletRegular: 'setTemperature',
  // 凉爽新风
  CoolFreshAir: 'setTemperature',
  // 温暖新风
  WarmFreshAir: 'setTemperature',
};
export const MODE_VALUE = {
  // 自动
  Auto: 0,
  // 制冷
  Cold: 1,
  // 除湿
  Dehumidification: 2,
  // 自动除湿
  AutoDehumidification: 5,
  Dehumidification2: 6,
  Dehumidification3: 7,
  // 送风
  Wind: 3,
  // 制热
  Heat: 4,
  // 地暖
  FloorHeating: 16,
  // 除湿+地暖
  FloorHeatingAndDehumidification: 17,
  // 制热+地暖
  FloorHeatingAndHeat: 18,
  // 净化
  Purification: 19,
  // 25-迭代八
  // 智慧调湿
  AutolletRegular: 20,
  // 凉爽新风
  CoolFreshAir: 21,
  // 温暖新风
  WarmFreshAir: 22,
  // 生活热水
  HotWater: 7,
  // 地暖+生活热水
  FloorHeatingHotWater: 8,
  // 水热中心-地暖
  FloorHeatingWater: 6,
};
export let MODES_SETTEMPERATURE_ATTRIBUTE = {
  // 自动
  [MODE_VALUE.Auto]: SETTEMPERATURE_CODE_LIST.Auto,
  // 制冷
  [MODE_VALUE.Cold]: SETTEMPERATURE_CODE_LIST.Cold,
  // 除湿
  [MODE_VALUE.Dehumidification]: SETTEMPERATURE_CODE_LIST.Cold,
  // 自动除湿
  [MODE_VALUE.AutoDehumidification]: SETTEMPERATURE_CODE_LIST.Cold,
  // 干爽除湿
  [MODE_VALUE.Dehumidification2]: SETTEMPERATURE_CODE_LIST.Cold,
  // 强力除湿
  [MODE_VALUE.Dehumidification3]: SETTEMPERATURE_CODE_LIST.Cold,
  // 送风
  [MODE_VALUE.Wind]: SETTEMPERATURE_CODE_LIST.Cold,
  // 制热
  [MODE_VALUE.Heat]: SETTEMPERATURE_CODE_LIST.Heat,
  // 地暖
  [MODE_VALUE.FloorHeating]: SETTEMPERATURE_CODE_LIST.Heat,
  // 除湿+地暖
  [MODE_VALUE.FloorHeatingAndDehumidification]: SETTEMPERATURE_CODE_LIST.Heat,
  // 制热+地暖
  [MODE_VALUE.FloorHeatingAndHeat]: SETTEMPERATURE_CODE_LIST.Heat,
  // 净化
  [MODE_VALUE.Purification]: SETTEMPERATURE_CODE_LIST.Heat,
  // 25-迭代八
  // 智慧调湿
  [MODE_VALUE.AutolletRegular]: SETTEMPERATURE_CODE_LIST.AutolletRegular,
  // 凉爽新风
  [MODE_VALUE.CoolFreshAir]: SETTEMPERATURE_CODE_LIST.CoolFreshAir,
  // 温暖新风
  [MODE_VALUE.WarmFreshAir]: SETTEMPERATURE_CODE_LIST.WarmFreshAir,
  // 生活热水
  [MODE_VALUE.HotWater]: SETTEMPERATURE_CODE_LIST.HotWater,
  // 地暖+生活热水
  [MODE_VALUE.FloorHeatingHotWater]: SETTEMPERATURE_CODE_LIST.FloorHeatingHotWater,
  // 水热中心-地暖
  [MODE_VALUE.FloorHeatingWater]: SETTEMPERATURE_CODE_LIST.UnderfloorHeating,
};
// 户水wifi线控器的 MODE_VALUE
export const WATER_MODE_VALUE = {
  // 制冷
  Cold: 1,
  // 制热
  Heat: 2,
  // 地暖
  UnderfloorHeating: 3,
  // 送风
  Wind: 4,
  // 除湿
  Dehumidification: 5,
  // 制热+地暖
  FloorHeating: 6,
  // 生活热水
  HotWater: 7,
  // 地暖+生活热水
  FloorHeatingHotWater: 8,
};
// 所有 categoryCode 对应，需要重置的 MODES_SETTEMPERATURE_ATTRIBUTE
const ALL_MODES_SETTEMPERATURE_ATTRIBUTE = {};
// 重置 MODES_SETTEMPERATURE_ATTRIBUTE
const resetModeSetTemperatureAttribute = (categoryCode) => {
  const attribute = ALL_MODES_SETTEMPERATURE_ATTRIBUTE?.[categoryCode];
  if (attribute) {
    MODES_SETTEMPERATURE_ATTRIBUTE = [];
    $LoForEach(attribute, (value, key) => {
      MODES_SETTEMPERATURE_ATTRIBUTE[key] = value;
    });
  }
};

const isNumberAndNotUndefined = (...args) => {
  // 每个参数都存在，排除字符串和undefined
  return args.every((i) => Math.abs(+i) >= 0);
};

// 自动水温被选中时的状态值
const AUTO_TEMP_SELECTED_VALUE = '1';
// 获取温度范围，处理自动水温的推荐温度+-8，和[B1, B2]的范围交集
const getTemperatureRange = ({ defaultRange, lowOtcSetTemp, highOtcSetTemp, autoWaterTempSwitch }) => {
  // 下限、上限存在，并且不相同
  const hasOtcSetTemp = isNumberAndNotUndefined(lowOtcSetTemp, highOtcSetTemp) && lowOtcSetTemp !== highOtcSetTemp;
  // 需要处理的温度范围: 符合的categoryCode和模式，附加功能：自动水温
  if (autoWaterTempSwitch === AUTO_TEMP_SELECTED_VALUE && hasOtcSetTemp) {
    return `[${lowOtcSetTemp},${highOtcSetTemp}]`;
  }
  return defaultRange;
};

// 获取模式
const getModeValue = (mode) => {
  // 模式状态
  const { supported: workModeSupported, status: workModeControlValue } = useGetFunctionViewDetail(
    'workMode',
    'connector.device.function.Modes',
  );
  const { supported: workModeReadOnlySupported, status: workModeReadOnlyValue } = useGetFunctionViewDetail(
    'workMode',
    FUNCTION_CODE.MODES_READONLY,
  );
  const wordMode = computed(() => {
    if (mode) {
      return mode;
    }
    if (workModeSupported?.value) {
      return workModeControlValue?.value;
    } else if (workModeReadOnlySupported?.value) {
      return workModeReadOnlyValue?.value;
    }
    return '';
  });
  return wordMode;
};

// mode: 获取固定模式温度范围
export default function useSetTemperature(statecode = 'setTemperature', modelFunction, mode) {
  const wordMode = getModeValue(mode);
  const {
    supported,
    status,
    statusInfo,
    changeStatus,
    changeStatusThro,
    changeStatusTemp,
    changeStatusDebounce,
    actionsSupported,
    functionView,
  } = useGetFunctionViewDetail(statecode, modelFunction);
  const categoryCode = computed(() => store.state?.deviceInfo?.categoryCode);
  resetModeSetTemperatureAttribute(categoryCode.value);
  // 自动水温
  const { autoWaterTempSwitch, highOtcSetTemp, lowOtcSetTemp } = useDeviceFunctionView(FUNCTION_CODE.AUTOWATERTEMP);
  // 场景设置,区分场景, 室温控制、智能控制，为场景下的温度范围
  const { status: temperatureControlMode } = useGetFunctionViewDetail(
    STATE_CODE.TEMPERATURECONTROLMODE,
    FUNCTION_CODE.TEMPERATURECONTROLMODE,
  );
  const showWindRule = computed(() => {
    return [
      TEMPERATURECONTROLMODE_TYPE.intelligentControl,
      TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl,
    ].includes(temperatureControlMode?.value);
  });

  // 根据模式动态匹配attribute
  const attribute = computed(() => {
    let findRule = null;
    if (showWindRule.value) {
      findRule = $LoFind(functionView?.attributes, {
        code: SETTEMPERATURE_CODE_LIST.SetTemperatureScene,
      });
    }
    // 如果不是 室温控制、智能控制，或者不存在则使用默认规则
    if (!showWindRule.value || !findRule) {
      findRule = $LoFind(functionView?.attributes, {
        code: MODES_SETTEMPERATURE_ATTRIBUTE?.[wordMode?.value],
      });
    }

    if (findRule) {
      return findRule;
    }
    return $LoFind(functionView?.attributes, {
      code: SETTEMPERATURE_CODE,
    });
  });

  const statusInfoAfter = computed(() => {
    const { type, suffix, value, step: stepOrigin } = attribute.value || {};
    const tempParams = {
      autoWaterTempSwitch: autoWaterTempSwitch?.state?.status?.value,
      defaultRange: value,
      lowOtcSetTemp: lowOtcSetTemp?.state?.status?.value,
      highOtcSetTemp: highOtcSetTemp?.state?.status?.value,
    };
    const range = getTemperatureRange(tempParams);
    const { max, min, step, demicalLength } = parseRange(range, type, stepOrigin);
    return {
      value: statusInfo?.value?.value,
      unit: suffix || '',
      max: max,
      min: min,
      step: step,
      demicalLength,
      wordMode: wordMode.value,
    };
  });
  // 根据模式动态匹配command attribute
  const commandAttribute = computed(() => {
    if (showWindRule.value) {
      return SETTEMPERATURE_CODE_LIST.SetTemperatureScene;
    }
    return MODES_SETTEMPERATURE_ATTRIBUTE[wordMode.value] || SETTEMPERATURE_CODE;
  });

  const changeStatusAfter = (value) => {
    return changeStatus(value, commandAttribute.value);
  };
  const changeStatusThroAfter = (value, params = {}) => {
    return changeStatusThro(value, commandAttribute.value, params);
  };
  const changeStatusTempAfter = (value, params) => {
    return changeStatusTemp(value, commandAttribute.value, params);
  };
  const changeStatusDebounceAfter = (value, params = {}) => {
    return changeStatusDebounce(value, commandAttribute.value, params);
  };

  return {
    supported,
    status,
    statusInfo: statusInfoAfter,
    changeStatus: changeStatusAfter,
    changeStatusThro: changeStatusThroAfter,
    changeStatusTemp: changeStatusTempAfter,
    changeStatusDebounce: changeStatusDebounceAfter,
    actionsSupported,
    functionView,
  };
}
