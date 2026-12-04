<!-- 列表 -->
<template>
  <div
    :class="['page', { 'big-height': isShowBig }]"
    :style="{ backgroundImage: `url('${statusImg}')` }"
    @click="cardClick"
  >
    <!-- 大卡片 -->
    <div class="page-content page-big-content" v-if="isShowBig">
      <div class="foot">
        <div>
          <div :class="['titleBox', { 'on-subinfo': !runningInfo && !isShowRunningInfo }]">
            <div class="title font-bold ping-fang-sc">{{ title }}</div>
            <slot name="mark" />
            <span class="useage-status" v-if="usageStatus">
              {{ usageStatus }}
            </span>
          </div>
          <div class="subinfo" v-if="runningInfo || isShowRunningInfo">
            {{ runningInfo }}
          </div>
        </div>
        <div class="card-button" :class="{ disabled: disabled }" @click.stop="btnClick">
          <div class="card-button-text font-text">
            {{ buttonText }}
          </div>
        </div>
      </div>
    </div>
    <!-- 小卡片 -->
    <div class="page-content page-small-content" v-else>
      <div class="small-card-top">
        <div class="title title-small">
          <span>{{ title }}</span>
          <slot name="mark" />
        </div>
        <div class="card-running-status" v-if="cardRunningStatusForSmall" v-html="cardRunningStatusForSmall" />
      </div>
      <div class="small-card-content">
        <div class="small-card-status">{{ usageStatus }}</div>
        <div class="card-button" :class="{ disabled: disabled }" @click.stop="btnClick">
          <div class="card-button-text font-text">
            {{ buttonText }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  usageStatus: {
    type: String,
    default: '',
  },
  runningInfo: {
    type: String,
    default: '',
  },
  // 是否展示runningInfo位置
  isShowRunningInfo: {
    type: Boolean,
    default: true,
  },
  buttonText: {
    type: String,
    default: '',
  },
  statusImg: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  isShowBig: {
    type: Boolean,
    default: false,
  },
  cardRunningStatusForSmall: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['oncheck', 'onoffon']);

const cardClick = () => {
  emit('oncheck');
};
const btnClick = () => {
  if (props.disabled) {
    return;
  }
  emit('onoffon');
};
</script>

<style lang="less" scoped>
.small-card-top {
  display: flex;
  flex-direction: column;
  margin: 12px 11px;
  .card-running-status {
    font-size: 11px;
    color: #ffffff;
    letter-spacing: 0;
    font-weight: 400;
    margin-top: 4px;
    line-height: 15px;
  }
}
.useage-status {
  font-size: 12px;
  font-weight: 400;
  padding-left: 8px;
  line-height: normal;
  overflow: visible;
  padding-bottom: 1px;
  opacity: 0.8;
  color: #ffffff;
  letter-spacing: 0;
}

.page {
  border-radius: 12px;
  overflow: hidden;
  height: 125px;
  background-color: rgba(0, 0, 0, 0.1);
  width: calc(50% - 6px);
  background-size: 100% 100%;
  position: relative;

  &.big-height {
    height: 136px;
    width: calc(100% - 32px);
    margin: 12px 16px 0;
  }
  &-content {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
  }
  &-big-content {
    justify-content: flex-end;
  }
  &-small-content {
    justify-content: space-between;
  }
}

.aldehyde-default {
  position: relative;
  height: 134px;
  width: 343px;
  background-size: 100% 100%;
}

.subinfo {
  width: 240px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  font-size: 12px;
  height: 16px;
  line-height: 16px;
  letter-spacing: 0;
  font-weight: 400;
  opacity: 0.8;
  color: #ffffff;
}

.titleBox {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
  width: 240px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: visible;
}

.title {
  font-size: 15px;
  color: #ffffff;
  &-small {
    line-height: 21px;
    display: flex;
    align-items: center;
  }
}
.small-card-content {
  display: flex;
  align-items: flex-end;
  padding: 0 11px 8.5px;
  justify-content: space-between;
  .small-card-status {
    white-space: nowrap;
    opacity: 0.8;
    font-size: 11px;
    color: #ffffff;
    letter-spacing: 0;
    margin-bottom: 3.5px;
    margin-right: 3px;
    line-height: 15px;
  }
  .card-button {
    margin: 0;
    box-sizing: border-box;
  }
}
.foot {
  height: 75px;
  display: flex;
  padding: 0 11px 12px;
  box-sizing: border-box;
  justify-content: space-between;
  color: #1a1a1a;
  align-items: flex-end;
}

.card-button.disabled {
  opacity: 0.4;
}

.card-button {
  width: 62px;
  height: 23px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  background: #13bdc0;
  border-radius: 13px;
  margin-bottom: 9px;
  .card-button-text {
    font-size: 12px;
    color: #ffffff;
    display: inline-block;
    vertical-align: middle;
    flex: none;
    overflow: visible;
    line-height: normal;
  }
}

.on-subinfo {
  margin-bottom: 10px;
}
</style>
