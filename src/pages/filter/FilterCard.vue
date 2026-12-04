<template>
  <div class="card">
    <div class="title">空调滤网</div>
    <div class="desc">定期清洗滤网有利于保持室内空气清洁、延长空调使用寿命。建议每三个月清洗一次。</div>
  </div>
</template>
<script setup></script>
<style lang="less" scoped>
.card {
  display: flex;
  flex-direction: column;
  width: 313px;
  // height: 96px;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px 15px;
  .title {
    height: 21px;
    line-height: 21px;
    font-family: @PingFangSC-Medium;
    font-size: 15px;
    color: #1a1a1a;
    letter-spacing: 0;
    font-weight: 500;
    margin-bottom: 8px;
  }
  .desc {
    height: 42px;
    line-height: 21px;
    font-size: 14px;
    color: #666666;
    font-weight: 400;
  }
}
</style>
