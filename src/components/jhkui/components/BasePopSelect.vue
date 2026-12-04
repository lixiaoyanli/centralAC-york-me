<template>
  <div id="select_pop">
    <van-popup
      round
      position="bottom"
      :value="showSelect"
      :overlay-style="{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }"
      @click-overlay="onCancel"
      get-container="body"
      class="pop-up-select"
    >
      <div class="select-title">
        <span class="select-title-left" @click="onCancel">
          {{ cancelButtonText }}
        </span>
        <span class="select-title-center">{{ title }}</span>
        <span class="select-title-right" />
      </div>

      <div class="middle">
        <div class="select-content">
          <div
            v-for="(item, index) in columns"
            :key="index"
            class="flex-spacebetween-center select-cell"
            @click="onConfirm(item)"
          >
            <div>
              {{ item.text }}
            </div>
            <img v-if="item.value === value" :src="SELECTED_IMG" class="select-img" />
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import SELECTED_IMG from '../assets/images/selected.png';

defineProps({
  showSelect: {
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
  value: {
    type: [Number, String],
    default: 0,
  },
  cancelButtonText: {
    type: String,
    default: '返回',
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
@import '../assets/css/JHKBrandThemeLess.less';

.pop-up-select {
  background-color: #f7f6f8 !important;
  height: 570px;
}
.top {
  padding-top: 19px;
  padding-left: 28px;
  font-size: 15px;
  color: #1a1a1a;
  font-weight: 500;
}
/deep/ .middle {
  height: calc(100% - 100px);
  overflow: auto;
  padding: 0px 16px 30px 16px;
}
.select-title {
  line-height: 16px;
  display: flex;
  justify-content: space-between;
  margin: 0 20px;
  height: 54px;
  align-items: center;

  &-left {
    width: 50px;
    font-size: 16px;
    color: #999999;
    text-align: center;
    font-weight: 400;
  }

  &-center {
    font-size: 16px;
    color: #000000;
    text-align: center;
    font-weight: 500;
  }

  &-right {
    width: 50px;
    font-size: 16px;
    color: @system-high-light-color;
    text-align: center;
    font-weight: 500;
  }
}
.select-img {
  width: 20px;
  height: 20px;
  margin-right: 16px;
}
.select-content {
  background: #ffffff;
  border-radius: 12px;

  .select-cell {
    height: 52px;
    font-size: 16px;
    color: #1a1a1a;
    position: relative;
    font-weight: 400;
    padding: 0 4px 0 15px;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0.5px;
      height: 1px;
      transform: scale(1, 0.5);
      background-color: #ebebeb;
      width: 100%;
    }
    &:last-child::after {
      content: none !important;
    }
  }
}
</style>
