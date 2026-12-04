<template>
  <Dialog
    class="my-dialog"
    v-model="showDialog"
    :title="title"
    :show-cancel-button="showCancelButton"
    :confirm-button-text="confirmButtonText"
    :confirm-button-color="confirmButtonColor"
    :cancel-button-text="cancelButtonText"
    :cancel-button-color="cancelButtonColor"
    close-on-popstate
    :close-on-click-overlay="closeOnClickOverlay"
    get-container="body"
    @cancel="emit('cancel')"
    @close="emit('close')"
    @confirm="emit('confirm')"
  >
    <div class="dialog-content">
      <div v-if="dialogContent.length" class="content">
        <div v-for="item in dialogContent" :key="item.key" class="content-warp">
          <div class="content-label">
            <img class="content-label-img" v-if="desc" :src="item.icon" />
            <span class="content-label-title">{{ item.label }}</span>
          </div>
          <div class="content-desc">{{ item.desc }}</div>
        </div>
      </div>
      <div v-else class="custom-content">
        <slot name="custom-content" />
      </div>
    </div>
  </Dialog>
</template>

<script setup>
import { ref, watch } from 'vue';
import { Dialog } from 'vant';

const props = defineProps({
  show: {
    type: Boolean,
    default: true,
  },
  showCancelButton: {
    type: Boolean,
    default: true,
  },
  closeOnClickOverlay: {
    type: Boolean,
    default: true,
  },
  title: {
    type: String,
    default: '弹框标题',
  },
  confirmButtonText: {
    type: String,
    default: '知道了',
  },
  confirmButtonColor: {
    type: String,
    default: 'var(--component-button-confirm)',
  },
  cancelButtonText: {
    type: String,
    default: '取消',
  },
  cancelButtonColor: {
    type: String,
    default: 'var(--component-button-cancel)',
  },
  dialogContent: {
    type: Array,
    default: () => [],
  },
});

const showDialog = ref(false);
const emit = defineEmits(['cancel', 'close', 'confirm']);

watch(
  () => props.show,
  (val) => {
    showDialog.value = val;
  },
);
</script>
<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';

.my-dialog {
  width: 280px;

  .dialog-content {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 4px 24px 0 24px;
    line-height: 25px;
    max-height: 400px;
    font-size: 16px;
    font-weight: 500;

    .content {
      max-height: 320px;
      overflow: auto;
      width: 100%;
      margin-bottom: 10px;

      &-warp {
        margin: 16px 0;
      }

      &-label {
        display: flex;

        &-img {
          width: 24px;
          height: 24px;
          margin-right: 3px;
        }

        &-title {
          font-family: @PingFangSC-Medium;
          font-size: 15px;
          color: #333333;
          letter-spacing: 0;
          text-align: center;
          line-height: 21px;
          font-weight: 500;
        }
      }

      &-desc {
        margin-top: 6px;
        font-size: 14px;
        color: #858585;
        letter-spacing: 0;
        line-height: 18px;
        font-weight: 400;
      }
    }
  }
}

/deep/ .van-dialog__header {
  font-family: @PingFangSC-Medium;
  font-size: 16px;
  color: #333333;
  letter-spacing: 0;
  text-align: center;
  line-height: 21px;
  font-weight: 500;
}

.custom-content {
  margin-top: 10px;
  margin-bottom: 20px;
}
</style>
