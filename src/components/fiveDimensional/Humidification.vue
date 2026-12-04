<!--
* @FileDescription: 加湿组件，滑条
-->
<template>
  <div :class="{ 'popup-card': isPopupCard }">
    <JHKSlider
      v-show="hasSetHumidity"
      :value="sliderValue"
      :min="humidificationRangeInfo.min"
      :max="humidificationRangeInfo.max"
      :step="humidificationRangeInfo.step"
      :bar-value="6"
      :active-color="'rgba(255,255,255,.9)'"
      :suffix="humidificationRangeInfo.unit"
      showFooterBar
      :disabledMinMaxBtn="!powerOnOff || !onlineStatus"
      @updateValue="updateValue"
      @change="changeValue"
      @dragStart="onDragStart"
      @dragEnd="onDragEnd"
      @clickSubtractBtn="clickSubtractBtn"
      @clickAddBtn="clickAddBtn"
      :isPopupCard="isPopupCard"
    />
  </div>
</template>
<script setup>
import JHKSlider from '@/components/base/JHKSlider.vue';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { ref, watch, computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import {
  checkPowerOff,
  checkClean,
  checkOnlineOff,
  checkDefault,
  checkHotSterilize,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { useWorkModeOperate } from '@/hooks/useWorkModeOperate';
import { useHumidityInfo } from './utils';

defineProps({
  powerOnOff: {
    type: Boolean,
    default: true,
  },
  onlineStatus: {
    type: Boolean,
    default: true,
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
});
const { checkModeHumidity } = useWorkModeOperate();

const {
  supported: hasSetHumidity,
  status,
  statusInfo: humidityInfo,
  changeStatusThro: changeStatus,
  changeStatusTemp,
} = useGetFunctionViewDetail(STATE_CODE.HUMIDITY_CONTROL, FUNCTION_CODE.HUMIDITY_CONTROL);

// 加湿开关状态
const { status: humidificationStatus } = useGetFunctionViewDetail(
  STATE_CODE.HUMIDIFICATIONSWITCH,
  FUNCTION_CODE.HUMIDIFICATIONSWITCH,
);

// 当加湿开关开启时，使用固定的湿度范围和默认值
const isHumidificationOn = computed(() => {
  return humidificationStatus?.value === '1';
});

// 加湿模式的湿度信息（使用接口返回的动态范围）
const humidificationRangeInfo = computed(() => {
  if (isHumidificationOn.value) {
    return {
      min: humidityInfo?.value?.min ?? 30,
      max: humidityInfo?.value?.max ?? 60,
      step: humidityInfo?.value?.step || 1,
      unit: humidityInfo?.value?.unit || '%',
    };
  }
  // 非加湿模式使用原始范围
  return humidityInfo?.value || { min: 30, max: 70, step: 1, unit: '%' };
});

// 防止返回--，加湿模式默认 50%
const humidityValue = computed(() => {
  const currentValue = +status?.value;

  // 如果是加湿模式
  if (isHumidificationOn.value) {
    const range = humidificationRangeInfo.value;
    // 如果当前值无效或超出范围，返回默认值 50%
    if (!currentValue || currentValue < range.min || currentValue > range.max) {
      return 50;
    }
    return currentValue;
  }

  // 非加湿模式使用原始逻辑
  return currentValue || humidityInfo?.value?.min;
});
const { onSuccess } = useHumidityInfo(humidityValue.value);

const changeHumidityThro = (value) => {
  changeStatus(value, undefined, {
    onSuccess() {
      onSuccess({ value });
    },
  });
};
const sliderValue = ref(humidityValue.value);
function checkReadOnly() {
  const text = '湿度';
  if (checkOnlineOff()) {
    return true;
  }
  if (checkDefault()) {
    return true;
  }
  if (checkClean(text) || checkPowerOff() || checkModeHumidity() || checkHotSterilize(text)) {
    return true;
  }
  return false;
}

// 拖动状态：拖动过程中 updateValue 会连续触发，只检查一次，避免重复弹出提示
const isDragging = ref(false);
const isDragBlocked = ref(false);
const onDragStart = () => {
  isDragging.value = true;
  isDragBlocked.value = false;
};
const onDragEnd = () => {
  isDragging.value = false;
  isDragBlocked.value = false;
};
const checkReadOnlyInDrag = () => {
  if (!isDragging.value) {
    return checkReadOnly();
  }
  if (!isDragBlocked.value) {
    isDragBlocked.value = checkReadOnly();
  }
  return isDragBlocked.value;
};

const updateValue = (value) => {
  if (checkReadOnlyInDrag()) {
    return;
  }

  const minValue = humidificationRangeInfo.value.min;
  if (value >= minValue) {
    sliderValue.value = value;
    changeStatusTemp(value);
  } else {
    sliderValue.value = value;
  }
};
const changeValue = (value) => {
  if (checkReadOnlyInDrag()) {
    return;
  }

  const minValue = humidificationRangeInfo.value.min;
  const humidityValue = value < minValue ? minValue : value;
  changeHumidityThro(humidityValue);
};
const DIFFERENCE_TYPE = {
  ADD: 'add',
  SUBTRACT: 'subtract',
};
const getDifferenceStep = (value, resultStep, type = DIFFERENCE_TYPE.ADD) => {
  let differenceValue = 0;
  if (type === DIFFERENCE_TYPE.ADD) {
    differenceValue = resultStep - ((+value + resultStep) % resultStep);
  } else {
    differenceValue = value % resultStep;
  }
  return differenceValue ? differenceValue : resultStep;
};
const step = computed(() => {
  return humidificationRangeInfo.value.step || 1;
});
const clickSubtractBtn = () => {
  if (checkReadOnly()) {
    return;
  }
  const difference = getDifferenceStep(humidityValue.value, step.value, DIFFERENCE_TYPE.SUBTRACT);
  const afterValue = Number(humidityValue.value) - difference;
  const minValue = humidificationRangeInfo.value.min;

  if (afterValue >= minValue) {
    changeHumidityThro(afterValue);
  } else {
    changeHumidityThro(minValue);
  }
};
const clickAddBtn = () => {
  if (checkReadOnly()) {
    return;
  }
  const difference = getDifferenceStep(humidityValue.value, step.value, DIFFERENCE_TYPE.ADD);
  const afterValue = Number(humidityValue.value) + difference;
  const maxValue = humidificationRangeInfo.value.max;

  if (afterValue <= maxValue) {
    changeHumidityThro(afterValue);
  } else {
    changeHumidityThro(maxValue);
  }
};

watch(
  [() => humidificationStatus?.value, () => humidityValue?.value, () => isDragging.value],
  ([newVal, newHumidityValue, newDragging]) => {
    // 放手后才重新设置滑条值，防止跳变
    if (newDragging) {
      return;
    }

    // 加湿模式下，如果当前值无效或超出范围，使用默认值 50%
    if (newVal === '1') {
      const range = humidificationRangeInfo.value;
      if (!newHumidityValue || newHumidityValue < range.min || newHumidityValue > range.max) {
        sliderValue.value = 50;
      } else {
        sliderValue.value = newHumidityValue;
      }
    } else {
      // 非加湿模式使用原始逻辑
      sliderValue.value = newHumidityValue || humidificationRangeInfo.value.min;
    }
  },
  {
    immediate: true,
  },
);
</script>
<style lang="less" scoped>
.off-content {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 43px;

  &-text {
    font-family: @PingFangSC-Medium;
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 0;
    font-weight: 500;
    height: 30px;
    line-height: 30px;
  }
  &-desc {
    margin-left: 8px;
    width: 80px;
    height: 30px;
    background: rgba(0, 0, 0, 0.14);
    border-radius: 15px;
    line-height: 30px;
    text-align: center;
    font-family: @PingFangSC-Medium;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    letter-spacing: 0;
    font-weight: 500;
  }
}
</style>
