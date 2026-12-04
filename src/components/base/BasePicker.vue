<template>
  <van-popup :value="showPicker" round position="bottom" @click-overlay="onCancel">
    <van-picker
      class="picker-container"
      :title="title"
      show-toolbar
      swipe-duration="300"
      :columns="columns"
      :default-index="defaultIndex"
      :visible-item-count="visibleItemCount"
      :confirm-button-text="confirmButtonText"
      :cancel-button-text="cancelButtonText"
      @cancel="onCancel"
      @confirm="onConfirm"
    />
  </van-popup>
</template>
<script setup>
defineProps({
  showPicker: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  columns: {
    type: Array,
  },
  defaultIndex: {
    type: Number,
    default: 0,
  },
  visibleItemCount: {
    type: Number,
    default: 5,
  },
  confirmButtonText: {
    type: String,
    default: '确定',
  },
  cancelButtonText: {
    type: String,
    default: '取消',
  },
});
const emit = defineEmits(['onCancel', 'onConfirm']);
const onConfirm = (value) => {
  emit('onConfirm', value);
};
const onCancel = () => {
  emit('onCancel');
};
</script>
<style lang="less" scoped>
.picker-container {
  width: 375px;
  height: 309px;

  /deep/ .van-picker__title {
    font-family: @PingFangSC-Medium;
    font-size: 16px;
    color: #000000;
    line-height: 25.5px;
    font-weight: 500;
  }
  /deep/ .van-picker__cancel,
  /deep/ .van-picker__confirm {
    font-family: @PingFangSC-Regular;
    font-size: 16px;
    line-height: 25.5px;
    font-weight: 400;
    padding-left: 20px;
    padding-right: 20px;
  }
  /deep/ .van-picker__confirm {
    font-weight: 500;
  }
  /deep/ .van-picker-column__item {
    font-family: @PingFangSC-Regular;
    font-size: 18px;
    color: #1a1a1a;
    font-weight: 400;
  }
  /deep/ .van-picker-column__item--selected {
    font-size: 21px;
    width: 280px;
    height: 44px;
    border-radius: 12px;
    margin-left: auto;
    margin-right: auto;
  }
  //选中区域固定展示
  /deep/.van-picker__frame {
    background: rgba(153, 153, 153, 0.1);
    border-radius: 9px;
  }

  // 选中区域去掉线条
  /deep/.van-hairline-unset--top-bottom::after {
    border-width: 0px;
  }
}
</style>
