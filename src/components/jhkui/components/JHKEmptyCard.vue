<template>
  <div class="empty-view jhk-empty-view flex-center-center" :class="[brandTheme]">
    <div class="empty-view-icon">
      <img :src="image" alt="" />
    </div>
    <div class="empty-view-text" v-if="title">
      {{ title }}
    </div>
    <slot name="briefTitle">
      <div class="empty-view-brief-text" v-if="briefTitle">
        {{ briefTitle }}
      </div>
    </slot>
    <button v-if="isShowButton" type="button" class="empty-view-button-retry" @click="handleClick">
      {{ buttonText }}
    </button>
  </div>
</template>

<script setup>
import DEFAULT_PNG from '../assets/images/empty.png';
import { setAttributeDefault } from '../utils/theme';
const props = defineProps({
  // 空文案
  title: {
    type: String,
    default: '',
  },
  //详细文案
  briefTitle: {
    type: String,
    default: '',
  },
  // 图片
  image: {
    type: String,
    default: DEFAULT_PNG,
  },
  // 是否展示下方按钮
  isShowButton: {
    type: Boolean,
    default: false,
  },
  // 按钮文案
  buttonText: {
    type: String,
    default: '',
  },
  // 主题类型默认为空，
  // 'asko'：ASKO设备,'gorenje'：gorenje设备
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

const emit = defineEmits(['click']);

const handleClick = () => {
  emit('click');
};
setAttributeDefault(props.supportedSkin, '.jhk-empty-view');
</script>

<style lang="less" scoped>
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';
.empty-view {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--component-empty-card-background);
  transform: translateY(-10%);

  &-icon {
    width: 210px;
    height: 210px;
    flex: none;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &-text {
    width: 100%;
    font-size: 16px;
    color: var(--component-text-second);
    letter-spacing: 0;
    text-align: center;
    line-height: 21px;
    font-weight: 400;
  }
  &-brief-text {
    margin: 10px 84.5px 0;
    line-height: 18.5px;
    font-size: 13px;
    color: var(--component-text-third);
    letter-spacing: 0;
    text-align: center;
    font-weight: 400;
  }

  &-button-retry {
    width: 175px;
    height: 50px;
    background-image: var(--component-empty-card-background-retry);
    box-shadow: var(--component-empty-card-box-shadow);
    border: var(--component-empty-card-box-border);
    border-radius: 31px;
    font-family: @PingFangSC-Medium;
    font-size: 15px;
    color: var(--component-empty-card-retry-color);
    letter-spacing: 0;
    font-weight: 500;
    margin-top: 60px;
  }
}
.ios {
  .empty-view-button-retry {
    font-weight: 500;
    font-family: PingFangSC-Medium, Avenir, Helvetica, Arial, sans-serif;
  }
}
.android {
  .empty-view-button-retry {
    font-weight: bold;
    font-family: PingFangSC-Regular, Avenir, Helvetica, Arial, sans-serif;
  }
}
.asko {
  background: @asko-background-color;
  .empty-view-text {
    color: #ececec;
  }

  .empty-view-button-retry {
    background-image: linear-gradient(-70deg, #d61029 0%, #eb1832 96%);
    box-shadow: none;
    color: #ffffff;
  }
}
.gorenje {
  .empty-view-button-retry {
    background-image: linear-gradient(-38deg, #00b9ad 0%, #00b9ad 96%);
    box-shadow: none;
  }
}
</style>
