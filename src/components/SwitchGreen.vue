<template>
  <van-switch
    :value="value"
    @input="onInput"
    active-color="#13BDC0"
    inactive-color="#E5E5E5"
    size="5vw"
    class="green"
  />
</template>

<script setup>
defineProps({
  value: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['input']);
const onInput = (e) => {
  emit('input', e);
};
</script>

<style lang="less" scoped>
.green.van-switch {
  display: block;
  position: relative;
  border: none;
  box-sizing: border-box;
  width: 1.9736em;
}

.green.van-switch /deep/.van-switch__node {
  width: 0.6842em;
  height: 0.6842em;
  box-shadow: none;
  top: 50%;
  transform: translateY(-50%);
  margin: 0 0.15789em;
  border: none;
  box-sizing: border-box;
}
.green.van-switch.van-switch--on /deep/.van-switch__node {
  transform: translate(0.97362em, -50%);
}
</style>
