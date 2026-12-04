<template>
  <div
    v-if="!baseCardInfo?.isHide"
    :class="[
      'jhk-base-card',
      { 'multiple-card': multiple },
      { 'only-one': !multiple },
      { 'home-page': isHomePage },
      brandTheme ? brandTheme : '',
    ]"
    @click="handleClick(baseCardInfo)"
  >
    <div class="card-content">
      <slot name="icon">
        <img v-if="baseCardInfo?.icon" class="card-icon" :src="baseCardInfo?.icon" alt="" />
      </slot>
      <div class="card-info">
        <div class="card-top">
          <div class="card-top-title">
            <slot name="title">{{ baseCardInfo?.title }}</slot>
          </div>
          <slot name="titleRight" />

          <div class="card-top-right">
            <div :class="['right-txt', isRightSelected ? 'right-txt-selected' : '']">
              <slot name="right">{{ baseCardInfo?.rightInfo }}</slot>
            </div>
            <!-- 右侧箭头 -->
            <img v-if="baseCardInfo?.showRightArrow" class="arrow-img" :src="rightArrowImg" alt="" />
          </div>
        </div>
        <!-- 底部描述 -->
        <div v-if="baseCardInfo?.bottomDesc || baseCardInfo?.showBottom" class="card-bottom">
          <slot name="bottom">
            <div v-html="baseCardInfo?.bottomDesc" />
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import rightArrowImg from '../assets/images/arrow.png';
import { setAttributeDefault } from '../utils/theme';

const props = defineProps({
  baseCardInfo: {
    type: Object,
    default: () => ({
      icon: '', // 卡片图标
      title: '卡片标题', //卡片标题
      rightInfo: '', // 卡片右侧文案
      showRightArrow: false, // 卡片右侧是否显示箭头
      showBottom: false, //是否显示底部描述
      bottomDesc: '', // 卡片底部描述文案
      isHide: false, // 是否隐藏整个卡片
    }),
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  brandTheme: {
    type: String,
    default: '',
  },
  isHomePage: {
    type: Boolean,
    default: false,
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  // 是否右侧选中,字体颜色为深色
  isRightSelected: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits('click-item');
const handleClick = (val) => {
  emit('click-item', val);
};
setAttributeDefault(props.supportedSkin, '.jhk-base-card');
</script>

<style lang="less" scoped>
@import './JHKBaseCard.less';
</style>
