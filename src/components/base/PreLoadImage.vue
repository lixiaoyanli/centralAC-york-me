<template>
  <div class="container">
    <img class="img" alt="" :src="item" :key="index" v-for="(item, index) in srcList" />
  </div>
</template>

<script setup>
defineProps({
  srcList: {
    type: Array,
    default: () => [],
  },
});
</script>

<style lang="less" scoped>
.container {
  position: fixed;
  left: 200%;
  top: 0;
  width: 1px;
  height: 1px;
  display: block;
  z-index: -2;
}
.img {
  display: block;
  width: 1px;
  height: 1px;
}
</style>
