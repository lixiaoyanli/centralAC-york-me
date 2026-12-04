<template>
  <van-dialog
    class="my-dialog"
    :value="show"
    show-cancel-button
    :confirm-button-text="confirmButtonText"
    :confirm-button-color="confirmButtonColor"
    :cancel-button-text="cancelButtonText"
    :cancel-button-color="cancelButtonColor"
    close-on-popstate
    get-container="body"
    @cancel="emit('cancel')"
    @confirm="(emit('confirm'), emit('cancel'))"
  >
    <div class="dialog-content">{{ contentText }}</div>
  </van-dialog>
</template>
<script setup>
defineProps({
  show: {
    type: Boolean,
    default: true,
  },
  confirmButtonText: {
    type: String,
    default: '确定',
  },
  confirmButtonColor: {
    type: String,
    default: '#13BDC0',
  },
  cancelButtonText: {
    type: String,
    default: '取消',
  },
  cancelButtonColor: {
    type: String,
    default: '#666666',
  },
  contentText: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['cancel', 'confirm']);
</script>
<style lang="less" scoped>
.my-dialog {
  width: 280px;
  height: 149px;
  .dialog-content {
    font-family: PingFangSC-Medium, Helvetica, Arial, Verdana, Tahoma, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 24px;
    line-height: 1.4;
    width: 232px;
    height: 50px;
    font-size: 16px;
    color: #333333;
    text-align: center;
    font-weight: 500;
  }
}
</style>
