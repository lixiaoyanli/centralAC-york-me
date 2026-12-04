import {
  useGetFunctionViewDetail,
  useGetMultiFunctionViewDetail,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { throttle as $LoThrottle } from 'lodash-es';
import { watch, ref } from 'vue';
import { STATE_CODE, FUNCTION_CODE } from '@/constants/functionCode';
import { getModesFunctionsFun } from '@/api/aiot';

// 上下风对应选项
const WindModeSpeedCache = {};
// 使用节流，防止多次同时调用
const getModesFunctions = $LoThrottle(
  ({ modeCode = '', modelFunction = '', statecode }) => {
    if (WindModeSpeedCache[modeCode]?.finished) {
      return Promise.resolve(WindModeSpeedCache[modeCode]);
    }
    return getModesFunctionsFun([modeCode])
      .then(({ data }) => {
        if (data?.payload?.status === 'SUCCESS') {
          const functions = data?.payload?.modes?.[0]?.functions || [];
          const fun = functions.find((func) => func.code === modelFunction);
          const value = fun?.attributes?.find((item) => item.code === statecode)?.value;
          WindModeSpeedCache[modeCode] = {
            finished: !!value?.length,
            value,
          };
          return WindModeSpeedCache[modeCode];
        }
        return;
      })
      .catch((e) => {
        WindModeSpeedCache[modeCode] = {
          finished: false,
          value: [],
        };
        console.log(e);
        return;
      });
  },
  200,
  {
    leading: true,
    trailing: false,
  },
);

export default function useSetWindSpeed(statecode = STATE_CODE.WIND_SPEED, modelFunction) {
  const {
    supported,
    status,
    functionView,
    options: initOptions,
    ...props
  } = useGetFunctionViewDetail(statecode, modelFunction);
  // 模式
  const { currentOption } = useGetFunctionViewDetail(STATE_CODE.MODES, FUNCTION_CODE.MODES);
  // 获取产品的模式关联功能的详细参数配置
  const options = ref(initOptions?.value || []);
  watch(
    () => currentOption?.value?.code,
    (val) => {
      getModesFunctions({
        modeCode: val,
        modelFunction,
        statecode,
        defaultOptions: initOptions?.value,
      })
        .then((resp) => {
          if (resp && resp?.value?.length) {
            options.value = resp?.value;
            return;
          }
          throw resp;
        })
        .catch(() => {
          options.value = initOptions?.value;
        });
    },
    { immediate: true },
  );

  return {
    supported,
    status,
    functionView,
    ...props,
    options,
  };
}

/**
 * 无极风速调节独立 hook
 * 使用 connector.device.function.WindSpeed.Stepless 功能视图
 * 下发指令：connector.device.command.SetWindSpeed.Stepless
 * windSpeed 属性范围 [1, 100]
 */
export function useSetSteplessWindSpeed(functionCode = FUNCTION_CODE.WIND_SPEED_STEPLESS) {
  const {
    hasAutoWind: hasAutoWindStepless,
    autoWind: autoWindValue,
    hasWindSpeed: hasWindSpeedStepless,
    windSpeed: windSpeedValue,
    changeStatusThro,
    changeStatusTemp,
  } = useGetMultiFunctionViewDetail(functionCode);
  const { statusInfo: windSpeedInfo, actionsSupported } = useGetFunctionViewDetail(
    STATE_CODE.WIND_SPEED_STEPLESS,
    functionCode,
  );
  return {
    hasAutoWind: hasAutoWindStepless,
    autoWind: autoWindValue,
    hasWindSpeed: hasWindSpeedStepless,
    windSpeed: windSpeedValue,
    changeStatusThro,
    changeStatusTemp,
    windSpeedInfo,
    actionsSupported,
  };
}
