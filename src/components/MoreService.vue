<template>
  <div v-offlineIntercept="!store.getters.onlineStatus || store.getters.defaultStatus" v-if="allFunctionList.length">
    <div class="ai-scene-title">
      <JHKColumnTitle title="AI场景" />
    </div>
    <component
      v-for="(AiCard, index) in allFunctionList"
      :key="index"
      :is="AiCard.functionComponent"
      :info="AiCard.showInfo"
    />
  </div>
</template>
<script setup>
import { JHKColumnTitle } from '@/components/jhkui';
import { useStore } from '@/hooks/vueApi.js';
import vOfflineIntercept from '@/directives/offlineIntercept.js';
import deviceFunctionAndComponents from '@/hooks/deviceFunctionAndComponents';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
import { CATEGORY_CODE } from '@/constants/commonConstants';
import useSetTemperature from '@/hooks/useFiveDimensional/useSetTemperature';
import { computed } from 'vue';
import { VENTILATIONWINDSWITCH_FAULT } from '@/constants/constants';

const store = useStore();

const props = defineProps({
  columnInfo: {
    type: Object,
    default: null,
  },
});

// 是否是固定模式
const isReadOnly = !findFunctionView(store.state.deviceFunctions, FUNCTION_CODE.MODES);
// 是否是风速固定
const isWindReadOnly = findFunctionView(store.state.deviceFunctions, FUNCTION_CODE.WINDSPEED_READONLY);
// 是否是温度固定
const isTempReadOnly = findFunctionView(store.state.deviceFunctions, FUNCTION_CODE.TEMPERATURECONTROL_READONLY);
const modeFunctionCode = isReadOnly ? FUNCTION_CODE.MODES_READONLY : FUNCTION_CODE.MODES;

// 是否是固定模式、温度、风速
const isNotReadOnly = !isReadOnly && !isTempReadOnly && !isWindReadOnly;
const { options } = useGetFunctionViewDetail('workMode', modeFunctionCode);
const HEAT_CODE = '4';
const MIN_TEMP = 32;
const { statusInfo, supported } = useSetTemperature(
  'setTemperature',
  FUNCTION_CODE.TEMPERATURECONTROL_MODES_2,
  HEAT_CODE,
);
const { statusInfo: statusInfo2, supported: supported2 } = useSetTemperature(
  'setTemperature',
  FUNCTION_CODE.TEMPERATURECONTROL_MODES,
  HEAT_CODE,
);

// 烘房除醛开启时设置温度为制热32，温度范围是否在制热温度范围内
const isWithinTheTempRange = computed(() => {
  let max = 0;
  let min = 0;
  if (supported?.value) {
    min = statusInfo?.value?.min;
    max = statusInfo?.value?.max;
  }
  if (supported2?.value) {
    min = statusInfo2?.value?.min;
    max = statusInfo2?.value?.max;
  }
  return min <= MIN_TEMP && max >= MIN_TEMP;
});
// 新风
const { supported: ventilationWindSwitchSupported } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONWINDSWITCH,
  FUNCTION_CODE.VentilationWindSwitch,
);
// 新风故障
const { status: ventilationFaultStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFAULT,
  FUNCTION_CODE.VENTILATIONFAULT,
);

const isFualt = computed(() => {
  return ventilationFaultStatus?.value === VENTILATIONWINDSWITCH_FAULT;
});

// 是否支持制热
const isSupportHeat = !!options?.value?.find((item) => item.value === HEAT_CODE);
const tiles = deviceFunctionAndComponents(props.columnInfo?.tiles || []);
const allFunctionList = computed(() => {
  return tiles.filter((item) => {
    if (!item.functionComponent) {
      return false;
    }

    // 如果是烘房除醛
    if (item.actionInfo?.modelFunction === FUNCTION_CODE.DRYROOMCLEARMETHANAL) {
      /**
       * 1、新风机不展示
       * 2、且有支持制热功能的中央空调（包括室温控制器、空调控制器）：isSupportHeat
       * 3、非 择模式固定、温度固定、风速固定：isReadOnly、isTempReadOnly、isWindReadOnly
       * 4、温度范围是否在制热温度范围内：isWithinTheTempRange
       * 新风室内机：
       * 1、支持新风
       * 2、非故障
       */
      // 1,2,3,4
      const isShow =
        item.categoryCode !== CATEGORY_CODE.FRESHAIRSYSTEM &&
        isSupportHeat &&
        isNotReadOnly &&
        isWithinTheTempRange.value;
      // 新风室内机：1,2
      const isVentilationSwitchSupported = ventilationWindSwitchSupported?.value && !isFualt.value;
      return isShow || isVentilationSwitchSupported;
    }
    return true;
  });
});
</script>
<style lang="less" scoped>
.ai-scene-title {
  margin-left: 7px;
  margin-top: -9px;

  /deep/.jhk-column-title {
    padding-bottom: 0 !important;
  }
}
</style>
