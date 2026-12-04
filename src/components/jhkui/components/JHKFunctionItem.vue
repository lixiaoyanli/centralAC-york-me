<template>
  <div class="function-card-item" :class="{ 'item-disabled': functionItem?.disabled }" @click="clickItem">
    <div
      class="item-bg"
      :class="{
        'item-bg-active': functionItem?.isActive,
        'item-bg-size': isLargeIcon,
      }"
    >
      <img class="item-img" :src="functionItem?.isActive ? functionItem?.iconActive : functionItem?.icon" alt="" />
    </div>
    <p
      class="item-name"
      :class="{
        'item-name-active': functionItem?.isActive,
      }"
    >
      {{ functionItem?.name }}
    </p>
  </div>
</template>
<script setup>
import { nextTick } from 'vue';

const props = defineProps({
  // functionItem：{ name, isActive, icon, iconActive, disabled}，以及其他必要参数，如：code、value等，会通过emit回传
  functionItem: {
    type: Object,
    default: () => ({}),
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  // 大图标
  isLargeIcon: {
    type: Boolean,
    default: true,
  },
});
const emit = defineEmits(['clickItem']);
const clickItem = () => {
  emit('clickItem', props.functionItem);
};
nextTick(() => {
  if (!props.supportedSkin) {
    document.querySelector('.function-card-item')?.setAttribute('data-theme', 'default');
  }
});
</script>

<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';
@import '../assets/css/JHKBrandThemeLess.less';

.function-card-item {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;

  .item-bg {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 45px;
    height: 45px;
    background-color: var(--component-functioncard-item-bg);
    border-radius: 50%;
  }
  .item-bg-size {
    width: 56px;
    height: 56px;
    box-sizing: border-box;
    border: 1px solid transparent;
  }
  .item-bg-active {
    // opacity: 0.9;
    background: var(--component-functioncard-item-bg-active);
    border: 1px solid var(--component-functioncard-item-active-border);
    // box-shadow: 0 11px 23px 0 var(--component-functioncard-item-box-shadow);
  }
  .item-img {
    width: 24px;
    height: 24px;
  }
  .item-name {
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: var(--component-functioncard-item-name);
    text-align: center;
    line-height: 12px;
    font-weight: 400;
  }
  .item-name-active {
    color: var(--component-functioncard-item-name-active);
  }
}
.item-disabled {
  opacity: 0.4;
}
</style>
