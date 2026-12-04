<template>
  <div>
    <div class="text-top">
      <div class="title">
        <slot />
      </div>
      <div v-if="isDefinedTop">
        <slot name="isDefinedTop" />
      </div>
    </div>
    <div class="main">
      <div :style="getBgWidth" :class="[columnNumber > 1 ? 'main-back' : 'one-back']">
        <slot name="main" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue';
import { getRealPixil } from '@/utils/style-tools';
const props = defineProps({
  isDefinedTop: {
    type: Boolean,
    default: false,
  },
  columnNumber: {
    type: Number,
    default: 1,
  },
});
const Width = props.columnNumber * getRealPixil(45) + (props.columnNumber + 1) * getRealPixil(28);
const minWidth = getRealPixil(343);
const padding4 = getRealPixil(28);
const padding3 = getRealPixil(40);
const padding2 = getRealPixil(76);
const computedStyle = (padding) => {
  return {
    width: `${Width}px`,
    minWidth: `${minWidth}px`,
    justifyContent: 'space-between',
    padding: `0 ${padding}px`,
  };
};
const getBgWidth = computed(() => {
  if (props.columnNumber >= 5) {
    return {
      width: `${Width}px`,
    };
  } else if (props.columnNumber === 4) {
    return computedStyle(padding4);
  } else if (props.columnNumber === 3) {
    return computedStyle(padding3);
  } else if (props.columnNumber === 2) {
    return computedStyle(padding2);
  } else {
    return 'one-back';
  }
});
</script>

<style lang="less" scoped>
.main {
  width: 343px;
  height: 92px;
  border-radius: 12px;
  background: rgba(82, 89, 104, 0.2);
  color: #535f77;
  overflow: auto;

  .main-back {
    height: 100%;
    display: flex;
    justify-content: space-evenly;
    box-sizing: border-box;
  }
  .one-back {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
  }
}
</style>
