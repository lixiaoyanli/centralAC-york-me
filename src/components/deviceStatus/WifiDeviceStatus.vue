<template>
  <div class="wifi-device-status" v-if="show">
    <div class="wifi-device-status-content" :class="offlineClass">
      <div class="wifi-device-status-mode">
        <div v-for="item in modeList" class="wifi-device-status-mode-item" :key="item.key">
          <img :src="item.icon" alt="" v-if="setTemperatureInfo.wordMode === item.value" />
        </div>
      </div>
      <div class="font-bold wifi-device-status-temp">
        <div class="wifi-device-status-temp-int">
          <div class="wifi-device-status-temp-int-item">
            {{ integer }}
            <div class="wifi-device-status-temp-float">.{{ decimal }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import COLD from '@/assets/images/modes/cold.png';
import HEAT from '@/assets/images/modes/heat.png';
import WIND from '@/assets/images/modes/wind.png';
import UNDERFLOORHEATING from '@/assets/images/modes/underfloorHeating.png';
import { FUNCTION_CODE, PRODUCTCODE, STATE_CODE } from '@/constants/functionCode';
import useSetTemperature from '@/hooks/useFiveDimensional/useSetTemperature';
import _global from '@/utils/global';
import { CATEGORY_CODE, WIFI_LINE_CONTROLLER, PRODUCT_CODE_TYPE } from '@/constants/commonConstants';
import { useStore } from '@/hooks/vueApi';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';

const categoryCode = _global.data.query?.categoryCode;
const productCode = _global.data.query?.productCode;
const $store = useStore();
const show = computed(() => {
  // 是否是户水 室外、非标新风线控器、科龙水温控制器
  const isWifiLineController =
    categoryCode === CATEGORY_CODE.wifi_line_controller &&
    [WIFI_LINE_CONTROLLER.EXTERNAL_MACHINE, PRODUCT_CODE_TYPE.hisenseFD01, PRODUCT_CODE_TYPE.kelonFK01].includes(
      productCode,
    );
  // 红焰水温控制器
  const isWatersystemRed =
    categoryCode === CATEGORY_CODE.watersystem_red && productCode === PRODUCTCODE.HITACHIREDWATERTEMPCONTROLLER;
  return isWifiLineController || isWatersystemRed;
});
// 开机转态
const powerOnOff = computed(() => $store.getters.powerOnOff);

const offlineClass = computed(() => {
  return {
    'offline-status': !$store.getters.onlineStatus || !powerOnOff.value,
    // 红焰的图标特殊
    'watersystem-red-status': categoryCode === CATEGORY_CODE.watersystem_red,
  };
});
const {
  supported: hasSetTemperature,
  status: setTemperatureValue,
  statusInfo: setTemperatureInfo,
} = useSetTemperature('setTemperature', FUNCTION_CODE.TEMPERATURECONTROL_MODES_2);
const { status: realTemperature } = useGetFunctionViewDetail(
  STATE_CODE.REAL_TEMPERATURE,
  FUNCTION_CODE.REAL_TEMPERATURE,
);
// 非标
const isNoNstandard = computed(() => {
  return categoryCode === CATEGORY_CODE.wifi_line_controller && productCode === PRODUCT_CODE_TYPE.hisenseFD01;
});
const temperatureVale = computed(() => {
  const decimalNumber = setTemperatureInfo?.value?.step === 0.5 || isNoNstandard.value ? 1 : 0;

  // 非标新风线控器，显示实时室内温度
  const temperatureValue = isNoNstandard.value ? realTemperature?.value : setTemperatureValue.value;
  if (hasSetTemperature?.value || isNoNstandard.value) {
    return (+temperatureValue || 0)?.toFixed(decimalNumber)?.split('.');
  }
  return [];
});
// 整数、小数
const integer = computed(() => {
  return temperatureVale.value?.[0] ?? '0';
});
const decimal = computed(() => {
  return temperatureVale.value?.[1] ?? '0';
});

const WORK_MODE_ICON = {
  // 制冷
  COLD: COLD,
  // 制热
  HEAT: HEAT,
  // 地板干燥
  UNDERFLOORHEATING: UNDERFLOORHEATING,
  // 送风
  WIND: WIND,
};
const WORK_MODE_VALUE = {
  COLD: '1',
  HEAT: '2',
  UNDERFLOORHEATING: '3',
  WIND: '4',
};
const modeList = computed(() => {
  const list = [
    { key: 'cold', icon: WORK_MODE_ICON.COLD, value: WORK_MODE_VALUE.COLD },
    { key: 'heat', icon: WORK_MODE_ICON.HEAT, value: WORK_MODE_VALUE.HEAT },
    { key: 'underfloorHeating', icon: WORK_MODE_ICON.UNDERFLOORHEATING, value: WORK_MODE_VALUE.UNDERFLOORHEATING },
  ];
  if (isNoNstandard.value) {
    // 送风替换一个位置
    list.splice(1, 1, { key: 'wind', icon: WORK_MODE_ICON.WIND, value: WORK_MODE_VALUE.WIND });
  }

  return list;
});
</script>
<style lang="less" scoped>
.wifi-device-status {
  &-content {
    position: absolute;
    width: 134.4px;
    height: 134.5px;
    left: 120.5px;
    top: 31px;
    z-index: 20;
    display: flex;
  }

  &-mode {
    width: 9px;
    margin-top: 25.5px;
    margin-left: 18px;

    &-item {
      width: 9px;
      height: 9px;
      margin-bottom: 1px;

      img {
        height: 9px;
        width: 9px;
        display: block;
      }
    }
  }
}

.wifi-device-status-temp {
  font-family: @PingFangSC-Semibold;
  font-size: 33px;
  color: #1a1a1a;
  letter-spacing: 0;
  font-weight: 600;
  border-color: 1px solid #000;
  height: 46px;
  margin-left: 13.5px;
  margin-top: 31.5px;
  display: flex;
  align-items: baseline;
  width: 51px;
  justify-content: flex-end;

  &-int {
    display: flex;

    &-item {
      display: flex;
      align-items: baseline;
    }
  }

  &-float {
    font-size: 15px;
    letter-spacing: 0;
    width: 12px;
  }
}

.offline-status {
  opacity: 0.2;
}

// 红焰水温控制器
.watersystem-red-status {
  .wifi-device-status-mode-item {
    width: 14px;
    height: 14px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .wifi-device-status-temp {
    margin-top: 29.5px;
  }

  .wifi-device-status-mode-item:nth-child(1) {
    margin-left: -3px;
    margin-top: 5px;
    margin-bottom: 0;
  }
  .wifi-device-status-mode-item:nth-child(2) {
    margin-left: 11px;
    margin-top: -14px;
  }
  .wifi-device-status-mode-item:nth-child(3) {
    margin-left: -3px;
  }
}
</style>
