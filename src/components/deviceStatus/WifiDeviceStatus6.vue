<template>
  <div
    :class="[
      'wifi-device-status',
      {
        'wifi-device-status-red-3': isWaterSystemRed3,
        'single-digit-number': resultTempValue < 10,
      },
    ]"
  >
    <div class="wifi-device-status-content" :class="offlineClass" v-if="!isWaterSystemRed3">
      <div class="font-bold ping-fang-sc wifi-device-status-temp">
        <div class="wifi-device-status-temp-int">
          <div class="wifi-device-status-temp-int-item">
            {{ integer }}.
            <div class="wifi-device-status-temp-float">
              {{ decimal }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="wifi-device-red" v-else :class="offlineClass">
      <div class="wifi-device-red-temp">
        <div class="wifi-device-red-temp-int">
          <div class="wifi-device-red-temp-int-item">
            {{ integer }}
            <div class="wifi-device-red-temp-float">.{{ decimal }}</div>
          </div>
        </div>
      </div>
      <div class="wifi-device-red-unit">
        <img alt="" :src="TEM_UNIT" />
      </div>
      <div class="floor-heating-hot-water" v-if="isFloorHeatingHotWater && hasHotWaterSetTemperature">
        <div class="floor-heating-hot-water-temp">
          {{ hotWaterTempValue }}
        </div>
        <div class="floor-heating-hot-water-temp-unit">℃</div>
      </div>
      <!-- <div class="wifi-device-red-power">
        <img
          alt=""
          :src="POWEER_IMG"
        />
      </div>
      <div
        v-for="item in modeList"
        :key="item.key"
        :class="[
          'mode-list',
          item.className
        ]"
      >
        <div class="mode-list-content">
          <div class="mode-icon">
          <img
            alt=""
            :src="item.icon"
          />
        </div>
        <div class="mode-text">{{ item.text }}</div>
        </div>
      </div> -->
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { FUNCTION_CODE, MODECODES, STATE_CODE } from '@/constants/functionCode';
import useSetTemperature from '@/hooks/useFiveDimensional/useSetTemperature';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import _global from '@/utils/global';
import { useStore } from '@/hooks/vueApi';
import { PRODUCT_CODE_TYPE } from '@/constants/commonConstants';
// import { TEMPERATURECONTROLMODE_TYPE, WATER_SYSTEM_RED_MODE_3 } from '@/constants/constants';
import TEM_UNIT from '@/assets/images/device/unit.png';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
// import POWEER_IMG from '@/assets/images/device/power.png';
// import COLD from '@/assets/images/device/cold.png';
// import HEAT from '@/assets/images/device/heat.png';
// import UNDERFLOORHEATING from '@/assets/images/device/underfloorHeating.png';
// import DEHUMIDIFICATION from '@/assets/images/device/function.png';
// // 智能控制
// import INTELLIGENTCONTROL from '@/assets/images/device/intelligentControl.png';
// // 室温控制
// import ROOMTEMPERATURECONTROL from '@/assets/images/device/roomTemperatureControl.png';
// // 水温控制
// import WATERTEMPERATURECONTROL from '@/assets/images/device/waterTemperatureControl.png';

const productCode = _global.data.query?.productCode;
const $store = useStore();
// 开机转态
const powerOnOff = computed(() => $store.getters.powerOnOff);

const offlineClass = computed(() => {
  return {
    'offline-status': !$store.getters.onlineStatus || !powerOnOff.value,
  };
});

// 判断是否是红焰iii
const isWaterSystemRed3 = computed(() => {
  return productCode === PRODUCT_CODE_TYPE.hitachiHSXCFH01;
});

// true: 只读模式；false：可控模式
const isWorkModeReadOnly = !findFunctionView($store.state.deviceFunctions, FUNCTION_CODE.MODES);
const workModeFunctionCode = isWorkModeReadOnly ? FUNCTION_CODE.MODES_READONLY : FUNCTION_CODE.MODES;
// 使用useGetFunctionViewDetail获取工作模式，防止变化过慢
const { status: workModeStatus } = useGetFunctionViewDetail('workMode', workModeFunctionCode);
// 当前模式
const currentWorkMode = computed(() => {
  return workModeStatus?.value;
});

// 判断当前是否是生活热水模式（生活热水）
const isHotWaterMode = computed(() => {
  return +currentWorkMode.value === +$store.getters?.workModeInfo?.workModeType?.[MODECODES.HOTWATER]?.value;
});

