<!--
* @FileDescription: 风速组件:有极风
* @Author: chenliping
* @Date: 202308
-->
<template>
  <div
    :class="[
      'windspeed-slider',
      hasAutoWind ? '' : 'no-button-included',
      !hasAutoWind && !isPopupCard ? 'no-button-inline' : '',
      isPopupCard && isPolar ? 'popup-card' : '',
    ]"
  >
    <windSpeedSlider
      v-if="hasWindSpeed || hasWindSpeedStepless"
      :value="sliderValue"
      :min="min"
      :max="max"
      :step="step"
      :suffix="sliderSuffix"
      :has-auto="hasAutoWind"
      :showFooterBar="true"
      :showMinMaxBtn="false"
      :show-gear="true"
      :active-color="'rgba(255,255,255,.9)'"
      :is-polar="isPolar"
      :slider-bar-img="sliderBarImg"
      :wind-list="windspeedOptions"
      :btn-value="autoWindValue !== '1'"
      @updateValue="updateValue"
      @change="selectWind"
      :isPopupCard="isPopupCard"
    >
      <template #minBtn>
        <CommonButton
          v-if="hasAutoWind"
          :btn-value="autoWindValue !== '1'"
          :power-on-off="isSupprotedVentilationWindSwitchPowerOff"
          :btn-img="autoImg"
          btn-text="自动"
          @clickBtn="selectWindBtn('Auto')"
          :isPopupCard="isPopupCard"
        />
      </template>
    </windSpeedSlider>
  </div>
