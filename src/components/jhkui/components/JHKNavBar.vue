<template>
  <div class="nav-bar-container jhk-nav-bar" :style="navbarStyle" :class="{ android: isAndroid, ios: isIOS }">
    <!-- 左侧插槽 -->
    <div class="left" @click.stop="back">
      <slot name="left">
        <img class="left-img" :src="leftPng" alt="" />
      </slot>
    </div>

    <!-- title 插槽（默认插槽） -->
    <div class="title font-bold" :class="theme === 'light' ? 'title-light' : ''">
      <slot name="title">
        <div>{{ title }}</div>
      </slot>
    </div>

    <!-- 右侧插槽 -->
    <div class="right">
      <slot name="right">
        <img class="right-img" :src="rightPng" @click.stop="emit('click-right')" alt="" v-if="showRightIcon" />
      </slot>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import native from '@aiot-jhk/native';
import LEFT_IMG_LIGHT from '../assets/images/back_white.png';
import LEFT_IMG_DARK from '../assets/images/back.png';
import RIGHT_IMG_LIGHT from '../assets/images/ellipsis_white.png';
import RIGHT_IMG_DARK from '../assets/images/ellipsis.png';
import { setAttributeDefault } from '../utils/theme';
const { isIOS } = native;
const isAndroid = !isIOS;
const props = defineProps({
  //关闭webview场景传true
  close: {
    type: Boolean,
    default: false,
  },
  title: String,
  backgroundColor: {
    type: String,
    default: '#f7f6f8',
  },
  // 主题色：light:白色字体，dark:黑色字体
  theme: {
    type: String,
    default: 'dark',
  },
  isSelfBack: {
    type: Boolean,
    default: false,
  },
  isHomePage: {
    type: Boolean,
    default: false,
  },
  isOnline: {
    type: Boolean,
    default: true,
  },
  colorList: {
    type: Array,
    default: () => ['#f7f6f8', '#f7f6f8'],
  },
  showRightIcon: {
    type: Boolean,
    default: true,
  },
  statusBarHeight: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});

const leftPng = computed(() => {
  return props.theme === 'light' ? LEFT_IMG_LIGHT : LEFT_IMG_DARK;
});
const rightPng = computed(() => {
  return props.theme === 'light' ? RIGHT_IMG_LIGHT : RIGHT_IMG_DARK;
});
const statusBarHeight = ref(0);
const getWebViewInfo = async () => {
  const info = await native.webBaseApi.getWebViewInfo();
  statusBarHeight.value = info?.statusBar?.height;
};
getWebViewInfo();
const resolvedBackgroundColor = computed(() => {
  if (props.isHomePage) {
    return props.isOnline ? props.colorList[0] : props.colorList[1];
  }
  return props.backgroundColor;
});
const navbarStyle = computed(() => {
  return {
    paddingTop: props.statusBarHeight || statusBarHeight.value + 'px',
    backgroundColor: resolvedBackgroundColor.value,
  };
});

const back = () => {
  if (props.isSelfBack) {
    emit('back');
    return;
  }
  if (props.close) {
    native.jhkLegcayAPi.finish();
  } else {
    window.history.back();
  }
};
const emit = defineEmits(['click-right', 'back']);
setAttributeDefault(props.supportedSkin, '.jhk-nav-bar');
</script>
<style lang="less" scoped>
.nav-bar-container {
  width: 375px;
  height: 44px;
  line-height: 44px;
  display: flex;
  justify-content: space-between;
  flex: none;

  .left {
    width: 10%;
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 10%;
  }

  .left-img {
    width: 24px;
    height: 24px;
  }

  .title {
    font-size: 17px;
    color: var(--component-nav-bar-title-color);
    text-align: center;
    line-height: 44px;
    flex: auto;
    width: 60%;
    display: flex;
    justify-content: center;
  }
  .title-light {
    color: #ffffff;
  }

  .middle {
    width: 60%;
    display: flex;
    justify-content: center;
    position: relative;
    flex: auto;

    .middle-content {
      padding: 0px 18px;
    }

    .color-offline {
      color: #1a1a1a;
    }

    .line {
      width: 18px;
      height: 3px;
      background: #1a1a1a;
      border-radius: 1.5px;
      position: absolute;
      transition: all 0.3s;
      top: 40px;
      display: none;
    }

    .line-offline {
      background: #ffffff;
    }
  }

  .right {
    width: 20%;
    height: 44px;
    line-height: 44px;
    flex: none;
    display: flex;
    justify-content: center;
    align-items: center;
    .right-img {
      width: 24px;
      height: 24px;
    }
  }
}
.android {
  .font-bold {
    font-family: PingFangSC-Regular, Avenir, Helvetica, Arial, sans-serif;
    font-weight: bold;
  }
}
.ios {
  .font-bold {
    font-family: PingFangSC-Medium, Avenir, Helvetica, Arial, sans-serif;
    font-weight: 500;
  }
}
</style>
