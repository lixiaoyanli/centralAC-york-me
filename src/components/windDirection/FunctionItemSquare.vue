<template>
  <!-- 功能卡片组件,纵向排序 -->
  <div :class="{ active: shouldShowActive }" class="content" @click="clickEvent()">
    <!-- 图标容器 -->
    <div class="icon-wrapper">
      <img class="icon" :src="functionIcon" />
    </div>
    <div class="name">{{ name }}</div>
  </div>
</template>
<script setup>
import { useStore } from '@/hooks/vueApi';
import { computed } from 'vue';

const props = defineProps({
  icon: {
    type: String,
    default: '',
  },
  activeIcon: {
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
  ignoreOnlineStatus: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['click']);
const clickEvent = () => {
  emit('click');
};

const store = useStore();

const onlineAndOn = computed(() => {
  const { onlineStatus, powerOnOff } = store.getters;
  return onlineStatus && powerOnOff;
});

// 是否显示激活状态
const shouldShowActive = computed(() => {
  if (props.ignoreOnlineStatus) {
    return props.active;
  }
  return props.active && onlineAndOn.value;
});

const functionIcon = computed(() => {
  if (shouldShowActive.value) {
    return props.activeIcon;
  }
  return props.icon;
});
</script>
<style lang="less" scoped>
.content {
  height: 80px;
  width: 56px;
  border-radius: 13px;
  text-align: center;
  margin-right: 30px;
  margin-bottom: 32px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.content:nth-child(4n + 0) {
  margin-right: 0;
}

.icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  // margin-top: 12px;
  transition: all 0.3s;
}

.content.active {
  .icon-wrapper {
    background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
  }

  .name {
    color: rgba(255, 255, 255, 0.92);
  }
}

.icon {
  width: 24px;
  height: 24px;
}

.name {
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  font-weight: 400;
  margin-top: 12px;
  white-space: nowrap;
}
</style>
