<template>
  <div class="jhk-base-slider">
    <div class="content-info">
      <div class="min-value">
        <slot name="minValue">
          {{ `${min}${suffix}` }}
        </slot>
      </div>
      <div class="slider-value">
        <van-slider
          v-model="sliderValue"
          :min="min"
          :max="max"
          :step="step"
          bar-height="6px"
          active-color="var(--component-system-high-light)"
          inactive-color=" rgba(121,167,185,0.20)"
          :disabled="disabled"
          @input="handleInput"
          @change="handleChange"
          @drag-start="handleDragStart"
          @drag-end="handleDragEnd"
        >
          <template #button>
            <img class="slider-bar" src="../assets/images/slider_bar.png" />
          </template>
        </van-slider>
      </div>
      <div class="max-value">
        <slot name="maxValue">
          {{ `${max}${suffix}` }}
        </slot>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
const props = defineProps({
  value: {
    type: Number,
    default: 0,
    required: true,
  },
  min: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 100,
  },
  step: {
    type: Number,
    default: 1,
  },
  suffix: {
    type: String,
    default: '%',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['updateValue', 'input', 'change', 'drag-start', 'drag-end']);
const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    }
    return props.value ?? props.min;
  },
  set(newV) {
    emit('updateValue', newV);
  },
});
const handleInput = (val) => {
  emit('input', val);
};
const handleChange = (val) => {
  emit('change', val);
};
const handleDragStart = () => {
  emit('drag-start');
};
const handleDragEnd = () => {
  emit('drag-end', sliderValue.value);
};
</script>
<style lang="less" scoped>
.jhk-base-slider {
  .content-info {
    display: flex;
    align-items: center;
    .min-value,
    .max-value {
      font-family: PingFangSC-Regular, Avenir, Helvetica, Arial, sans-serif;
      font-size: 11px;
      color: #666666;
      letter-spacing: 0;
      font-weight: 400;
    }

    .slider-value {
      width: 241px;
      margin: 0 16px;

      .slider-bar {
        width: 17px;
        height: 17px;
        margin-top: 4px;
        padding: 5px;
      }
    }
  }
}
</style>
