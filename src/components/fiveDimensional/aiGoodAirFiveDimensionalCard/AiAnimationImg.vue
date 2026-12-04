<template>
  <div class="ai-img-animation">
    <div class="ai-five-sprite" />
  </div>
</template>
<script setup></script>
<style lang="less" scoped>
.ai-img-animation {
  // 撑开内容，方便定位距离
  height: 24px;
  width: 0px;
  position: absolute;
  right: 0;
  top: 0;
  // background-color: rgb(222, 10, 32);
}
.ai-five-sprite {
  pointer-events: none;
  height: 15px !important;
  width: 15px !important;
  display: block;
  position: absolute;
  overflow: hidden;
  top: -5px;
  left: 2px;

  &::before {
    content: '';
    display: block;
    width: 100%;
    height: 1900%; // 19帧高度
    background-image: url('@{img-cloud-path}/central-aircondition/images/aiGoodAir/ai.png');
    background-size: 100% 100%; // 关键调整
    animation: animation 1.8s steps(19) infinite;
    will-change: transform; // 触发GPU加速
  }
}

@keyframes animation {
  0% {
    transform: translateY(0);
  }

  100% {
    transform: translateY(-100%);
  }
}
</style>
