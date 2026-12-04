<template>
  <div class="title-wrapper flex-spacebetween-center">
    <div class="title-style">
      {{ title }}
    </div>
    <slot v-if="rightContent !== ''">
      <div class="right-content" @click="showAll()">
        <div>{{ rightContent }}</div>
        <img class="arrow-img" :src="rightArrowImg" />
      </div>
    </slot>
  </div>
</template>
<script setup>
import rightArrowImg from '@/assets/images/arrow.png';
defineProps({
  title: {
    type: String,
    default: '',
  },
  rightContent: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['showAll']);
function showAll() {
  emit('showAll');
}
</script>
<style lang="less" scoped>
.title-wrapper {
  padding: 12px 15px 12px 10px;
}
.title-style {
  font-size: 15px;
  color: #333333;
  font-weight: 500;
}
.right-content {
  font-size: 13px;
  color: #666666;
  font-weight: 400;
  display: flex;
  align-items: center;
}
.arrow-img {
  width: 10px;
  margin-left: 4.5px;
}
</style>
