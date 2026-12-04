<template>
  <van-dialog
    v-model:show="showDialog"
    title="智慧人感功能开启后，空调将在"
    confirm-button-text="确定"
    confirm-button-color="#DBA251"
    cancel-button-text="取消"
    cancel-button-color="rgba(255, 255, 255, 0.92)"
    show-cancel-button
    @confirm="onConfirm"
    @cancel="onCancel"
    class="human-presence-confirm-pop"
    get-container="body"
  >
    <div class="human-presence-confirm-content">
      <div class="confirm-item">
        <img :src="humanAbsent" alt="" />
        <div>无人时自动运行人感节能模式</div>
      </div>
      <div class="confirm-item">
        <img :src="humanPresent" alt="" />
        <div>有人时自动运行人感舒适模式</div>
      </div>
      <div class="confirm-tip">
        <div>功能开启后无法手动设置参数，</div>
        <div>确定要开启智慧人感功能吗？</div>
      </div>
    </div>
  </van-dialog>
</template>

<script setup>
import { watch, ref } from 'vue';
import { useStore } from '@/hooks/vueApi';
import humanAbsent from '@/assets/images/humanPresence/humanAbsent.png';
import humanPresent from '@/assets/images/humanPresence/humanDetected.png';

const props = defineProps({
  showPopUp: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['onConfirm', 'onCancel']);

const store = useStore();

const showDialog = ref(props.showPopUp);

// 同步 props.showPopUp 到 showDialog
watch(
  () => props.showPopUp,
  (newVal) => {
    showDialog.value = newVal;
  },
  { immediate: true },
);

watch(showDialog, (newVal) => {
  if (!newVal) {
    emit('onCancel');
  }
});

const onConfirm = () => {
  emit('onConfirm');
  showDialog.value = false;
};

const onCancel = () => {
  emit('onCancel');
  showDialog.value = false;
};

// 离线时自动关闭弹窗
watch(
  () => store.getters.onlineStatus,
  (val) => {
    if (!val && props.showPopUp) {
      onCancel();
    }
  },
);
</script>

<style lang="less" scoped>
.human-presence-confirm-content {
  .confirm-item {
    display: flex;
    justify-content: center;
    align-items: center;
    width: fit-content;
    height: 43px;
    padding: 0 16px;
    margin: 24px auto 0 auto;
    background: rgba(82, 89, 104, 0.1);
    border-radius: 16px;
    font-size: 15px;
    font-family: @PingFangSC-Regular;
    color: rgba(255, 255, 255, 0.92);
    img {
      width: 19px;
      height: 19px;
      margin-right: 7px;
    }
    &:nth-child(2) {
      margin-top: 8px;
    }
  }

  .confirm-tip {
    margin-top: 31px;
    margin-bottom: 24px;
    font-size: 14px;
    line-height: 18px;
    font-family: @PingFangSC-Regular;
    color: rgba(255, 255, 255, 0.92);
    text-align: center;
    div + div {
      margin-top: 2px;
    }
  }
}
.human-presence-confirm-pop {
  background-color: #2e3136;
  border-radius: 20px;
}
.human-presence-confirm-pop /deep/ .van-dialog__header {
  padding: 32px 21.5px 0 21.5px;
  color: rgba(255, 255, 255, 0.92);
  font-family: @PingFangSC-Medium;
  font-size: 16px;
  font-weight: 500;
  line-height: 22.5px;
}
.human-presence-confirm-pop /deep/ .van-button--default {
  background-color: #2e3136;
}
.human-presence-confirm-pop /deep/ .van-hairline--top::after {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border: none;
  border-top: 0.5px solid rgba(255, 255, 255, 0.08);
  transform: none;
}
.human-presence-confirm-pop /deep/ .van-hairline--left::after {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border: none;
  border-left: 0.5px solid rgba(255, 255, 255, 0.08);
  transform: none;
}
</style>
