<!-- 规范part06-03备份 栏目标题组件 -->
<template>
  <div
    class="jhk-column-title flex-between-center"
    :class="[
      brandTheme,
      {
        android: isAndroid,
        ios: isIOS,
        'jhk-column-title-home-page': type === 'homePageTitle',
      },
    ]"
  >
    <div class="flex-between-center">
      <slot name="slot-title-left" />
      <div class="title" :class="titleTypeClass?.[type]">
        {{ title }}
      </div>
      <slot name="slot-title-right" />
    </div>
    <slot name="slot-right" />
    <div class="column-title-right flex-between-center" @click="rightClick">
      <div class="right-text" v-if="rightText">{{ rightText }}</div>
      <img class="arrow-icon" :src="rightArrowImg" alt="right-arrow" v-if="showArrow" />
    </div>
  </div>
</template>
<script setup>
import rightArrowImg from '../assets/images/arrow-right.png';
import native from '@aiot-jhk/native';
import { setAttributeDefault } from '../utils/theme';
const { isIOS } = native;
const isAndroid = !isIOS;
const props = defineProps({
  // 标题名称
  title: {
    type: String,
    default: '',
  },
  // 标题类型: [新版首页栏目标题: default，强标题：strong，弱标题：weak，老版智控首页栏目标题:homePageTitle]，默认强标题，
  type: {
    type: String,
    default: 'default',
  },
  // 是否展示右箭头
  showArrow: {
    type: Boolean,
    default: false,
  },
  // 右箭头左边文案
  rightText: {
    type: String,
    default: '',
  },
  // 主题类型默认为空，
  // 'asko'：ASKO设备，'gorenje':gorenje设备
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

const titleTypeClass = {
  // 新版智控首页栏目标题
  default: 'default-title',
  // 强标题
  strong: 'strong-title',
  // 弱标题
  weak: 'weak-title',
  // 老版智控首页栏目标题
  homePageTitle: 'home-page-title default-title',
};

const emit = defineEmits('right-click');
const rightClick = () => {
  emit('right-click');
};
setAttributeDefault(props.supportedSkin, '.jhk-column-title');
</script>
<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';
@import '../assets/css/JHKBrandThemeLess.less';

.jhk-column-title {
  font-family: @PingFangSC-Regular;
  // 新规范间距
  padding: 24px 20px 12px;
  &-home-page {
    // 与初霖沟通，首页栏目标题沿用现有样式和间距，二级页面标题使用新规范
    // 首页栏目标题左右间距为46px,上间距40px,下间距24px
    padding: 20px 23px 12px;
  }
  .title {
    font-size: 15px;
    color: @first-level-text-color;
  }
  // 强标题：在这里改字号和颜色
  .strong-title {
    font-size: 15px;
    color: @first-level-text-color;
  }
  .weak-title {
    font-size: 12px;
    color: @second-level-text-color;
  }
  .home-page-title {
    text-align: center;
    font-size: 15px;
    line-height: 15px;
    display: flex;
    align-items: center;
    color: var(--component-column-title-homepage-color);
  }
  .column-title-right {
    font-size: 13px;
    color: @second-level-text-color;
    font-weight: 400;
    .right-text {
      margin-right: 2px;
      line-height: normal;
    }
    .arrow-icon {
      width: 15px;
      height: 15px;
    }
  }
}

.ios .default-title,
.ios .strong-title {
  font-family: @PingFangSC-Medium;
  font-weight: 500;
}

.android .default-title,
.android .strong-title {
  font-weight: bold !important;
}

.flex-between-center {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.asko {
  .weak-title {
    color: @asko-first-level-text-color;
  }
  .default-title {
    color: @asko-first-level-text-color;
  }
  .column-title-right {
    color: @asko-second-level-text-color;
  }
}
</style>
