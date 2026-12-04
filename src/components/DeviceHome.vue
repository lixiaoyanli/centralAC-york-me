<template>
  <div class="device-home-context">
    <div v-if="showTop" class="top-columns" :class="{ 'air-box-top-columns': isAirBoxDevice }">
      <component v-for="item in topColumns" :key="item?.templateId" :is="item?.relatedComponent" :column-info="item" />
      <div v-if="!showBottom" class="ios-safe-bottom-10" />
    </div>
    <div v-if="showBottom" class="bottom-columns" :style="bottomColumnsStyle">
      <component
        v-for="item in bottomColumns"
        :key="item?.templateId"
        :is="item?.relatedComponent"
        :column-info="item"
      />
      <div class="ios-safe-bottom-10" />
    </div>
  </div>
</template>
<script setup>
import useDeviceColumnsView from '@/hooks/useDeviceColumnsView';
import { useStore } from '@/hooks/vueApi.js';
import { computed, onMounted, onUnmounted } from 'vue';
import { homeDialogQueueManager } from '@/utils/dialogManager/homeDialogQueue';

const store = useStore();
const bottomColumnsStyle = computed(() => {
  return store.getters.bottomColumnsStyle;
});
onMounted(() => {
  homeDialogQueueManager.show();
});
onUnmounted(() => {
  homeDialogQueueManager.reset();
});
const { topColumns, bottomColumns, showBottom, showTop } = useDeviceColumnsView() || {};
const isAirBoxDevice = computed(() => {
  return store.getters.isAirBoxDevice;
});
console.log('栏目分化', topColumns, ',,,,', bottomColumns, showBottom, showTop);
</script>
<style lang="less" scoped>
.month-input {
  position: fixed;
  background-color: white;
  border: 1px solid seagreen;
  z-index: 10000;
}

.device-home-context {
  display: flex;
  flex-flow: column nowrap;
  flex: auto;
}

.top-columns {
  flex: none;
  position: relative;
  overflow: hidden;
}

.air-box-top-columns {
  overflow: visible;
  height: auto;
}

.scene-service {
  margin: 10px 0px 20px;
}

.bottom-columns {
  // background: #BECFDE;
  width: 100%;
  padding-top: 12px;
  flex: 1 0 auto;
  display: flex;
  flex-flow: column nowrap;
  min-height: 10px;
  padding-bottom: 130px;
  & > div {
    flex: none;
  }

  & > div:last-child {
    flex: 1 0 auto;
  }
}
</style>