// 是否是地暖+生活热水模式
const isFloorHeatingHotWater = computed(() => {
  return (
    +currentWorkMode.value === +$store.getters?.workModeInfo?.workModeType?.[MODECODES.FLOORHEATINGHOTWATER]?.value
  );
});

// 生活热水温度
const {
  supported: hasHotWaterSetTemperature,
  status: hotWaterValue,
  statusInfo: hotWaterTempInfo,
} = useGetFunctionViewDetail(STATE_CODE.DOMESTIC_HOT_WATER_TEMPERATURE, FUNCTION_CODE.DOMESTIC_HOT_WATER_TEMPERATURE);
// 返回错误时，使用最小值
const hotWaterTempValue = computed(() => {
  return +hotWaterValue?.value ? hotWaterValue?.value : hotWaterTempInfo?.value?.min;
});
// true: 只读模式；false：可控模式
const isReadOnly = !findFunctionView($store.state.deviceFunctions, FUNCTION_CODE.TEMPERATURECONTROL_MODES_2);
const modeFunctionCode = isReadOnly
  ? FUNCTION_CODE.TEMPERATURECONTROL_READONLY
  : FUNCTION_CODE.TEMPERATURECONTROL_MODES_2;
// 常用温度（原有逻辑）
const {
  supported: hasSetTemperature,
  status: setTemperatureValue,
  statusInfo: setTemperatureInfo,
} = useSetTemperature('setTemperature', modeFunctionCode);

// 最终显示的温度值
const displayTemperature = computed(() => {
  if (isHotWaterMode.value) {
    // 使用生活热水温度
    return hotWaterTempValue?.value;
  }
  // 使用常用温度
  return setTemperatureValue?.value;
});

// 最终显示的温度配置信息
const displayTemperatureInfo = computed(() => {
  if (isHotWaterMode.value) {
    // 使用生活热水温度配置
    return hotWaterTempInfo?.value;
  }
  // 使用常用温度配置
  return setTemperatureInfo?.value;
});

// 判断当前模式是否支持温度控制
const isTemperatureSupported = computed(() => {
  return isHotWaterMode.value ? hasHotWaterSetTemperature?.value : hasSetTemperature?.value;
});

