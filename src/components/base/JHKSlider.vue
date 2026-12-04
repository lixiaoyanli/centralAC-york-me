<template>
  <div :class="['slider-container', isPopupCard ? 'popup-card' : '']">
    <div class="flex-spacebetween-center content-info">
      <div class="min-max-btn minus">
        <slot name="minBtn">
          <div
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMin,
            }"
            v-if="showMinMaxBtn"
          >
            <img class="min-value" :src="minusBtnImg" alt="" @click="clickSubtractBtn" />
          </div>
        </slot>
      </div>

      <div class="slider-value" :class="sliderBgClass">
        <van-slider
          v-model="sliderValue"
          :min="min"
          :max="max"
          :active-color="activeColor"
          :step="step"
          :bar-height="barHeight(barValue)"
          :disabled="disabledSlider"
          @change="change"
          @drag-start="dragStart"
          @drag-end="dragEnd"
        >
          <template #button>
            <img class="slider-bar" :src="sliderBarImg || BAR_GREEN" alt="" @click="clickSliderBtn" />
          </template>
        </van-slider>
      </div>
      <div class="min-max-btn plus">
        <slot name="maxBtn">
          <div
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMax,
            }"
            v-if="showMinMaxBtn"
          >
            <img class="max-value" :src="plusBtnImg" alt="" @click="clickAddBtn" />
          </div>
        </slot>
      </div>
    </div>
    <div class="footer-info">
      <slot name="footer">
        <!-- 无极：!showGear：显示竖杠；showGear：显示低中高 -->
        <div class="flex-spacebetween-center" v-if="showFooterBar && max && !isPolar">
          <div class="value-info">
            <span>{{ min }}</span>
            <span>{{ suffix }}</span>
          </div>
          <div v-if="showGear" class="value-gear">
            <span class="value-gear-low">低风</span>
            <span class="value-gear-middle">中风</span>
            <span class="value-gear-high">高风</span>
          </div>
          <div class="value-info">
            <span>{{ max }}</span>
            <span class="suffix-info">{{ suffix }}</span>
          </div>
        </div>
        <!-- 有极：展示档位 -->
        <div class="flex-spacebetween-center" v-if="showFooterBar && max && showGear && isPolar">
          <div class="value-info" v-for="(item, index) in windList" :key="index">
            <span>{{ item.name.slice(0, 2) }}</span>
          </div>
        </div>
      </slot>
    </div>
  </div>
