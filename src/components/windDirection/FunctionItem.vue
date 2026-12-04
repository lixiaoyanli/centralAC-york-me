<template>
  <div class="content" :class="{ active: props.active && powerOn }" @click="clickBtn">
    <slot />
    <div class="bg-color">
      <img class="bg-color-img" :src="icon" alt="" />
    </div>
    <span class="name">{{ props.name }}</span>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue';
import store from '@/store';

const props = defineProps({
  icon: {
    type: String,
    default: '',
  },
  activeIcon: {
    type: String,
    default: '',
  },
  /**
   * 功能标记,用于全局哈利调用功能
   */
  functionCode: {
    type: String,
    default: '',
  },
  name: {
    type: String,
    default: '',
  },
  active: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);
const clickBtn = () => {
  emit('click');
};
const powerOn = computed(() => {
  return store.getters.powerOnOff && store.getters.onlineStatus;
});

const icon = computed(() => {
  if (props.active && powerOn.value) {
    return props.activeIcon;
  }
  return props.icon;
});
</script>

<style lang="less" scoped>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  position: relative;
  padding: 0 14px;

  .bg-color {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 56px;
    height: 56px;
    background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
    border-radius: 50%;
    margin: 0 0 6px;
    backdrop-filter: blur(30.68px);

    .bg-color-img {
      width: 22px;
      height: 22px;
    }
  }

  .name {
    display: inline-block;
    height: 16.5px;
    line-height: 16px;
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    font-weight: 400;

    // overflow: hidden;
    // text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.content.active {
  .bg-color {
    opacity: 0.9;
    background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
    // box-shadow: 0 5.5px 11.5px 0 rgba(24,193,194,0.24);
  }

  .name {
    color: #ffffff;
  }
}
</style>
