<template>
  <div class="pop-up-container">
    <!-- closeable -->
    <van-popup
      :key="popKey"
      :closeable="closeable"
      round
      :close-icon="iconClose"
      position="bottom"
      v-model="state.showPop"
      :overlay-style="{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }"
      @click-overlay="onClickOverlay"
      @click-close-icon="onClickOverlay"
      :get-container="getContainer"
    >
      <div v-if="isDefinedTop">
        <slot name="is-defined-top" />
      </div>
      <div class="top" v-else>
        <div class="title">{{ functionName }}</div>
      </div>
      <div class="middle">
        <slot name="middle-content" />
      </div>
      <div v-if="showBottom" class="ios-safe-bottom" />
    </van-popup>
  </div>
</template>
<script setup>
import { reactive, watch } from 'vue';
import iconClose from '@/assets/images/common/popover-close.png';

const props = defineProps({
  showPopUp: {
    type: Boolean,
    default: false,
  },
  functionName: {
    type: String,
    default: '',
  },
  popKey: {
    type: String,
    default: '1',
  },
  closeable: {
    type: Boolean,
    default: false,
  },
  isDefinedTop: {
    type: Boolean,
    default: false,
  },
  getContainer: {
    type: String,
    default: '#app',
  },
  showBottom: {
    type: Boolean,
    default: true,
  },
});
const state = reactive({
  showPop: false,
});
watch(
  () => props.showPopUp,
  (newVal) => {
    state.showPop = newVal;
  },
);

const emit = defineEmits(['onClickClose']);
const onClickOverlay = () => {
  emit('onClickClose');
};
</script>
<style lang="less" scoped>
.top {
  padding-top: 19px;
  padding-left: 28px;
  font-size: 15px;
  color: #1a1a1a;
  font-weight: 500;
}
.middle {
  padding: 20px 16px 36px;
}
</style>
