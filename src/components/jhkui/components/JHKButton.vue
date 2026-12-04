<template>
  <button
    type="button"
    :class="[
      brandTheme ? brandTheme : '',
      'jhk-button',
      type ? 'jhk-button--' + type : '',
      size ? 'jhk-button--' + size : '',
      {
        'jhk-button--disabled': disabled,
        'is-text': isText,
        android: isAndroid,
        ios: isIOS,
      },
    ]"
    :style="customStyle"
    @click="handleClick"
    @touchstart="handleTouchStart"
  >
    <slot />
  </button>
</template>
<script setup>
import { computed } from 'vue';
import native from '@aiot-jhk/native';
import { setAttributeDefault } from '../utils/theme';
const { isIOS } = native;
const isAndroid = !isIOS;
const props = defineProps({
  // 默认弱化按钮
  type: {
    type: String,
    default: 'default',
  },
  // 默认大尺寸
  size: {
    type: String,
    default: 'large', // 默认大尺寸
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  isText: {
    type: Boolean,
    default: false,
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
  // 自定义样式优先覆盖组件内部类样式
  borderColor: {
    type: String,
    default: '',
  },
  backgroundColor: {
    type: String,
    default: '',
  },
  textColor: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['click', 'touchstart']);

// 根据传入属性计算的行内样式对象；传入值优先于默认/主题样式
const customStyle = computed(() => {
  const style = {};
  if (props.backgroundColor) {
    style.backgroundColor = props.backgroundColor;
    style.backgroundImage = 'none';
  }
  if (props.borderColor) {
    // 原先设置在元素本身的 borderColor 无法覆盖伪元素 ::after
    // 因此使用 CSS 变量让 less 定义的伪元素也能读取
    style['--jhk-button-border-color'] = props.borderColor;
    // style.borderColor = props.borderColor;
  }
  if (props.textColor) {
    style.color = props.textColor;
  }
  return style;
});

const handleClick = (e) => {
  emit('click', e);
};
const handleTouchStart = () => {
  emit('touchstart');
};
setAttributeDefault(props.supportedSkin, '.jhk-button');
</script>
<style lang="less" scoped>
@import './JHKButton.less';
</style>