</template>
<script setup>
import windSpeedSlider from '@/components/fiveDimensional/WindSpeedSlider.vue';
import CommonButton from '@/components/fiveDimensional/CommonButton';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
import {
  checkPowerOff,
  checkUnderfloorHeating,
  checkOnlineOff,
  checkDefault,
  isWaterAntiFreezeAndUncontrollablel,
  isCentralACHitachi,
  checkClean,
  checkHotSterilize,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import AUTO_IMG from '@/assets/images/common/auto.png';
import AUTO_POPUP_IMG from '@/assets/images/common/auto_select.png';
import BAR_GREY from '@/assets/images/common/slider-bar-w.png';
import { findIndex as $LoFindIndex } from 'lodash-es';
import { computed } from 'vue';
import { JHKToast } from '@/components/jhkui';
import store from '@/store';
import { FUNCTION_CODE, STATE_CODE, WIND_SPEED_MODE_VALUES } from '@/constants/functionCode';
import useSetWindSpeed, { useSetSteplessWindSpeed } from '@/hooks/useFiveDimensional/useSetWindSpeed';

const props = defineProps({
  powerOnOff: {
    type: Boolean,
    default: true,
  },
  onlineStatus: {
    type: Boolean,
    default: true,
  },
  modelFunction: {
    type: String,
    default: '',
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
});
const {
  supported: hasWindSpeed,
  status: windSpeedValue,
  changeStatusTemp,
  changeStatusDebounce,
  changeStatusThro,
  options,
  actionsSupported,
} = useSetWindSpeed(STATE_CODE.WIND_SPEED, props?.modelFunction);
const changeStatus = isCentralACHitachi() ? changeStatusThro : changeStatusDebounce;
const hasAutoWind = computed(() => {
  if (isPolar.value) {
    return $LoFindIndex(options.value, { code: 'Auto' }) !== -1;
  }
  // useMultiFunctionView 返回的 hasAutoWind 是布尔值，不是 ref
  return hasAutoWindStepless;
});

// 获取风速调控方式状态，动态决定是否无极模式（需先声明，watch 依赖它）
const { status: windSpeedModeStatus } = useGetFunctionViewDetail(
  STATE_CODE.WIND_SPEED_MODE,
  FUNCTION_CODE.WIND_SPEED_MODE,
);
// 无极模式标识：true = 无极，false = 有极（默认有极）
const isPolar = computed(() => {
  const v = windSpeedModeStatus?.value;
  return v !== WIND_SPEED_MODE_VALUES.STEPLESS;
});

// 获取新风状态
const { status: ventilationWindSwitchStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONWINDSWITCH,
  FUNCTION_CODE.VentilationWindSwitch,
);
const isSupprotedVentilationWindSwitchPowerOff = computed(() => {
  if (ventilationWindSwitchStatus?.value === '1') {
    return true;
  }
  return props?.powerOnOff;
});
const windspeedOptions = computed(() => {
  return options.value?.filter((ele) => ele?.code !== 'Auto');
});

// 有极：windSpeedValue==='0' → 自动开；无极：读本地 steplessAutoWind
const autoWindValue = computed(() => {
  if (!isPolar.value) {
    return steplessAutoWindValue.value;
  }
  const value = windSpeedValue.value === '0' ? '1' : '0';
  console.log('[WindSpeed] autoWindValue:', value, 'windSpeedValue:', windSpeedValue.value);
  return value;
});

const autoImg = computed(() => {
  // 关机时按钮背景为灰色，需使用白色图标
  if (autoWindValue.value === '1' && (props.isPopupCard || isSupprotedVentilationWindSwitchPowerOff.value)) {
    return AUTO_POPUP_IMG;
  }
  return AUTO_IMG;
});

// 无极风速是否只读
const isWindSpeedSteplessReadOnly = findFunctionView(
  store.state.deviceFunctions,
  FUNCTION_CODE.WIND_SPEED_STEPLESS_READONLY,
);

// 无极风速独立 hook（使用独立的功能视图和指令）
const {
  hasAutoWind: hasAutoWindStepless,
  autoWind: steplessAutoWindValue,
  hasWindSpeed: hasWindSpeedStepless,
  windSpeed: WindSpeedStepless,
  changeStatusThro: changeStatusThroStepless,
  changeStatusTemp: changeStatusTempStepless,
  windSpeedInfo,
  actionsSupported: isWindSpeedSteplessActionsSupported,
} = useSetSteplessWindSpeed();

// 滑块范围和尾缀（windSpeedInfo 可能为 undefined，需兜底默认值防止 NaN 导致滑条不可用）
const sliderSuffix = computed(() => {
  if (isPolar.value) {
    return '';
  }
  return windSpeedInfo?.value?.unit || '%';
});

const min = computed(() => {
  if (isPolar.value) {
    return 1;
  }
  return Number(windSpeedInfo?.value?.min) || 1;
});

const max = computed(() => {
  if (isPolar.value) {
    return windspeedOptions.value.length;
  }
  return Number(windSpeedInfo?.value?.max) || 100;
});

const step = computed(() => {
  if (isPolar.value) {
    return 1;
  }
  return Number(windSpeedInfo?.value?.step) || 1;
});

const sliderValue = computed(() => {
  if (!isPolar.value) {
    // 无极模式：使用接口 windSpeedStepless 状态值 (1-100)
    // 后端返回 '--' 或非数字时兜底为 1%
    const val = Number(WindSpeedStepless.value);
    return isNaN(val) || val < 1 ? 1 : val;
  }
  // 有极模式：枚举 index + 1
  const currentIndex =
    $LoFindIndex(windspeedOptions.value, (ele) => {
      return ele?.value === windSpeedValue.value;
    }) || 0;
  return currentIndex + 1;
});
// 无极模式：自动开启时滑条按钮变灰（sliderBarImg 传 BAR_GREY）；自动关闭时恢复正常
// 有极模式：沿用原有逻辑（autoWindValue==='1' 时变灰）
const sliderBarImg = computed(() => {
  return autoWindValue.value === '1' || !isSupprotedVentilationWindSwitchPowerOff?.value || !store.getters.onlineStatus
    ? BAR_GREY
    : '';
});

const isCanCheckPowerOff = () => {
  return ventilationWindSwitchStatus?.value !== '1' && checkPowerOff();
};
function checkBaseStatus() {
  const v = '风速';

  if (
    checkOnlineOff() ||
    checkDefault() ||
    isWaterAntiFreezeAndUncontrollablel() ||
    isCanCheckPowerOff() ||
    checkClean(v) ||
    checkHotSterilize(v)
  ) {
    return true;
  }
  if (!actionsSupported && isPolar.value) {
    JHKToast({ brandTheme: 'york', message: '当前风速已设置为不可控状态，请联系服务安装或售后人员' });
    return true;
  }
  // 无极风速只读（仅在无极模式下生效）
  // isWindSpeedSteplessActionsSupported 为 true 表示功能视图有 actions（可控），
  // 因此仅当只读视图存在 或 可控视图无 actions 时才阻断
  if (!isPolar.value && (isWindSpeedSteplessReadOnly || !isWindSpeedSteplessActionsSupported)) {
    JHKToast({ brandTheme: 'york', message: '当前风速已设置为不可控状态，请联系服务安装或售后人员' });
    return true;
  }

  return false;
}

function checkReadOnly() {
  const v = '风速';
  if (checkBaseStatus() || checkUnderfloorHeating(v)) {
    return true;
  }

  return false;
}

// 下发指令
const selectWindBtn = (code) => {
  if (checkReadOnly()) {
    return;
  }
  if (code === 'Auto') {
    if (!isPolar.value) {
      // 无极模式：multi-function view 的 changeStatusThro 签名是 (stateCode, stateValue, flagCode)
      changeStatusThroStepless(STATE_CODE.WIND_SPEED_STEPLESS, '1', 'autoWind');
    } else {
      // 有极模式：原有逻辑
      changeStatus('0');
    }
  }
};
const selectWind = (value) => {
  if (checkReadOnly()) {
    return;
  }
  if (!isPolar.value) {
    // 无极模式
    changeStatusThroStepless(STATE_CODE.WIND_SPEED_STEPLESS, value, 'windSpeed');
    return;
  }
  const cmdValue = windspeedOptions?.value?.[value - 1]?.value;
  changeStatus(cmdValue);
};
const updateValue = (value) => {
  if (checkReadOnly()) {
    return;
  }
  if (!isPolar.value) {
    // 无极模式
    changeStatusTempStepless(STATE_CODE.WIND_SPEED_STEPLESS, value, 'windSpeed');
    return;
  }
  const cmdValue = windspeedOptions?.value?.[value - 1]?.value;
  changeStatusTemp(cmdValue);
};
</script>
<style lang="less" scoped>
.no-button-included {
  /deep/.min-max-btn {
    display: none;
  }

  /deep/.min-max-btn {
    display: none;
  }

  /deep/.content-info {
    padding-left: 40px;
    padding-right: 40px;
  }

  /deep/.slider-value {
    width: 259px;

    .circleContainer {
      width: 272px;
    }
  }

  /deep/.footer-info {
    width: 281px;
  }
}

// 非弹窗且无自动按钮：下方文字区域与进度条左右边界保持一致，文字才能与滑块档位位置对应
.windspeed-slider.no-button-inline {
  // 无自动按钮时左侧没有按钮占位，去掉进度条左外边距，避免整体向右偏移
  /deep/.content-info .slider-value {
    margin-left: 0;
  }

  /deep/.footer-info {
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 0 40px 0 40px;
  }
}

.popup-card {
  /deep/.plus {
    display: none;
  }

  /deep/.slider-value {
    width: 278px !important;
  }

  /deep/.footer-info {
    width: 289.25px !important;
    margin-right: 0;
  }
  /deep/.content-info {
    padding-top: 0;
  }
}

.popup-card.no-button-included {
  /deep/.slider-value {
    width: 295px !important;
  }
  /deep/.footer-info {
    width: 312px !important;
    margin-left: 8px;
  }

  /deep/.content-info {
    justify-content: center;
    padding-top: 10px;
  }
}
</style>
