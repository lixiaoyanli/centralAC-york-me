<template>
  <div class="model-card" @click.stop="modelCardClick">
    <div>
      <div class="card-top">
        <div class="model-name">{{ name }}</div>
        <slot name="operate-icon">
          <img v-if="isEdit" class="delete-icon" :src="reduceIcon" alt="" @click.stop="operateClick" />
        </slot>
      </div>
      <div class="card-bottom">
        <div class="model-time">
          <div class="flex-space-between">
            <div class="time" v-for="(timeItem, index) in timeList" :key="index">
              <div class="time-value" v-show="timeItem.isShow">
                <span>{{ timeItem.value }}</span>
                <span class="unit">{{ timeItem.unit }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="model-image" :class="{ 'model-image-opacity': isEdit }">
      <img v-if="backgroundImgUrl" :src="backgroundImgUrl" alt="" />
    </div>
    <div v-if="markText" class="mark-icon">{{ markText }}</div>
  </div>
</template>
<script setup>
import reduceIcon from '../assets/images/delete-model-icon.png';

defineProps({
  // 名称
  name: {
    type: String,
    default: '',
  },
  // 图片url
  backgroundImgUrl: {
    type: String,
    default: '',
  },
  // 是否编辑状态
  isEdit: {
    type: Boolean,
    default: false,
  },
  // 时间列表
  // [{isShow: false, value: 0, unit: '时'}]
  timeList: {
    type: Array,
    default: () => [],
  },
  // 角标
  markText: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['model-card-click', 'operate-click']);

const modelCardClick = () => {
  emit('model-card-click');
};
const operateClick = () => {
  emit('operate-click');
};
</script>
<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';
.model-card {
  position: relative;
  box-sizing: border-box;
  width: 167.5px;
  height: 77.5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #ffffff;
  border-radius: 12px;
}
.card-top {
  padding: 0 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .model-name {
    max-width: 102px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    letter-spacing: 0;
    opacity: 0.9;
    font-family: @PingFangSC-Regular;
    font-size: 15px;
    color: #1a1a1a;
    font-weight: 400;
    height: 21px;
    line-height: 21px;
  }
  .delete-icon {
    width: 24px;
    height: 24px;
    z-index: 2;
  }
}

.flex-space-between {
  display: flex;
  justify-content: space-between;
}
.card-bottom {
  margin-top: 10px;
  padding: 0 15px;
  align-items: center;
}

.model-time {
  height: 18.5px;
  line-height: 18.5px;
  opacity: 0.9;
  font-family: @Oswald-Regular;
  font-size: 16px;
  color: #1a1a1a;
  letter-spacing: 0;
  text-align: center;
  font-weight: 400;
  display: flex;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;

  .time-value {
    vertical-align: bottom;
  }
  .unit {
    opacity: 0.7;
    font-family: @PingFangSC-Regular;
    font-size: 10px;
    color: #1a1a1a;
    letter-spacing: 0;
    text-align: center;
    font-weight: 400;
    margin: 0 3px;
  }

  .time {
    display: flex;
  }

  .auto-time-style {
    font-size: 14px;
  }
}
.model-image {
  width: 74px;
  height: 74px;
  position: absolute;
  top: 0;
  right: 0;
  &.model-image-opacity {
    opacity: 0.4;
  }
  img {
    width: 100%;
    height: 100%;
  }
}
.mark-icon {
  position: absolute;
  bottom: -1px;
  right: -1px;
  height: 20px;
  line-height: 20px;
  padding-left: 9px;
  padding-right: 9px;
  text-align: center;
  font-family: @PingFangSC-Regular;
  font-weight: 400;
  font-size: 11px;
  color: #ffffff;
  background-image: linear-gradient(108deg, #00b9ad 0%, #00b9ad 100%);
  border-radius: 9px 0px 12px 0px;
}
</style>
