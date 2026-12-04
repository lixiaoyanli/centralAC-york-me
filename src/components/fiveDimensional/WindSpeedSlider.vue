<template>
  <div
    :class="[
      'slider-container',
      { 'popup-card': isPopupCard && isPolar },
      { 'stepless-popup-card': isPopupCard && !isPolar },
    ]"
  >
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
            <img class="min-value" :src="minusBtnImg" @click="clickSubtractBtn" />
          </div>
        </slot>
      </div>
      <div
        class="slider-value"
        :class="[[{ [sliderBgClass]: !isPopupCard }, { 'slider-value-no-max-btn ': !showMinMaxBtn && !isPopupCard }]]"
      >
        <!-- 白点个数 = 档位数，两端对齐，始终显示顶点 -->
        <div class="gear-dots" v-if="isPolar && !isPopupCard && windList?.length > 1">
          <span v-for="(item, index) in windList" :key="'dot-' + index" class="gear-dot" :style="gearDotStyle(index)" />
        </div>
        <div class="circleContainer" v-if="isPopupCard && isPolar">
          <div
            class="insert"
            v-for="(i, index) in windList"
            :key="index"
            :class="[BgClass, index + 1 === +sliderValue ? '' : 'slider-active']"
            @click="change(index + 1)"
          >
            <div :class="getIndex(index)" />
          </div>
        </div>
        <van-slider
          v-model="sliderValue"
          :min="min"
          :max="max"
          :step="step"
          bar-height="1.85vw"
          :active-color="activeColor"
          :disabled="disabledSlider"
          @change="change"
          @drag-start="dragStart"
          @drag-end="dragEnd"
        >
          <template #button>
            <div class="slider-thumb" @click.stop="clickSliderBtn">
              <span class="grip" />
              <span class="grip" />
              <span class="grip" />
            </div>
          </template>
        </van-slider>
      </div>
      <div class="min-max-btn plus" v-if="showMinMaxBtn">
        <slot name="maxBtn">
          <div
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMax,
            }"
          >
            <img class="max-value" :src="plusBtnImg" @click="clickAddBtn" />
          </div>
        </slot>
      </div>
    </div>
    <div
      :class="[
        'footer-info',
        { 'footer-info-no-max-btn': hasAuto && !showMinMaxBtn && !isPopupCard },
        { 'footer-info-polar': isPolar && !isPopupCard },
      ]"
    >
      <slot name="footer">
        <!-- 无极模式：左显示 min%，中间显示低中高标签，右显示 max% -->
        <div class="flex-spacebetween-center" v-if="showFooterBar && max && !isPolar">
          <div class="value-info">
            <span>{{ min }}{{ suffix }}</span>
          </div>
          <div class="value-info">
            <span>{{ max }}{{ suffix }}</span>
          </div>
        </div>
        <!-- 有极：展示档位 -->
        <div v-if="showFooterBar && max && showGear && isPolar" class="flex-spacebetween-center">
          <div
            class="value-info"
            :class="{ 'value-info-active': valueActiveClasses[index] }"
            v-for="(item, index) in windList"
            :key="index"
          >
            <span>{{ item.name.slice(0, 2) }}</span>
          </div>
        </div>
      </slot>
    </div>
  </div>
</template>
<script setup>
import { useStore } from '@/hooks/vueApi.js';
import { ref, computed, watch } from 'vue';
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
  hasAuto: {
    type: Boolean,
    default: false,
  },
  sliderBarImg: {
    type: String,
    default: '',
  },
  activeColor: {
    type: String,
    default: '',
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
  btnValue: {
    type: Boolean,
    default: false,
  },
});

const minusBtnImg = computed(() => {
  if (props.isPopupCard) {
    return remoteImageRef('/central-aircondition/images/aiGoodAir/minus.png').value;
  }
  return MINUS_BTN_IMG;
});
const plusBtnImg = computed(() => {
  if (props.isPopupCard) {
    return remoteImageRef('/central-aircondition/images/aiGoodAir/plus.png').value;
  }
  return PLUS_BTN_IMG;
});
const emit = defineEmits(['clickSubtractBtn', 'clickAddBtn', 'updateValue', 'change']);

const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    } else if (props.value == 0) {
      return props.value;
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
};
const dragEnd = () => {
  dragFlag.value = false;
  emit('change', sliderValue.value);
};
const clickSliderBtn = () => {
  emit('change', sliderValue.value);
};
const store = useStore();
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});

const getIndex = (index) => {
  const num = sliderValue.value;
  if (index + 1 < num) {
    return 'circle';
  }
  return 'no-circle';
};

// 白点在容器内均匀分布
const gearDotStyle = (index) => {
  const total = props.windList?.length || 1;
  if (total <= 1) {
    return { left: '50%' };
  }
  const percent = (index / (total - 1)) * 100;
  return { left: `${percent}%` };
};

// 档位文字高亮状态数组
const valueActiveClasses = computed(() => {
  return props.windList?.map((item, index) => {
    return props.btnValue && index + 1 === sliderValue.value;
  });
});

watch(
  () => sliderValue.value,
  () => {
    getIndex();
  },
);

