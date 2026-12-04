<template>
  <div :class="['device-card jhk-device-card', brandTheme ? brandTheme : '']" @click="handleClick">
    <div class="device-card-image">
      <img alt="" :src="cardInfo?.imgUrl" />
    </div>
    <div class="device-card-info">
      <div class="name">{{ cardInfo?.name }}</div>
      <div class="family">
        <div>{{ cardInfo?.family }}</div>
        <div v-if="cardInfo?.family && cardInfo?.room" class="line" />
        <div class="room">{{ cardInfo?.room }}</div>
      </div>
    </div>
    <img :src="rightArrowImg" class="arrow" alt="" />
  </div>
</template>
<script setup>
import rightArrowImg from '../assets/images/arrow.png';
import { setAttributeDefault } from '../utils/theme';

const props = defineProps({
  cardInfo: {
    type: Object,
    default: () => ({
      imgUrl: '', //设备图片
      name: '设备名字', //设备名字
      family: '家庭名字', // 设备所在家庭
      room: '', //设备所在房间
    }),
  },
  brandTheme: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits('click-card');

const handleClick = () => {
  emit('click-card');
};
setAttributeDefault(props.supportedSkin, '.jhk-device-card');
</script>
<style scoped lang="less">
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';
.device-card {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  height: 100px;
  background: var(--component-device-card-background);
  border-radius: 20px;
  padding: 12px 15px 12px 11px;
  &-image {
    width: 76px;
    height: 76px;
    overflow: hidden;
    display: flex;
    align-items: center;
    padding: 0 4px;
    box-sizing: border-box;
    img {
      max-height: 71px;
      width: 100%;
      object-fit: contain;
    }
  }

  .device-card-info {
    flex: 1;
    margin-left: 12px;
    .name {
      font-size: 16px;
      color: var(--component-device-card-device-name-color);
    }

    .family {
      position: relative;
      margin-top: 23px;
      font-size: 13px;
      color: #999999;
      letter-spacing: 0;
      display: flex;
      align-items: center;
    }
    .room {
      margin-left: 11px;
    }
  }

  .line::after {
    margin: 0 5px;
    background-color: #999;
    position: absolute;
    content: '';
    height: 10px;
    width: 1px;
    transform: translateY(-50%) scaleX(0.5);
  }

  .arrow {
    width: 18px;
    height: 18px;
  }
}
.asko {
  &.device-card {
    background: rgba(255, 255, 255, 0.06);
    .device-card-info {
      .name {
        color: @asko-first-level-text-color;
      }
      .family {
        color: @asko-second-level-text-color;
      }
    }
    .line::after {
      background-color: @asko-second-level-text-color;
    }
  }
}
</style>
