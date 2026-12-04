<template>
  <div
    class="swipe-content jhk-warning-card"
    @click="toDetail"
    :class="[brandTheme, backgroundClass(), { 'swipe-content-middle': bigIcon && !isMultiLine }]"
    :style="backgroundColor ? { backgroundColor } : null"
  >
    <template v-if="text">
      <div
        class="warn-img"
        :class="{ 'warn-img-big': bigIcon && isMultiLine, 'warn-img-middle': bigIcon && !isMultiLine }"
      >
        <slot name="leftIcon">
          <img
            v-if="brandTheme === 'asko'"
            class="warn-icon"
            :src="type === 'info' ? INFO_PNG : WARN_PNG_ASKO"
            alt=""
          />
          <img
            v-else-if="isDarkTheme(props.supportedSkin) && type === 'warning'"
            class="warn-icon"
            :src="WARN_PNG_ASKO"
            alt=""
          />
          <img v-else class="warn-icon" :src="type === 'info' ? INFO_PNG : WARN_PNG" alt="" />
        </slot>
      </div>
      <div class="warn-text" ref="textRef">{{ text }}</div>
      <div v-if="showOtherButton" class="other-button" @click.stop="clickOther">{{ buttonText }}</div>
      <img v-if="showArrow" class="warn-right" :src="RIGHT_ICON" alt="" />
      <img v-else-if="showClose" class="warn-right" :src="CLOSE_ICON" @click.stop="closeWarning" alt="" />
      <slot name="icon" v-else />
    </template>
  </div>
</template>

<script setup>
import RIGHT_ICON from '../assets/images/right-icon.png';
import CLOSE_ICON from '../assets/images/close.png';
import INFO_PNG from '../assets/images/info.png';
import WARN_PNG from '../assets/images/warn.png';
import WARN_PNG_ASKO from '../assets/images/warn-asko.png';
import { isDarkTheme, setAttributeDefault } from '../utils/theme';
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';

const props = defineProps({
  // 提示\告警文案
  text: {
    type: String,
    default: '',
  },
  // 告警类型:提示：info,告警:warning，默认告警
  type: {
    type: String,
    default: 'warning',
  },
  // 是否可跳转
  showArrow: {
    type: Boolean,
    default: false,
  },
  // 是否可关闭
  showClose: {
    type: Boolean,
    default: false,
  },
  // 是否展示其他按钮
  showOtherButton: {
    type: Boolean,
    default: false,
  },
  // 其他按钮文案
  buttonText: {
    type: String,
    default: '去查看',
  },
  // 主题类型默认为空，
  // 'asko'：ASKO设备,'gorenje'：gorenje设备
  brandTheme: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  // 自定义背景色：有值时通过行内 style 覆盖 type/品牌背景，backgroundClass 跳过 type class（避免 .swipe-content-info 的 !important 冲突）
  backgroundColor: {
    type: String,
    default: '',
  },
  // 是否使用大尺寸图标（跟随文案行数自适应）：单行文案 24×24（.warn-img-middle），
  // 两行及以上文案 28×28（.warn-img-big）。组件默认 .warn-img 容器为 16×16。
  // 传入 #leftIcon slot 大图时需置为 true，避免图片从 16px 容器中溢出导致图标位置不正。
  bigIcon: {
    type: Boolean,
    default: false,
  },
});

// ========== 图标尺寸跟随文案行数自适应 ==========
// 单行文案 → 24×24；两行及以上 → 28×28。
// 通过测量 .warn-text 实际渲染高度按实际 lineHeight 换算行数，
// 不依赖固定 px 阈值（vw 适配机型上行高会随视口缩放，固定阈值会误判）。
const textRef = ref(null);
const isMultiLine = ref(false);

// 防抖标志：图标尺寸变化会引起文本区宽度变化（16↔24↔28 差值），可能导致
// 行数在临界文案处来回切换 → 图标尺寸来回抖动。处理：仅由 text/按钮变化触发重测，
// 图标自身尺寸变化引起的 ResizeObserver 回调在下一帧锁定后忽略。
let isMeasuring = false;
const measureLines = () => {
  if (!textRef.value) {
    return;
  }
  isMeasuring = true;
  requestAnimationFrame(() => {
    if (textRef.value) {
      // 按实际 lineHeight 换算行数：px 阈值在 vw 适配机型（视口>375）上
      // 会被放大行高误判成多行，实际渲染值与视口缩放无关
      const lh = parseFloat(getComputedStyle(textRef.value).lineHeight);
      isMultiLine.value = Math.round(textRef.value.offsetHeight / lh) > 1;
    }
    isMeasuring = false;
  });
};

// text 或右侧按钮/箭头变化时重测（按钮占宽影响换行）
watch(
  () => [props.text, props.showOtherButton, props.showArrow, props.showClose],
  () => {
    nextTick(measureLines);
  },
  { immediate: true },
);

let resizeObserver = null;
onMounted(() => {
  if (textRef.value && typeof ResizeObserver !== 'undefined') {
    // 容器宽度变化（如横竖屏、窗口调整）也会影响换行，需要监听；
    // 但要过滤掉图标尺寸变化引发的连带尺寸变化（isMeasuring 期间跳过）
    resizeObserver = new ResizeObserver(() => {
      if (!isMeasuring) {
        measureLines();
      }
    });
    resizeObserver.observe(textRef.value);
  }
  measureLines();
});
onBeforeUnmount(() => {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
});

const emit = defineEmits(['click', 'close', 'clickOther']);

const backgroundClass = () => {
  if (props.backgroundColor) {
    return '';
  }
  if (props.type === 'info') {
    if (props.brandTheme === 'asko') {
      return 'asko-info swipe-content-info';
    } else if (props.brandTheme === 'gorenje') {
      return 'gorenje-info swipe-content-info';
    }
    return 'swipe-content-info';
  }
  return '';
};
const toDetail = () => {
  // 2024/7/29 存在即可进入详情也可以点击关闭的情况，删除该逻辑。
  // if (props.showClose) {
  //   return;
  // }
  emit('click');
};
const closeWarning = () => {
  emit('close');
};
const clickOther = () => {
  emit('clickOther');
};
setAttributeDefault(props.supportedSkin, '.jhk-warning-card');
</script>

<style lang="less" scoped>
@import './JHKWarningCard.less';
</style>
