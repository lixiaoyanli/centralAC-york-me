import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { STATE_CODE, FUNCTION_CODE, MODEVALUES } from '@/constants/functionCode';
import { JHKToast } from '@/components/jhkui';
import { computed } from 'vue';
import { useStore } from '@/hooks/vueApi';
import { hasAutoWetRegular } from '@/hooks/useFiveDimensional';

export const useWorkModeOperate = () => {
  const store = useStore();
  // 模式
  const { status, currentOption } = useGetFunctionViewDetail(STATE_CODE.MODES, FUNCTION_CODE.MODES);

  // 附加功能-加湿
  const { supported, status: humidificationSwitch } = useGetFunctionViewDetail(
    STATE_CODE.HUMIDIFICATIONSWITCH,
    FUNCTION_CODE.HUMIDIFICATIONSWITCH,
  );
  const humidificationSwitchSupported = computed(() => {
    return supported?.value || hasAutoWetRegular();
  });
  // 加湿中
  const { status: humidifyingStatus } = useGetFunctionViewDetail(
    STATE_CODE.HUMIDIFYINGSTATUS,
    FUNCTION_CODE.HUMIDIFYINGSTATUS,
  );

  // 节能新风、智慧调湿 不支持温度调节
  const setTemperatureSupported = computed(() => {
    return ![MODEVALUES.SavingPowerAndFreshAir, MODEVALUES.AutolletRegular].includes(status?.value);
  });

  // 不开启加湿也支持湿度，智慧调湿
  const setHumiditySupported = computed(() => {
    return [MODEVALUES.AutolletRegular].includes(status?.value);
  });

  const checkModeTemp = (modelFunction = FUNCTION_CODE.TEMPERATURECONTROL_MODES) => {
    // 非模式控制，直接返回false
    if (modelFunction !== FUNCTION_CODE.TEMPERATURECONTROL_MODES) {
      return false;
    }
    if (!setTemperatureSupported.value) {
      JHKToast({
        brandTheme: 'york',
        message: `${currentOption?.value?.name}模式不支持设定温度`,
      });
      return true;
    }
    return false;
  };
  const isCardCheck = (modelFunction) => {
    // 如果不是湿度控制直接跳过
    const isNoHumidityControl = ![
      FUNCTION_CODE.HUMIDIFICATIONSWITCH,
      FUNCTION_CODE.HUMIDITY_CONTROL,
      FUNCTION_CODE.HUMIDITY_CONTROL_READONLY,
    ].includes(modelFunction);
    if (isNoHumidityControl) {
      return true;
    }
    // 如果支持智慧调湿，则转化为加湿开关判断
    const resultModelFunction = hasAutoWetRegular() ? FUNCTION_CODE.HUMIDIFICATIONSWITCH : modelFunction;
    return resultModelFunction !== FUNCTION_CODE.HUMIDIFICATIONSWITCH;
  };

  const checkModeHumidity = (modelFunction = FUNCTION_CODE.HUMIDIFICATIONSWITCH) => {
    // 非模式控制，直接返回false
    if (isCardCheck(modelFunction) || !humidificationSwitchSupported?.value) {
      return false;
    }

    // 智慧调湿、加湿开启, 关机状态不显示toast
    if (setHumiditySupported.value || +humidificationSwitch?.value || !store.getters.powerOnOff) {
      return false;
    }

    // 加湿支持则显示未开启提示，否则显示模式不支持提示
    JHKToast({
      brandTheme: 'york',
      message: supported?.value ? '未开启加湿功能，无法调节湿度' : `${currentOption?.value?.name}模式不支持设定湿度`,
    });
    return true;
  };

  const canOperateHumidity = computed(() => {
    if (!store.getters.powerOnOff) {
      return false;
    }
    if (setHumiditySupported.value || +humidificationSwitch?.value) {
      return true;
    }
    return false;
  });
  const humidifyingStatusText = computed(() => {
    // 智慧调湿模式下，显示“加湿中”或“除湿中”，如果集控器上报“加湿中”状态有效，则显示“加湿中”，否则显示除湿中。
    if (status?.value !== MODEVALUES.AutolletRegular) {
      return '';
    }
    if (+humidifyingStatus?.value) {
      return '加湿中';
    }
    return '';
  });

  return {
    workModeStatus: status,
    workModeCurrentOption: currentOption,
    checkModeTemp,
    setTemperatureSupported,
    setHumiditySupported,
    checkModeHumidity,
    humidifyingStatusText,
    canOperateHumidity,
    humidificationSwitchSupported,
  };
};
