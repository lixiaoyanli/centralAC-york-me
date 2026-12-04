import {
  STATE_CODE,
  FUNCTION_CODE,
  FUNCTION_STATE_RELATIONSHIP,
  TEMPERATURECONTROL_FUNCTION_LIST,
  MODECODES,
  WIND_SPEED_MODE_VALUES,
} from '@/constants/functionCode';
import {
  useGetFunctionViewDetail,
  useGetMultiFunctionViewDetail,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { find as $LoFind } from 'lodash-es';
import { computed } from 'vue';
import store from '@/store';
import useSetTemperature from '@/hooks/useFiveDimensional/useSetTemperature';
import useSetWindSpeed from '@/hooks/useFiveDimensional/useSetWindSpeed';

function handleMultiFunction(modelFunction) {
  if (modelFunction === FUNCTION_CODE.WINDSPEED || modelFunction === FUNCTION_CODE.WINDSPEED_READONLY) {
    const {
      hasAutoWind,
      autoWind: autoWindValue,
      hasWindSpeed,
      windSpeed: windSpeedValue,
    } = useGetMultiFunctionViewDetail(modelFunction);

    // 无极风速状态（独立功能视图）
    const {
      hasAutoWind: hasAutoWindStepless,
      autoWind: autoWindSteplessValue,
      hasWindSpeed: hasWindSpeedStepless,
      windSpeed: windSpeedSteplessValue,
    } = useGetMultiFunctionViewDetail(FUNCTION_CODE.WIND_SPEED_STEPLESS);

    const { options: windspeedOptions } = useSetWindSpeed('windSpeed', modelFunction);

    const { status: windSpeedModeStatus } = useGetFunctionViewDetail(
      STATE_CODE.WIND_SPEED_MODE,
      FUNCTION_CODE.WIND_SPEED_MODE,
    );
    // 无极模式→'Stepless'，其他（包括未配置）→'Polar'（居中默认有极）
    // 兼容状态值可能是 value("0") 或 code("Stepless") 两种格式
    // 使用 computed 确保模式切换后 flag 动态更新
    const flag = computed(() =>
      windSpeedModeStatus?.value === WIND_SPEED_MODE_VALUES.STEPLESS ? 'Stepless' : 'Polar',
    );

    // 根据当前模式动态选择对应的风速值（解包内层 ref，对消费者透明）
    const statusValue = computed(() =>
      flag.value === 'Stepless' ? windSpeedSteplessValue?.value : windSpeedValue?.value,
    );
    // 根据当前模式动态选择对应的自动风状态（解包内层 ref，对消费者透明）
    const cardAutoWindValue = computed(() =>
      flag.value === 'Stepless' ? autoWindSteplessValue?.value : autoWindValue?.value,
    );

    // 仅当当前模式对应的功能视图实际存在时才渲染 tab：
    // 无极模式 → 需要 WIND_SPEED_STEPLESS 功能视图；有极模式 → 需要 WINDSPEED 功能视图
    if (flag.value === 'Stepless' ? hasWindSpeedStepless : hasWindSpeed) {
      return {
        stateCode: flag.value === 'Stepless' ? STATE_CODE.WIND_SPEED_STEPLESS : STATE_CODE.WIND_SPEED,
        status: statusValue,
        statusInfo: '',
        currentOption: '',
        windSpeedOptions: windspeedOptions,
        hasSwitchValue: false,
        switchValue: '',
        hasAutoWind: flag.value === 'Stepless' ? hasAutoWindStepless : hasAutoWind,
        autoWindValue: cardAutoWindValue,
        flag,
        // 风速调控方式原始值，供下游设置页/弹窗直接使用
        windSpeedMode: windSpeedModeStatus?.value,
      };
    }
  }
}
// 设定湿度，存在设定湿度功能视图且存在除湿相关模式时展示
// 支持：自动除湿（AutoDehumidification / 四季除湿）、温湿双控（FloorHeatingAndDehumidification）
// 湿度控制-加湿：只要存在功能视图即可展示
function hasHumidityControl(modelFunction) {
  const deviceFunctions = store.state.deviceFunctions;
  const hasSetHumidity = $LoFind(deviceFunctions?.functions, {
    code: modelFunction,
  });

  // 如果存在湿度控制-加湿功能视图，也返回 true
  const hasHumidification = $LoFind(deviceFunctions?.functions, {
    code: FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION,
  });
  if (hasHumidification) {
    return true;
  }

  const hasDehumidificationMode = $LoFind(deviceFunctions?.functions, (item) => {
    if (item.code === FUNCTION_CODE.MODES || item.code === FUNCTION_CODE.MODES_READONLY) {
      const attributeValues =
        $LoFind(item?.attributes, {
          code: 'modes',
        })?.value ?? [];
      return $LoFind(attributeValues, (item) =>
        [MODECODES.AUTODEHUMIDIFICATION, MODECODES.COMFORTABLE, MODECODES.ALLTIMEDEHUMIDIFICATION].includes(item.code),
      );
    }
    return;
  });
  return hasSetHumidity && hasDehumidificationMode;
}

export const hasAutoWetRegular = (modelFunction = FUNCTION_CODE.HUMIDITY_CONTROL) => {
  const deviceFunctions = store.state.deviceFunctions;
  const hasSetHumidity = $LoFind(deviceFunctions?.functions, {
    code: modelFunction,
  });
  // 是否存在智慧调湿
  const hasAutoWetRegular = $LoFind(deviceFunctions?.functions, (item) => {
    if (item.code === FUNCTION_CODE.MODES || item.code === FUNCTION_CODE.MODES_READONLY) {
      const attributeValues =
        $LoFind(item?.attributes, {
          code: 'modes',
        })?.value ?? [];

      return $LoFind(attributeValues, {
        code: MODECODES.AUTOWETREGULAR,
      });
    }
    return;
  });
  return hasSetHumidity && hasAutoWetRegular;
};
export default function useFiveDimensionalTiles(tiles) {
  return tiles
    .map((item) => {
      const modelFunction = item.actionInfo?.modelFunction;
      const stateCode = FUNCTION_STATE_RELATIONSHIP[modelFunction] || '';
      if (!stateCode || !modelFunction) {
        return null;
      }

      // 设定湿度判断
      if (
        (modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL ||
          modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL_READONLY) &&
        !hasHumidityControl(modelFunction) &&
        // 不存在智慧调湿
        !hasAutoWetRegular(modelFunction)
      ) {
        return null;
      }

      if (modelFunction === FUNCTION_CODE.WINDSPEED || modelFunction === FUNCTION_CODE.WINDSPEED_READONLY) {
        const modeCurrentStatus = handleMultiFunction(modelFunction);
        if (modeCurrentStatus) {
          return {
            ...item,
            currentStatus: modeCurrentStatus,
          };
        }
        return null;
      }

      let functionInfo;
      // 设定温度判断
      if (TEMPERATURECONTROL_FUNCTION_LIST.includes(modelFunction)) {
        functionInfo = useSetTemperature(stateCode, modelFunction);
      } else if (modelFunction === FUNCTION_CODE.HUMIDIFICATIONSWITCH || hasAutoWetRegular(modelFunction)) {
        functionInfo = useGetFunctionViewDetail(STATE_CODE.HUMIDITY_CONTROL, FUNCTION_CODE.HUMIDITY_CONTROL);
      } else {
        functionInfo = useGetFunctionViewDetail(stateCode, modelFunction);
      }

      const { status, statusInfo, currentOption } = functionInfo;

      const currentStatus = {
        stateCode,
        status: status,
        statusInfo: statusInfo,
        currentOption: currentOption || '',
      };
      return {
        ...item,
        currentStatus,
      };
    })
    .filter((_) => _);
  // return tilesMap;
}
