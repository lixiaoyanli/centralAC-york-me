<template>
  <div class="device-status" @touchmove.prevent>
    <div class="deviceContent">
      <div class="font-bold off-bold">{{ statusText }}</div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { useStore } from '@/hooks/vueApi';

const $store = useStore();
const statusText = computed(() => {
  return $store.getters.onlineStatus ? '在线' : '已离线';
});
</script>
<style lang="less" scoped>
.device-status {
  text-align: center;
  z-index: 10;
  position: absolute;
  top: 225px;
  left: 50%;
  transform: translateX(-50%);
}

.off-bold {
  font-weight: 600;
  color: #ffffff;
  opacity: 0.9;
  text-align: center;
  font-family: @PingFangSC-Semibold;
  letter-spacing: 0;
}
</style>
