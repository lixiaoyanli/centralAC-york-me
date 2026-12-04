<template>
  <img
    :class="{
      'jhk-switch-btn-small': size === 'small',
      'jhk-switch-btn-large': size === 'large',
    }"
    :src="imgSrc"
    alt=""
    @click="changeStatus"
  />
</template>
<script setup>
import { computed, ref, watch } from 'vue';
import SWITCH_ON from '../assets/images/switch-on.png';
import SWITCH_OFF from '../assets/images/switch-off.png';
import SWITCH_ON_DEFAULT from '../assets/images/default/switch-on.png';
import SWITCH_OFF_DEFAULT from '../assets/images/default/switch-off.png';
import SWITCH_ON_TRESOR from '../assets/images/tresor/switch-on.png';
import SWITCH_OFF_TRESOR from '../assets/images/tresor/switch-off.png';
import ASKO_SWITCH_ON from '../assets/images/asko-switch-on.png';
import ASKO_SWITCH_OFF from '../assets/images/asko-switch-off.png';
import YORK_SWITCH_ON from '../assets/images/switch-on-york.png';
import YORK_SWITCH_OFF from '../assets/images/switch-off-york.png';
import { setAttributeDefault } from '../utils/theme';
import { setImage } from '../hooks/use-remote-images';

const THEME_SWITCH_ON_MAP = {
  'images/default/switch-on.png': SWITCH_ON_DEFAULT,
  'images/tresor/switch-on.png': SWITCH_ON_TRESOR,
};
const THEME_SWITCH_OFF_MAP = {
  'images/default/switch-off.png': SWITCH_OFF_DEFAULT,
  'images/tresor/switch-off.png': SWITCH_OFF_TRESOR,
};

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
});

const SWITCH_OFF_PATH = setImage('images/{theme}/switch-off.png', props.supportedSkin);
const SWITCH_ON_PATH = setImage('images/{theme}/switch-on.png', props.supportedSkin);

const emits = defineEmits(['updateValue', 'change']);

const currentVal = ref(props.value);

watch(
  () => props.value,
  (val) => {
    currentVal.value = val;
  },
);

const imgSrc = computed(() => {
  if (props.brandTheme === 'asko') {
    return currentVal.value ? ASKO_SWITCH_ON : ASKO_SWITCH_OFF;
  }
  if (props.brandTheme === 'york') {
    return currentVal.value ? YORK_SWITCH_ON : YORK_SWITCH_OFF;
  }
  if (props.supportedSkin) {
    return currentVal.value
      ? THEME_SWITCH_ON_MAP[SWITCH_ON_PATH.value] || SWITCH_ON_DEFAULT
      : THEME_SWITCH_OFF_MAP[SWITCH_OFF_PATH.value] || SWITCH_OFF_DEFAULT;
  }
  return currentVal.value ? SWITCH_ON : SWITCH_OFF;
});
const changeStatus = () => {
  emits('updateValue', currentVal.value);
  emits('change', currentVal.value);
};
setAttributeDefault(props.supportedSkin, '.jhk-switch-btn');
</script>
<style scoped lang="less">
.jhk-switch-btn {
  width: 37.5px;
  height: 19px;
}
.jhk-switch-btn-small {
  width: 54px;
  height: 24px;
}
</style>
