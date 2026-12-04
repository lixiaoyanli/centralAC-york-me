<template>
  <div class="jhk-card-ex">
    <div class="jhk-card-ex-title">{{ item?.name }}</div>
    <div class="jhk-card-ex-icon" @click="onClick(item)" v-if="showIcon">
      <img :src="modelTip" alt="" />
    </div>
  </div>
</template>
<script setup>
import modelTip from '@/assets/images/model-tip.svg';

defineProps({
  item: {
    type: Object,
    default: () => ({}),
  },
  showIcon: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);
const onClick = (item) => {
  emit('onClick', item);
};
</script>
<style scoped lang="less">
.jhk-card-ex {
  display: flex;
  align-items: center;
  font-family: @PingFangSC-Regular;
  font-size: 12px;
  letter-spacing: 0;
  justify-content: center;
  font-weight: 400;
  height: 16.5px;
  line-height: normal;
  margin-top: 3.5px;

  &-icon {
    height: 14px;
    width: 14px;
    display: inline-block;
    vertical-align: middle;
    overflow: visible;
    line-height: 14px;
    flex: none;

    img {
      width: 100%;
      height: 100%;
      display: block;
      margin-top: -0.3px;
      margin-left: 4px;
    }
  }
}
</style>
