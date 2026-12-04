<template>
  <button type="button" class="base-button" @click="click">
    <div class="button-text">
      {{ buttonInfo?.buttonText }}
    </div>
    <div class="button-icon" :style="iconBackgroundColor">
      <img class="button-img" :src="buttonInfo?.icon" alt="" v-if="buttonInfo?.icon" />
    </div>
  </button>
</template>

<script setup>
import { computed } from 'vue';
const props = defineProps({
  // { icon: 按钮icon, buttonText: '按钮文案', isActive: false }
  // isActive: 是否选中高亮
  buttonInfo: {
    type: Object,
    default: () => ({}),
  },
  // 高亮颜色，默认古洛尼宝石绿
  activeColor: {
    type: String,
    default: '#00B9AD',
  },
});

const iconBackgroundColor = computed(() => {
  return {
    backgroundColor: props.buttonInfo?.isActive ? props.activeColor : '',
  };
});

// 按钮点击事件
const emit = defineEmits(['click']);
const click = (event) => {
  event.stopPropagation();
  emit('click');
};
</script>

<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';
@import '../assets/css/JHKBrandThemeLess.less';

.base-button {
  height: 78px;
  width: 347px;
  padding: 0 12px 0 15px;
  margin-right: 12px;
  // 针对古洛尼风格的按钮，背景色写死，后续有其他风格可扩展
  background: #ffffff;
  border: none;
  border-radius: 12px;
  font-family: @PingFangSC-Regular;
  color: @first-level-text-color;
  font-weight: 400;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .button-icon {
    width: 45px;
    height: 45px;
    line-height: normal;
    // 针对古洛尼风格的按钮，icon背景色写死，后续有其他风格再扩展
    background: rgba(0, 0, 0, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .button-img {
    width: 26px;
    height: 26px;
  }
  .button-text {
    opacity: 0.9;
    font-size: 15px;
  }
}
</style>
