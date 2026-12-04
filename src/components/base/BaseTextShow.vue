<template>
  <div
    :class="textInfo?.innerHeight ? 'base-text-down' : 'base-text'"
    v-if="!textInfo?.isHide"
    :style="{
      'flex-direction': textInfo.filterScreen ? 'column' : 'initial',
    }"
    @click="goToPage(textInfo)"
  >
    <div class="text-top">
      <div v-if="textInfo.icon">
        <slot name="left" />
      </div>
      <div v-else>
        <div class="title">{{ textInfo.title }}</div>
        <slot name="desc" class="title-desc" />
      </div>
      <div class="base-text-right">
        <div class="right-half">
          <slot name="right" />
        </div>
        <img v-if="textInfo?.isShowArrow" class="arrow-img" :src="rightArrowImg" />
        <div v-else>
          <div v-if="textInfo.info !== undefined" class="infos">
            {{ textInfo.info }}
          </div>
          <slot v-else name="show-status" />
        </div>
      </div>
    </div>
    <div class="bottom">
      <slot name="bottom" />
    </div>
  </div>
</template>

<script setup>
import rightArrowImg from '@/assets/images/arrow.png';

defineProps({
  textInfo: Object,
  index: {
    type: Number,
    default: 0,
  },
});
const emit = defineEmits(['goToPage']);
const goToPage = (val) => {
  emit('goToPage', val);
};
</script>

<style lang="less" scoped>
.base-text,
.base-text-down {
  padding: 18px 15px;
  background: #ffffff;
  // border-top: 1px solid rgba(235, 235, 235, 1);
}
.base-text {
  // max-height: 58px;
  border-top: 1px solid rgba(235, 235, 235, 1);
}
.base-text-down {
  max-height: 100px;
}
.border-top {
  border-top: 1px solid rgba(235, 235, 235, 1);
}
.arrow-img {
  margin-left: 5px;
  width: 18px;
  height: 18px;
}
.title {
  font-family: @PingFangSC-Regular;
  font-size: 16px;
  color: #1a1a1a;
  letter-spacing: 0;
  font-weight: 400;
  line-height: 22.5px;
}
.infos {
  font-size: 15px;
  color: #666666;
  letter-spacing: 0;
  text-align: right;
  // line-height: 21px;
  line-height: 1;
  font-weight: 400;
}
.base-text-right {
  display: flex;
  align-items: center;
  .right-half {
    font-family: @PingFangSC-Regular;
    font-size: 15px;
    color: #999999;
    letter-spacing: 0;
    text-align: right;
    font-weight: 400;
  }
}
.text-top {
  justify-content: space-between;
  display: flex;
  align-items: center;
  width: 100%;
}
.title-desc {
  font-family: @PingFangSC-Regular;
  font-size: 12px;
  color: #1a1a1a;
  letter-spacing: 0;
  font-weight: 400;
  line-height: 16px;
  margin-top: 8px;
  margin-right: 18px;
}
</style>
