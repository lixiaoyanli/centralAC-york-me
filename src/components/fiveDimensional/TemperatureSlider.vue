<!--
* @FileDescription: 温度组件（滑条）
* @Author: chenliping
* @Date: 202308
-->
<template>
  <div :class="{ 'popup-card': isPopupCard }">
    <JHKSlider
      v-if="hasSetTemperature"
      :value="Number(setTemperatureValue)"
      :min="Number(setTemperatureInfo.min)"
      :max="Number(setTemperatureInfo.max)"
      :step="Number(setTemperatureInfo.step)"
      :suffix="setTemperatureInfo.unit"
      :barValue="6"
      :active-color="activeColor"
      :slider-bar-img="sliderBarImg"
      showFooterBar
      :disabledMinMaxBtn="!powerOnOff || !onlineStatus"
      @clickSubtractBtn="clickSubtractBtn"
      @clickAddBtn="clickAddBtn"
      @updateValue="updateValue"
      @change="change"
      :isPopupCard="isPopupCard"
      :minusBtnImage="minusBtnImage"
      :plusBtnImage="plusBtnImage"
    />
  </div>
</template>
<script setup>
import { computed } from 'vue';
import store from '@/store';
import JHKSlider from '@/components/base/JHKSlider.vue';
import useSetTemperature from '@/hooks/useFiveDimensional/useSetTemperature';
import BAR_GREY from '@/assets/images/common/slider-bar-w.png';
import {
  checkPowerOff,
  checkOnlineOff,
  checkDefault,
  isWaterAntiFreezeAndUncontrollablel,
  isCentralACHitachi,
  checkClean,
  checkHotSterilize,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { JHKToast } from '@/components/jhkui';
import { useWorkModeOperate } from '@/hooks/useWorkModeOperate';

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
  sliderBarImg: {
    type: String,
    default: '',
  },
  activeColor: {
    type: String,
    default: 'rgba(255,255,255,.9)',
  },
  minusBtnImage: {
    type: String,
    default: '',
  },
  plusBtnImage: {
    type: String,
    default: '',
  },
});
const {
  supported: hasSetTemperature,
  status: setTemperatureValue,
  statusInfo: setTemperatureInfo,
  changeStatusTemp,
  changeStatusDebounce,
  changeStatusThro,
  actionsSupported,
} = useSetTemperature('setTemperature', props.modelFunction);

const changeStatusFun = isCentralACHitachi() ? changeStatusThro : changeStatusDebounce;

const usCheckFlagMutex = (callback) => {
  return (value) => {
    const flagMutex = false;
    callback(value, { flagMutex });
  };
};
const changeStatus = usCheckFlagMutex((value) => {
  changeStatusFun(value, {
    onSuccess() {},
  });
});
const { checkModeTemp } = useWorkModeOperate();
function checkBaseStatus() {
  const v = '温度';
  if (
    checkOnlineOff() ||
    checkDefault() ||
    isWaterAntiFreezeAndUncontrollablel() ||
    checkPowerOff() ||
    checkClean(v) ||
    checkHotSterilize(v) ||
    checkModeTemp()
  ) {
    return true;
  }
  if (!actionsSupported) {
    JHKToast({ brandTheme: 'york', message: '当前温度已设置为不可控状态，请联系服务安装或售后人员' });
    return true;
  }
  return false;
}

// 默认步长
const DEFAULT_STEP = 1;
// checkReadOnly返回true进行统一拦截
const useCheckReadOnly = (fn) => {
  return (...args) => {
    if (checkBaseStatus()) {
      return;
    }
    return fn(...args);
  };
};
const temperatureValue = computed(() => {
  return setTemperatureValue.value || setTemperatureInfo.value.min;
});
const clickSubtractBtn = useCheckReadOnly(() => {
  const step = setTemperatureInfo.value.step || DEFAULT_STEP;
  const afterValue = temperatureValue.value - step;
  if (afterValue <= setTemperatureInfo.value.max && afterValue >= setTemperatureInfo.value.min) {
    changeStatus(afterValue);
  } else if (afterValue <= setTemperatureInfo.value.min) {
    changeStatus(setTemperatureInfo.value.min);
  } else if (afterValue >= setTemperatureInfo.value.max) {
    changeStatus(setTemperatureInfo.value.max);
  }
});
const clickAddBtn = useCheckReadOnly(() => {
  const step = setTemperatureInfo.value.step || DEFAULT_STEP;
  const afterValue = temperatureValue.value + step;
  if (afterValue <= setTemperatureInfo.value.max && afterValue >= setTemperatureInfo.value.min) {
    changeStatus(afterValue);
  } else if (afterValue <= setTemperatureInfo.value.min) {
    changeStatus(setTemperatureInfo.value.min);
  } else if (afterValue >= setTemperatureInfo.value.max) {
    changeStatus(setTemperatureInfo.value.max);
  }
});

const changeStatusTempFun = usCheckFlagMutex((...args) => {
  changeStatusTemp(...args);
});

const updateValue = useCheckReadOnly((value) => {
  changeStatusTempFun(value);
});
const change = useCheckReadOnly((value) => {
  changeStatus(value);
});
// 关机时使用灰色滑块 或者 离线
const sliderBarImg = computed(() => {
  if (props.sliderBarImg) {
    return props.sliderBarImg;
  }
  return !store.getters.powerOnOff || !store.getters.onlineStatus ? BAR_GREY : '';
});
</script>
<style lang="less" scoped>
/deep/.slider-bar {
  // 增加热区
  padding: 4px;
}
</style>
