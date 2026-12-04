<template>
  <div :class="getClass">
    <div class="inner" @click="addTo">
      <slot name="left" class="base-left">
        <div class="left-value">{{ leftValue }}</div>
      </slot>
      <div class="flex-spacebetween-center" v-if="!rightType">
        <slot name="right" />
      </div>
      <div v-if="rightType == 1" class="right-multiple">
        <span>{{ rightValue }}</span>
        <img v-if="showArrow" class="arrow-img" :src="rightArrowImg" />
      </div>
      <div v-if="rightType == 2">
        <slot name="brand" />
      </div>
    </div>
  </div>
</template>

<script setup>
import rightArrowImg from '@/assets/images/arrow.png';
import { computed } from 'vue';
const emit = defineEmits(['addTo']);
const props = defineProps({
  leftValue: {
    type: String,
    default: '',
  },
  rightType: {
    type: Number,
    default: 0,
  },
  rightValue: {
    type: String,
    default: '',
  },
  showArrow: {
    type: Boolean,
    default: true,
  },
  isTop: {
    //上圆弧
    type: Boolean,
    default: false,
  },
  isBottom: {
    //下圆弧
    type: Boolean,
    default: false,
  },
  identityTag: {
    type: String,
    default: '',
  },
  // 全圆弧
  isAllCornerRadius: {
    type: Boolean,
    default: false,
  },
});
const getClass = computed(() => {
  if (props.isTop) {
    return 'base-text-top';
  } else if (props.isBottom) {
    return 'base-text-bottom';
  } else if (props.isAllCornerRadius) {
    return 'base-text-radius';
  }
  return 'base-text';
});
const addTo = () => {
  emit('addTo', props.identityTag);
};
</script>

<style lang="less" scoped>
.base-text,
.base-text-top,
.base-text-bottom,
.base-text-radius {
  height: 52px;
  background: #ffffff;
  margin: 0 14px;
  .inner {
    height: 100%;
    padding: 0px 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .left-value {
      font-size: 16px;
      color: #1a1a1a;
      letter-spacing: 0;
      font-weight: 400;
    }
  }
  .right-multiple {
    align-items: center;
    display: flex;
    font-size: 15px;
    color: #666666;
    letter-spacing: 0;
    font-weight: 400;
    max-width: 65%;
    .arrow-img {
      margin-left: 10px;
      width: 10px;
      height: 16px;
      margin-top: -2px;
    }
  }
}
.base-text,
.base-text-bottom {
  position: relative;
  // border-top: 0.5px solid #ebebeb;
}
.base-text-bottom::before,
.base-text::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 0;
  bottom: auto;
  right: 4px;
  height: 0.5px;
  background-color: #ebebeb;
}
.base-text-top {
  border-radius: 12px 12px 0 0;
}
.base-text-bottom {
  border-radius: 0 0 12px 12px;
}
.base-text-radius {
  border-radius: 12px;
}
</style>