</template>
<script setup>
import { useStore } from '@/hooks/vueApi.js';
import { ref, computed } from 'vue';
import { getRealPixil } from '@/utils/style-tools';
import BAR_GREEN from '@/assets/images/common/slider-bar-w.png';
import MINUS_BTN_IMG from '@/assets/images/common/minus.png';
import PLUS_BTN_IMG from '@/assets/images/common/plus.png';
import { remoteImageRef } from '@/hooks/use-remote-images';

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
  showFooterBar: {
    type: Boolean,
    default: false,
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
  // 风速相关展示档位
  showGear: {
    type: Boolean,
    default: false,
  },
  // 是否为有极
  isPolar: {
    type: Boolean,
    default: false,
  },
  windList: {
    type: Array,
  },
  barValue: {
    type: Number,
    default: 4,
  },
  activeColor: {
    type: String,
    default: '',
  },
  sliderBarImg: {
    type: String,
    default: '',
  },
  isPopupCard: {
    type: Boolean,
    default: false,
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

const minusBtnImg = computed(() => {
  if (props.minusBtnImage) {
    return props.minusBtnImage;
  }
  if (props.isPopupCard) {
    return remoteImageRef('/central-aircondition/images/aiGoodAir/minus.png').value;
  }
  return MINUS_BTN_IMG;
});
const plusBtnImg = computed(() => {
  if (props.plusBtnImage) {
    return props.plusBtnImage;
  }
  if (props.isPopupCard) {
    return remoteImageRef('/central-aircondition/images/aiGoodAir/plus.png').value;
  }
  return PLUS_BTN_IMG;
});
const emit = defineEmits(['clickSubtractBtn', 'clickAddBtn', 'updateValue', 'change', 'dragStart', 'dragEnd']);
const barHeight = (heightValue) => {
  const height = getRealPixil(heightValue);
  return `${height}px`;
};

const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    }
    return props.value || props.min;
  },
  set(newV) {
    emit('updateValue', newV);
  },
});
const disabledMin = computed(() => {
  return sliderValue.value <= props.min;
});
const disabledMax = computed(() => {
  return sliderValue.value >= props.max;
});
const clickSubtractBtn = () => {
  if (!disabledMin.value) {
    emit('clickSubtractBtn');
  }
};
const clickAddBtn = () => {
  if (!disabledMax.value) {
    emit('clickAddBtn');
  }
};
// 支持拖拽、点击
const dragFlag = ref(false);
const change = (value) => {
  if (!dragFlag.value) {
    emit('change', value);
  }
};
const dragStart = () => {
  dragFlag.value = true;
  emit('dragStart');
};
const dragEnd = () => {
  dragFlag.value = false;
  emit('change', sliderValue.value);
  emit('dragEnd');
};
const clickSliderBtn = () => {
  emit('change', sliderValue.value);
};
const store = useStore();
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});
// 滑条背景样式
const sliderBgClass = computed(() => {
  const onOffText = powerOnOff.value ? 'on' : 'off';
  if (props.showGear && !props.isPolar) {
    return `slider-${onOffText}-bg`;
  } else if (props.isPolar && props.windList.length === 3) {
    return `slider-${onOffText}-bg2`;
  } else if (props.isPolar && props.windList.length === 4) {
    return `slider-${onOffText}-bg3`;
  }
  return '';
});
</script>
<style lang="less" scoped>
.slider-container {
  color: #ffffff;

  .content-info {
    padding-top: 27.5px;
    padding-left: 16px;
    padding-right: 16px;
    .min-max-btn {
      width: 39px;
      height: 39px;
    }
    .btn-bg {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 39px;
      height: 39px;
      border-radius: 50%;
      background: rgba(82, 89, 104, 0.15);
      backdrop-filter: blur(30.68px);
      .min-value,
      .max-value {
        width: 30px;
        height: 30px;
      }
    }
    .btn-bg-off {
      background: @icon-background-poweroff;
      // border: 1px solid transparent;
    }
    .btn-disabled {
      opacity: 40%;
    }

    .slider-value {
      display: flex;
      align-items: center;
      width: 200px;
      height: 12px;
      background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
      backdrop-filter: blur(30.68px);
      border-radius: 12px;
      margin: 8.5px 5px;
      // padding: 0 8px;

      /deep/.van-slider {
        height: 12px !important;
        background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
      }

      /deep/.van-slider__bar {
        background: linear-gradient(180deg, #f2c585 0%, #d19744 100%) !important;
      }

      .slider-bar {
        width: 42px;
        margin-top: 4px;
      }
    }
    .slider-on-bg2 {
      background: linear-gradient(90deg, #5c86a6 0%, #5c86a6 50%, #50799a 50%, #50799a 100%);
    }
    .slider-on-bg3 {
      background: linear-gradient(90deg, #6994b5 0%, #6994b5 33%, #5c86a6 33%, #5c86a6 66%, #50799a 66%, #50799a 100%);
    }
    .slider-on-bg {
      background: linear-gradient(90deg, #6994b5 0%, #6994b5 44%, #5c86a6 44%, #5c86a6 79%, #50799a 79%, #50799a 100%);
    }
    .slider-off-bg2 {
      background: linear-gradient(90deg, #737587 0%, #737587 50%, #6c6f80 50%, #6c6f80 100%);
    }
    .slider-off-bg3 {
      background: linear-gradient(90deg, #7f8091 0%, #7f8091 33%, #737587 33%, #737587 66%, #6c6f80 66%, #6c6f80 100%);
    }
    .slider-off-bg {
      background: linear-gradient(90deg, #7f8091 0%, #7f8091 44%, #737587 44%, #737587 79%, #6c6f80 79%, #6c6f80 100%);
    }
  }

  .footer-info {
    width: 220px;
    height: 13px;
    line-height: 13px;
    margin-top: 4px;
    margin-left: auto;
    margin-right: auto;
    font-size: 13px;
    font-family: @PingFangSC-Regular;
    color: rgba(255, 255, 255, 0.6);
    .value-info {
      width: 30px;
      display: inline-block;
      text-align: center;
    }
    .img-info {
      width: 137px;
      height: 8px;
      margin: 0 5px;
    }
    .value-gear {
      display: inline-block;
      width: 220px;
      &-low {
        margin-left: 20px;
      }
      &-middle {
        margin-left: 58px;
      }
      &-high {
        margin-left: 16px;
      }
    }
  }
}

.popup-card {
  .footer-info {
    margin-top: 5px;
    color: #666666;
  }

  /deep/.color-slider-button {
    height: 15px;
    width: 15px;
    border: 4px solid #ffffff;
    margin-left: 5px;
    margin-top: 8px;
    border-radius: 50%;
    background: transparent;
  }

  /deep/ .van-slider__bar {
    background-color: #13bdc0 !important;
  }

  /deep/.van-slider {
    background-color: #e6e5e6 !important;
    height: 9px !important;
  }

  .btn-bg {
    background-color: #ffffff !important;
    box-shadow: 0px 6px 10px 0px rgba(0, 0, 0, 0.1);
  }

  .minus {
    padding-right: 5px;
  }

  .plus {
    padding-left: 5px;
  }

  /deep/.content-info {
    padding: 3px 0 0 0;
  }

  /deep/.slider-value {
    background: transparent !important;
    margin: 0 !important;
    width: 235px !important;
    padding: 0 !important;
  }
}
</style>
