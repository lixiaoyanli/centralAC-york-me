<template>
  <div class="base-slider-container">
    <div class="flex-spacearound-center content-info">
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
          bar-height="10px"
          active-color="transparent"
          inactive-color="transparent"
          :disabled="disabledSlider"
          @drag-end="dragEnd"
          @drag-start="dragStart"
          @change="change"
        >
          <template #button>
            <div class="slider-thumb">
              <span class="grip" />
              <span class="grip" />
              <span class="grip" />
            </div>
          </template>
        </van-slider>
        <!-- 渐变轨道背景 -->
        <div class="track-gradient" :class="{ disabled: disabledSlider }" />
      </div>
      <div class="max-value">
        <slot name="maxValue">
          {{ `${showMaxAddText}${max}${suffix}` }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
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
    default: '',
  },
  showMinMaxBtn: {
    type: Boolean,
    default: true,
  },
  value: {
    type: Number,
    default: 0,
    required: true,
  },
  disabledSlider: {
    type: Boolean,
    default: false,
  },
  disabledMinMaxBtn: {
    type: Boolean,
    default: false,
  },
  showMaxAddText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['updateValue', 'dragEnd', 'change']);

const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    }
    return props.value;
  },
  set(newV) {
    emit('updateValue', newV);
  },
});

// 支持拖拽、点击
const dragFlag = ref(false);
const change = (value) => {
  if (!dragFlag.value) {
    emit('change', value);
  }
};
const dragStart = () => {
  dragFlag.value = true;
};
const dragEnd = () => {
  dragFlag.value = false;
  emit('change', sliderValue.value);
};
</script>

<style lang="less" scoped>
.base-slider-container {
  width: 100%;
  padding: 0;
  background-color: transparent;

  .content-info {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .min-value,
    .max-value {
      width: auto;
      font-size: 12px;
      color: #8e8e93;
      letter-spacing: 0;
      font-weight: 400;
    }

    .min-value {
      text-align: left;
      margin-right: 12px;
    }

    .max-value {
      text-align: right;
      margin-left: 12px;
    }

    .slider-value {
      flex: 1;
      position: relative;
      height: 36px;
      display: flex;
      align-items: center;

      /deep/ .van-slider {
        position: relative;
        z-index: 10;
        width: 100%;
        height: 10px !important;
        border-radius: 999px;
        background: transparent !important;
      }

      /deep/ .van-slider__bar {
        background: transparent !important;
        border-radius: 999px;
      }

      /deep/ .van-slider__button-wrapper {
        z-index: 12;
      }

      /deep/ .van-slider__button {
        width: 28px;
        height: 20px;
      }

      /* 白色胶囊滑块 + 三道握持线 */
      .slider-thumb {
        .grip {
          background: #c8c8cc;
        }
      }

      /* 渐变轨道背景 */
      .track-gradient {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 10px;
        transform: translateY(-50%);
        border-radius: 999px;
        background: linear-gradient(
          90deg,
          rgba(242, 197, 133, 0.2) 0%,
          rgba(209, 151, 68, 0.4) 50%,
          rgba(242, 197, 133, 1) 100%
        );
        pointer-events: none;
        z-index: 1;
        transition: opacity 0.3s;

        &.disabled {
          opacity: 0.5;
        }
      }
    }
  }
}
</style>
