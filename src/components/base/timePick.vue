<template>
  <van-picker
    ref="timePicker"
    class="pikerCustomerSup"
    :columns="columns"
    :visible-item-count="5"
    @change="timePickerChange"
  />
</template>

<script setup>
import { watch, ref, nextTick } from 'vue';

const props = defineProps({
  value: Array,
});
const timePicker = ref();
const columns = [
  { values: Array.from({ length: 24 }, (value, index) => (index < 10 ? `0${index}` : String(index))) },
  { values: Array.from({ length: 60 }, (value, index) => (index < 10 ? `0${index}` : String(index))) },
];
watch(
  () => props.value,
  (value) => {
    if (value && value.length) {
      nextTick(() => {
        timePicker.value.setIndexes(value);
      });
    }
  },
  { immediate: true },
);
const emit = defineEmits(['change', 'input']);
const timePickerChange = (picker, value, index) => {
  console.log(picker, value, index);
  emit('change', picker, value, index);
  emit('input', value);
};
</script>

<style lang="less" scoped>
.pikerCustomerSup {
  display: block;
}

.pikerCustomerSup /deep/ .van-hairline-unset--top-bottom {
  background: #f5f5f5;
  border-radius: 9px;
  /* padding: 2px 0; */
  height: 48px !important;
  width: 312px;
  left: 50%;
  margin-left: -156px;
  margin-top: -1px;
}

.pikerCustomerSup /deep/ .van-picker__mask {
  background-size: 100% 70px !important;
}

.pikerCustomerSup /deep/ .van-picker__columns > .van-picker-column:first-child .van-ellipsis {
  margin-left: 60px;
}

.pikerCustomerSup /deep/ .van-picker__columns > .van-picker-column:nth-child(2) .van-ellipsis {
  margin-right: 60px;
}

.pikerCustomerSup /deep/ .van-hairline-unset--top-bottom::after {
  border: none;
  content: '时';
  font-size: 16px;
  color: #1a1a1a;
  line-height: 48px;
  height: 48px;
  vertical-align: middle;
  font-weight: 500;
  transform: none;
  top: 1px;
  bottom: 1px;
  right: 0;
  left: 125px;
}

.pikerCustomerSup /deep/ .van-hairline-unset--top-bottom::before {
  content: '分';
  font-size: 16px;
  color: #1a1a1a;
  line-height: 48px;
  height: 48px;
  vertical-align: middle;
  font-weight: 500;
  position: absolute;
  top: 1.5px;
  bottom: 0;
  right: 75px;
}

.pikerCustomerSup /deep/ .van-picker-column {
  z-index: 3;
  position: relative;
}

.pikerCustomerSup /deep/ .van-picker__mask {
  z-index: 4;
}

.pikerCustomerSup /deep/ .van-picker-column__item--selected {
  font-size: 20px;
  color: #1a1a1a;
  text-align: center;
  font-weight: 500;
}
</style>
