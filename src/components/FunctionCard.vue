<template>
  <div
    class="work-modes-ls-item"
    :class="{ 'work-modes-ls-item-active': item.active && (powerOnOff || item.forceActive) }"
    @click="clickBtn(item.value, item)"
  >
    <div class="bg-color">
      <img class="bg-color-img" :src="imageSrc" alt="" />
    </div>
    <span class="work-modes-ls-item-name">{{ item.showInfo.title }}</span>
  </div>
</template>

<script setup>
import store from '@/store';
import { defineProps, computed } from 'vue';

import cold_white from '@/assets/images/modes/cold_white.png';
import cold from '@/assets/images/modes/cold.png';

const props = defineProps({
  item: {
    type: Object,
    default: null,
  },
  isActionsSupported: {
    type: Boolean,
    default: false,
  },
});

const imageSrc = computed(() => {
  const isActiveImg = props.item.active && (powerOnOff.value || props.item.forceActive);
  if (isActiveImg) {
    return props.item?.showInfo?.highLightPicUrl || cold_white;
  }
  return props.item?.showInfo?.defaultPicUrl || cold;
});

const emit = defineEmits(['clickBtn']);
function clickBtn(value, item) {
  emit('clickBtn', value, item);
}

const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});
</script>

<style lang="less" scoped>
.work-modes-ls-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 45px;

  .bg-color {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 56px;
    height: 56px;
    background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
    border-radius: 50%;
    margin: 13.5px 0 7px;

    .bg-color-img {
      width: 24px;
      height: 24px;
    }
  }

  .work-modes-ls-item-name {
    display: inline-block;
    height: 16.5px;
    line-height: 16.5px;
    white-space: nowrap;

    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    font-weight: 400;
  }
}

.work-modes-ls-item-active {
  .bg-color {
    opacity: 0.9;
    background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
    // box-shadow: 0 5.5px 11.5px 0 rgba(24,193,194,0.24);
  }

  .work-modes-ls-item-name {
    color: #ffffff;
  }
}
</style>
