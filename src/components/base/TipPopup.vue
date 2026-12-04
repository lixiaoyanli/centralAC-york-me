<template>
  <!-- 右上角提示内容 -->
  <JHKDialog
    :show="show"
    :title="title"
    :showCancelButton="false"
    confirmButtonText="我知道了"
    @confirm="confirm"
    class="tip-info"
  >
    <div class="tip-container">
      <div class="text-box" v-for="(item, index) in options" :key="'text-box' + index">
        <div class="title font-bold ping-fang-sc" v-html="item?.name" />
        <div class="explain" v-html="item?.desc" />
      </div>
    </div>
  </JHKDialog>
</template>
<script setup>
import { JHKDialog } from '@/components/jhkui';
import { computed } from 'vue';
const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  list: {
    type: Array,
    default: () => [],
  },
});
const options = computed(() => {
  return props.list?.filter((i) => i?.desc);
});
const emit = defineEmits(['onConfirm']);

const confirm = () => {
  emit('onConfirm', false);
};
</script>
<style lang="less" scoped>
// 弹窗
.tip-container {
  box-sizing: border-box;
  text-align: left;

  .text-box {
    margin-bottom: 15px;

    .title {
      font-size: 14px;
    }

    .explain {
      font-size: 14px;
      color: #1a1a1a;
      margin-top: 8px;
    }
  }
}
</style>