const resultTempValue = computed(() => {
  // 根据模式判断是否支持温度
  if (isTemperatureSupported.value) {
    let tempValue = displayTemperature.value || displayTemperatureInfo?.value?.max;
    if (displayTemperature.value >= displayTemperatureInfo?.value?.max) {
      tempValue = displayTemperatureInfo?.value?.max;
    }

    if (displayTemperature.value <= displayTemperatureInfo?.value?.min) {
      tempValue = displayTemperatureInfo?.value?.min;
    }
    return tempValue;
  }
  return '0';
});
const temperatureVale = computed(() => {
  // 根据模式判断是否支持温度显示
  if (isTemperatureSupported.value) {
    const decimalNumber = displayTemperatureInfo?.value?.step === 0.5 ? 1 : 0;
    return Number(resultTempValue.value)?.toFixed(decimalNumber)?.split('.');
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

// const temperatureControlMode = computed(() => {
//   return +$store.state?.deviceStatus?.temperatureControlMode || 1;
// });
// const workMode = computed(() => {
//   const mode = $store.state?.deviceStatus?.workMode;
//   return Object.values(WATER_SYSTEM_RED_MODE_3).includes(mode) ? mode : '1';
// });

// const modeList = computed(() => {
//   return [
//     {
//       text: '制冷',
//       icon: COLD,
//       key: 'cold',
//       show: workMode.value === WATER_SYSTEM_RED_MODE_3.COLD,
//       className: 'mode',
//     },
//     {
//       text: '制热',
//       icon: HEAT,
//       key: 'heat',
//       show: workMode.value === WATER_SYSTEM_RED_MODE_3.HEAT,
//       className: 'mode',
//     },
//     {
//       text: '地暖',
//       icon: UNDERFLOORHEATING,
//       key: 'underfloorHeating',
//       show: workMode.value === WATER_SYSTEM_RED_MODE_3.UNDERFLOORHEATING,
//       className: 'mode',
//     },
//     {
//       text: '智能控制',
//       icon: INTELLIGENTCONTROL,
//       key: 'intelligentControl',
//       show: +temperatureControlMode.value === +TEMPERATURECONTROLMODE_TYPE.intelligentControl,
//       className: 'setting',
//     },
//     {
//       text: '室温控制',
//       icon: ROOMTEMPERATURECONTROL,
//       key: 'roomTemperatureControl',
//       show: +temperatureControlMode.value === +TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl,
//       className: 'setting',
//     },
//     {
//       text: '水温控制',
//       icon: WATERTEMPERATURECONTROL,
//       key: 'waterTemperatureControl',
//       show: +temperatureControlMode.value === +TEMPERATURECONTROLMODE_TYPE.waterTemperatureControl,
//       className: 'setting',
//     },
//     {
//       text: '功能',
//       icon: DEHUMIDIFICATION,
//       key: 'function',
//       show: true,
//       className: 'function',
//     },
//   ]?.filter((item) => item.show);
// });
</script>
<style lang="less" scoped>
.wifi-device-status {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;

  &-content {
    position: absolute;
    width: 134.4px;
    height: 134.5px;
    left: 120.5px;
    top: 31px;
    z-index: 20;
    display: flex;
  }
}

.wifi-device-status-temp {
  font-size: 32px;
  color: #1a1a1a;
  letter-spacing: 0;
  border-color: 1px solid #000;
  height: 46px;
  margin-left: 42px;
  margin-top: 33px;
  display: flex;
  width: 51px;
  justify-content: flex-end;
  align-items: center;

  &-int {
    display: flex;

    &-item {
      display: flex;
      align-items: baseline;
    }
  }

  &-float {
    font-size: 19px;
    letter-spacing: 0;
    width: 12px;
  }
}

.offline-status {
  opacity: 0.2;
}

// 红焰3
.wifi-device-red {
  position: absolute;
  width: 150px;
  height: 150px;
  left: 109px;
  top: 13px;
  z-index: 20;
  display: flex;
  font-weight: 600;
  font-family: @PingFangSC-Semibold;

  img {
    width: 100%;
  }

  &-temp {
    font-size: 30px;
    color: #1a1a1a;
    letter-spacing: 0;
    border-color: 1px solid #000;
    height: 46px;
    margin-left: 48px;
    margin-top: 53px;
    display: flex;
    width: 51px;
    justify-content: flex-end;
    align-items: center;

    &-int {
      display: flex;

      &-item {
        display: flex;
        align-items: baseline;
      }
    }

    &-float {
      font-size: 13px;
      letter-spacing: 0;
      width: 12px;
    }
  }

  &-unit {
    width: 12px;
    height: 12px;
    position: absolute;
    top: 62px;
    left: 87px;
  }

  &-power {
    width: 27px;
    height: 27.5px;
    left: 19.5px;
    top: 110px;
    position: absolute;
  }

  .mode-list {
    position: absolute;
    font-family: @PingFangSC-Regular;
    // font-size: 4px;
    color: #666666;
    letter-spacing: 0.28px;
    font-weight: 400;
    width: 20px;
    height: 19px;
    top: 114.65px;

    // background-color: rgba(0, 255, 255, 0.2);

    &-content {
      position: absolute;
      top: 0px;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
    }

    .mode-icon {
      width: 13.4px;
      height: 13.4px;
    }

    .mode-text {
      font-size: 8px;
      // 鸿蒙手机不支持4px，使用transform缩放代替
      transform: scale(0.5) translateY(-50%);
      white-space: nowrap;
    }
  }

  .mode {
    left: 53px;
  }

  .setting {
    left: 77.5px;
  }

  .function {
    left: 103.5px;
  }
}

.single-digit-number {
  .wifi-device-red-temp {
    margin-left: 38.5px;
  }

  .wifi-device-red-unit {
    left: 77.5px;
  }
}

.floor-heating-hot-water {
  font-family: @PingFangSC-Regular;
  font-size: 12px;
  color: #e31b36;
  letter-spacing: 0;
  text-align: center;
  font-weight: 400;
  display: flex;
  align-items: start;
  height: 14px;
  position: absolute;
  top: 112px;
  left: 121px;
  justify-content: center;

  &-temp {
    // 固定宽度防止跳变
    width: 15px;
    justify-content: flex-end;
    display: flex;
    transform: scale(0.6);
  }

  &-temp-unit {
    transform: scale(0.3) translateY(-50%) translateX(-184%);
  }
}
</style>
