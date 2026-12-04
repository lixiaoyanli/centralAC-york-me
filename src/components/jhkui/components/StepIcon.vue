<script setup>
const ERROR = 'error';
defineProps({
  type: {
    type: String,
    default: 'pending',
  },
  keys: String,
});
</script>

<template>
  <div class="icon" :class="type">
    <div class="content">
      <span v-if="type === ERROR">×</span>
    </div>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';
.content {
  height: 8px;
  width: 8px;
  border-radius: 50%;
}

.finish .content {
  background: @system-high-light-color;
}

.inactive .content {
  background: @fourth-level-text-color;
}

.error {
  background: rgba(204, 204, 204, 0.5);
  height: 12px;
  width: 12px;
  border-radius: 50%;

  .content {
    font-size: 12px;
    height: 12px;
    width: 12px;
    line-height: normal;
    display: flex;
    justify-content: center;
    align-items: center;
    color: @cancel-button-color;
  }
}

.actived {
  height: 12px;
  width: 12px;
  border: 1.5px solid @system-high-light-color;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;

  .content {
    background: @system-high-light-color;
  }
}

.inactive2 {
  height: 12px;
  width: 12px;
  border: 1.5px solid rgba(204, 204, 204, 1);
  border-radius: 50%;
  background-color: @system-background-color;

  .content {
    display: none;
  }
}
</style>
