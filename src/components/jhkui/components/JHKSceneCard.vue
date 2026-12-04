<!-- 列表 -->
<template>
  <div class="jhk-scene-card" :class="{ android: isAndroid, ios: isIOS }" @click="clickCard">
    <!-- 场景图片 -->
    <div class="header" :style="{ backgroundImage: `url('${sceneImg}')` }">
      <slot />
    </div>
    <div class="footer">
      <div class="card-text">
        <div class="card-text-title">
          <!-- 场景名称 -->
          <div class="title font-bold">{{ title }}</div>
          <!-- 使用记录 -->
          <span class="useage-status" v-if="usageStatus">
            {{ usageStatus }}
          </span>
        </div>
        <!-- 场景描述 -->
        <div class="card-text-desc" v-if="runningInfo">
          {{ runningInfo }}
        </div>
      </div>
      <!-- 场景按钮 -->
      <div v-if="buttonText" class="card-button" :class="{ disabled: disabled }" @click.stop="clickBtn">
        {{ buttonText }}
      </div>
    </div>
  </div>
</template>
<script setup>
import native from '@aiot-jhk/native';
const { isIOS } = native;
const isAndroid = !isIOS;
defineProps({
  // 场景图片
  sceneImg: {
    type: String,
    default: '',
  },
  // 场景名称
  title: {
    type: String,
    default: '',
  },
  // 场景使用记录
  usageStatus: {
    type: String,
    default: '',
  },
  // 场景描述
  runningInfo: {
    type: String,
    default: '',
  },
  // 场景按钮文案
  buttonText: {
    type: String,
    default: '',
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['clickCard', 'clickBtn']);
const clickCard = () => {
  emit('clickCard');
};
const clickBtn = () => {
  emit('clickBtn');
};
</script>
<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';
@import '../assets/css/JHKBrandThemeLess.less';
.jhk-scene-card {
  width: 343px;
  margin: 12px 16px 0;
  border-radius: 12px;
  overflow: hidden;

  .header {
    width: 100%;
    height: 134.5px;
    background-size: cover;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 66px;
    padding: 11px 15px 12px;
    box-sizing: border-box;
    background-image: linear-gradient(224deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 100%);
    font-family: @PingFangSC-Regular;
    letter-spacing: 0;

    .card-text {
      height: 100%;

      .card-text-title {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 240px;
        line-height: 21px;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;

        .title {
          font-size: 15px;
          color: @first-level-text-color;
        }
        .useage-status {
          padding-left: 8px;
          font-size: 12px;
          color: @second-level-text-color;
          font-weight: 400;
        }
      }
      .card-text-desc {
        margin-top: 5px;
        width: 240px;
        height: 16px;
        line-height: 16px;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        font-size: 12px;
        color: rgba(102, 102, 102, 0.7);
        font-weight: 400;
      }
    }
    .card-button {
      width: 62px;
      height: 23px;
      line-height: 23px;
      background: @confirm-button-color;
      border-radius: 13px;
      font-family: @PingFangSC-Regular;
      font-size: 12px;
      color: #ffffff;
      font-weight: 400;
      text-align: center;
    }
    .card-button.disabled {
      opacity: 0.4;
    }
  }
}
</style>
