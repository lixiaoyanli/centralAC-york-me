<template>
  <div class="pop-up-container">
    <van-popup
      round
      position="bottom"
      v-model="state.showPop"
      :overlay-style="{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }"
      @click-overlay="onClickOverlay"
    >
      <div class="top">
        <div class="top-cancel-btn" @click.stop="onClickOverlay">取消</div>
        <div class="title">{{ popUpTitle }}</div>
        <div class="top-confirm-btn" @click.stop="emit('onConfirmClick')">确定</div>
      </div>
      <div class="middle">
        <slot name="middle-content" />
      </div>
      <div class="ios-safe-bottom" />
    </van-popup>
  </div>
</template>
<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
  showPopUp: {
    type: Boolean,
    default: false,
  },
  popUpTitle: {
    type: String,
    default: '',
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

const emit = defineEmits(['onClickClose', 'onConfirmClick']);
const onClickOverlay = () => {
  emit('onClickClose');
};
</script>
<style lang="less" scoped>
.top {
  display: flex;
  justify-content: space-between;
  padding: 15px 20px 8px;
  font-size: 16px;
  color: #000000;
  text-align: center;
  line-height: 51px;
  font-weight: 500;
}
.top-cancel-btn {
  color: #999999;
  font-weight: 400;
}
.top-confirm-btn {
  color: #13bdc0;
}
.middle {
  margin-bottom: 30px;
}
</style>
