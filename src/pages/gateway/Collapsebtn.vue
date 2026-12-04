<template>
  <div class="collapse-btn-content" @click="$emit('toggleClick')">
    <img :src="Down" class="collapse-btn-content-img" :class="{'collapse-up-icon': !props.isDown}" />
    <div class="collapse-btn-content-text">{{butText}}</div>
  </div>
</template>
<script setup>
import { computed, defineProps } from 'vue';
import Down from '@/assets/images/gateway/down.png';

const props = defineProps({
  // 收起模式
  isDown: {
    type: Boolean,
    default: true,
  },
});
const butText = computed(() => (props.isDown ? '展开设备' : '折叠设备'));
</script>
<style scoped lang="less">
.collapse-btn-content {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 13px;
  height: 50px;
  background: #ffffff;
  margin-bottom: 10px;

  &-img {
    margin-right: 16px;
    height: 14px;
    width: 14px;
  }

  &-text {
    font-family: @PingFangSC-Regular;
    font-size: 14px;
    color: #666666;
    letter-spacing: 0;
    font-weight: 400;
  }
}

.collapse-up-icon {
  transform: rotate(180deg);
}
</style>