// 滑条背景样式
const sliderBgClass = computed(() => {
  const onOffText = powerOnOff.value && store.getters.onlineStatus ? 'on' : 'off';
  if (props.isPolar && props.windList.length > 2) {
    // 有极风，风速档位大于2档（现阶段有3、4、5、6档）
    return `slider-${onOffText}-bg${props.windList.length - 1}`;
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
    padding-right: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .min-value,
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
      background: rgba(0, 0, 0, 0.14);
      .max-value {
        width: 30px;
        height: 30px;
      }
    }
    .btn-bg-off {
      background: @icon-background-poweroff;
      border: 1px solid transparent;
    }
    .btn-disabled {
      opacity: 40%;
    }

    .slider-value {
      display: flex;
      align-items: center;
      width: 194px;
      height: 12px;
      background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
      backdrop-filter: blur(30.68px);
      border-radius: 12px;
      margin: 8.5px 30px 8.5px 15px;
      //  padding: 0 12px;
      box-sizing: border-box;
      position: relative;

      /deep/.van-slider {
        height: 12px !important;
        background: linear-gradient(180deg, rgba(242, 197, 133, 0.7) 0%, rgba(209, 151, 68, 0.7) 100%);
        padding: 0 14px;
        box-sizing: border-box;
      }

      /deep/.van-slider__bar {
        background: transparent !important;
      }

      .circleContainer {
        width: 213px;
        height: 18px;
        position: absolute;
        top: -3px;
        left: 0px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .insert {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.14);
          display: flex;
          justify-content: center;
          align-items: center;
          .circle {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: #ffffff;
          }
          .no-circle {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: transparent;
          }
        }
      }
      ::v-deep .van-slide_bar {
        background-color: rgba(241, 249, 255, 0.9) !important;
      }
      .slider-bar {
        display: inline-block;
        width: 28px;
        margin-top: 4px;
      }

      // 档位白点（个数 = 档位，两端对齐），半透明
      .gear-dots {
        position: absolute;
        left: 21px;
        right: 21px;
        top: 50%;
        height: 0;
        pointer-events: none;
        z-index: 1;
      }
      .gear-dot {
        position: absolute;
        top: 50%;
        width: 4px;
        height: 4px;
        margin-top: -2.5px;
        border-radius: 50%;
        background: rgba(255, 255, 255);
        opacity: 0.4;
        transform: translateX(-50%);
      }
      .gear-dot-hide {
        opacity: 0;
      }
    }

    .slider-value-no-max-btn {
      width: 270px;
      margin-right: 0px;
    }

    .slider-off-bg2,
    .slider-off-bg3,
    .slider-off-bg4,
    .slider-off-bg5 {
      background: rgba(0, 0, 0, 0.14);
    }
  }
  .footer-info {
    width: 234px;
    height: 13px;
    line-height: 13px;
    margin-top: 9px;
    margin-left: auto;
    margin-right: auto;
    font-size: 13px;
    font-family: @PingFangSC-Regular;
    color: rgba(255, 255, 255, 0.6);
  }
  .footer-info-no-max-btn {
    width: 264px;
    margin-left: 70px;
    margin-right: 15px;
  }
  .footer-info-polar {
    width: 260px;
  }
  .noBtn-footer {
    width: 282px;
    height: 13px;
    margin: 4px auto 0 auto;
    font-size: 13px;
    font-family: @PingFangSC-Regular;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.6);
  }
  .value-info {
    width: 30px;
    display: inline-block;
    white-space: nowrap;
    text-align: center;
    position: relative;
    color: rgba(255, 255, 255, 0.9);
  }
  .value-info-active {
    color: #ffffff;
  }
  .img-info {
    width: 137px;
    height: 8px;
    margin: 0 5px;
  }
}

.popup-card {
  /deep/ .van-slider__bar {
    background-color: #13bdc0 !important;
  }

  /deep/.van-slider {
    height: 9px !important;
    background-color: #e6e5e6 !important;
  }

  .content-info {
    .slider-value {
      background-color: transparent;
      width: 235px;
      height: 12px;
      margin: 8.5px 5px 8.5px 0px;
      padding: 0;
      box-sizing: unset;
    }
  }

  .btn-bg {
    background-color: #ffffff !important;
    box-shadow: 0px 6px 10px 0px rgba(0, 0, 0, 0.1);
  }

  .circleContainer {
    width: 100% !important;

    .insert {
      background: transparent !important;
      height: 3px !important;
      width: 3px !important;
      border-radius: 50%;
      overflow: hidden;
      position: relative;
      z-index: 1;

      .circle {
        height: 3px !important;
        width: 3px !important;
        background: #ffffff;
      }
    }

    .slider-active > div {
      display: block;
      background: #ffffff !important;
    }

    .insert:first-child {
      left: 8px;
    }
    .insert:last-of-type {
      right: 8px;
    }
  }
  .footer-info {
    color: #666666;
    margin-top: 7px;
  }
}

.stepless-popup-card {
  /deep/ .van-slider__bar {
    background-color: #13bdc0 !important;
  }

  /deep/.van-slider {
    height: 7px !important;
    background-color: transparent !important;
  }

  .content-info {
    .slider-value {
      height: 21px;
      width: 290px;
      background: #e0dfe1;
    }
  }

  .footer-info {
    width: 278px;
    color: #666666;
    margin-top: 7px;
    margin-left: 50px;
  }
}
/* 滑块 1:1：白色横向圆角胶囊 + 三道细握持线 */
.slider-thumb {
  .grip {
    height: 7px;
  }
}
</style>
