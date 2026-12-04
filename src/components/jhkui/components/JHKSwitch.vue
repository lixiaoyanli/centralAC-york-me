<template>
  <van-switch
    v-if="!loading"
    :class="[
      'jhk-switch',
      {
        'jhk-switch-on': value,
        'jhk-switch-large': size === 'large',
        'jhk-switch-small': size === 'small',
      },
    ]"
    :style="switchStyle"
    :value="value"
    :active-color="activeColor"
    :inactive-color="inActiveColor"
    size="7.2vw"
    @input="changeStatus"
  />
  <div
    v-else
    :class="[
      'jhk-switch',
      {
        'jhk-switch-on': value,
        'jhk-switch-large': size === 'large',
        'jhk-switch-small': size === 'small',
      },
    ]"
  >
    <div class="loading-con">
      <img class="loading-icon" :src="SWITCH_ON_DEFAULT" alt="" />
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { BRAND_THEME } from '../utils/const.js';
import { setAttributeDefault } from '../utils/theme';
import SWITCH_ON_DEFAULT from '../assets/images/default/loading.png';

const props = defineProps({
  value: {
    type: Boolean,
    default: false,
    required: true,
  },
  brandTheme: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    // 可选值：small, large
    default: 'large',
  },
  // loading效果
  loading: {
    type: Boolean,
    default: false,
  },
});
const emits = defineEmits(['change']);

const activeColor = computed(() => {
  if (props.brandTheme === BRAND_THEME.asko) {
    return '#D61029';
  }
  if (props.brandTheme === BRAND_THEME.gorenje) {
    return '#00B9AD';
  }
  if (props.brandTheme === BRAND_THEME.asko) {
    return '#d19744';
  }
  return '';
});

const inActiveColor = computed(() => {
  if (props.brandTheme === BRAND_THEME.asko) {
    return 'rgba(255, 255, 255, 0.2)';
  }
  return '';
});

// 根据品牌动态设置开关样式
const switchStyle = computed(() => {
  if (!props.value) {
    return {};
  }

  // 约克品牌使用渐变色
  if (props.brandTheme === BRAND_THEME.york) {
    return {
      background: 'linear-gradient(180deg, #f2c585 0%, #d19744 100%)',
    };
  }

  // 其他品牌返回空，使用 activeColor
  return {};
});

const changeStatus = (e) => {
  emits('change', e);
  emits('changeTarget', !e);
};

setAttributeDefault(props.supportedSkin, '.jhk-switch');
</script>
<style scoped lang="less">
@import '../assets/css/JHKBrandThemeLess.less';
/* 定义旋转关键帧 */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.loading-con {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  .loading-icon {
    width: 14px;
    height: 14px;
    /* ✅ 三个优化一起上 */
    will-change: transform;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    transform: translateZ(0);
    contain: layout style paint;
    animation: spin 0.8s linear infinite;
  }
}

.jhk-switch.van-switch {
  display: block;
  position: relative;
  border: none;
  box-sizing: border-box;
}

.jhk-switch-large {
  width: 54px;
  height: 24px;
  border-radius: 12px;

  &.van-switch /deep/.van-switch__node {
    width: 32px;
    height: 20px;
    box-shadow: none;
    top: 50%;
    transform: translateY(-50%);
    margin: 0 2px;
    border: none;
    box-sizing: border-box;
    border-radius: 9.89px;
  }

  &.van-switch--on /deep/.van-switch__node {
    transform: translate(18px, -50%);
  }
}

.jhk-switch-small {
  width: 45px;
  height: 20px;
  border-radius: 10px;

  &.van-switch /deep/.van-switch__node {
    width: 26.6px;
    height: 16.6px;
    box-shadow: none;
    top: 50%;
    transform: translateY(-50%);
    margin: 0 1.6px;
    border: none;
    box-sizing: border-box;
    border-radius: 9.89px;
  }

  &.van-switch--on /deep/.van-switch__node {
    transform: translate(15px, -50%);
  }
}

.jhk-switch {
  background: var(--component-switch-unactive-background);
}
.jhk-switch-on {
  background: var(--component-switch-active-background);
}

.jhk-switch.van-switch {
  border-radius: 12px;
}
</style>
