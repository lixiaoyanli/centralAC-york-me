<template>
  <div class="pur-box">
    <div class="pur-open" @click.stop="$emit('changOpen')" :class="isBg">
      {{ content }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  content: String,
  bgStyle: Number,
});
const isBg = props.bgStyle === 1 ? 'bg-white' : 'bg-gray';
</script>

<style lang="less" scoped>
.pur-box {
  width: 100%;
  padding: 0 6px;
}

.pur-open {
  width: 100%;
  line-height: 45px;
  text-align: center;
  border-radius: 62px;
  margin: auto;
  font-size: 16px;
}

.footer {
  position: fixed;
  bottom: 0px;
}
.bg-white {
  background: #ffffff;
  color: #666666;
}
.bg-gray {
  // background: #17b7bd;
  background-image: linear-gradient(-38deg, #13bdc0 0%, #22cacd 96%);
  color: #ffffff;
}
</style>
