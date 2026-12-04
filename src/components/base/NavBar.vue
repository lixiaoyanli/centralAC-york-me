<template>
  <div class="nav-bar-container" :style="navbarStyle" ref="navRef">
    <!-- 左侧插槽 -->
    <div class="left" @click.stop="back">
      <slot name="left">
        <img class="left-img" src="@/assets/images/common/back_white.png" />
      </slot>
    </div>

    <!-- title 插槽（默认插槽） -->
    <div v-if="!showMiddles" class="title font-bold" :class="iosFontClassName">
      <slot />
    </div>

    <!-- tabs 数组 -->
    <div class="middle" v-if="showMiddles">
      <div v-for="(item, index) in middlesList" :key="index" @click="changeTab(index)" class="middle-content">
        <span :class="item.className">{{ item.name }}</span>
      </div>
      <div :style="lineStyle" class="line" :class="lineClassName" v-if="showLine" />
    </div>

    <!-- 右侧插槽 -->
    <div class="right">
      <slot name="right" />
    </div>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue';
import native from '@aiot-jhk/native';
import { useStore } from '@/hooks/vueApi.js';
import { clearRefreshInterval } from '@/utils/global';

const { isAndroid } = native;
const props = defineProps({
  //关闭webview场景传true
  close: Boolean,
  navList: Array,
  navBarBackgroundColor: {
    type: String,
    default: '',
  },
  onlineStatus: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['changeTab']);

const navRef = ref();

const store = useStore();
const navbarStyle = computed(() => {
  return store.getters.statusBarStyle || {};
});

const middles = computed({
  get() {
    return props.navList || [];
  },
  set(list) {
    emit('changeTab', list);
  },
});
const changeTab = (index) => {
  const list = middles.value.slice();
  list.forEach((ele, position) => {
    if (index !== position) {
      ele.isSelect = false;
      ele.isShowComponent = false;
    } else {
      ele.isSelect = true;
      ele.isShowComponent = true;
    }
  });
  middles.value = list;

  store.commit('setTab', list[index].id);

  updteLineStyle(index);
};
const showLine = computed(() => {
  return middles.value.length > 1;
});
const showMiddles = computed(() => {
  return middles.value.length > 0;
});
const iosFontClassName = isAndroid ? '' : ' ios-font-class';
const middlesList = computed(() => {
  const offlineClassName = !props.onlineStatus ? ' color-offline' : '';
  const iosFontClassName = isAndroid ? '' : ' ios-font-class';
  return middles.value.map((item) => {
    return {
      ...item,
      className: (item.isSelect ? `select-class font-bold${iosFontClassName}` : 'unselect-class') + offlineClassName,
    };
  });
});

// 下划线样式
const leftPercent = ref('18.6667vw');
const lineStyle = computed(() => {
  return `left:${leftPercent.value};`;
});
const lineClassName = computed(() => {
  return !props.onlineStatus ? ' line-offline' : '';
});
const updteLineStyle = (index) => {
  if (!navRef.value) {
    return;
  }
  const $line = navRef.value.querySelector('.line');
  const $middles = navRef.value.querySelectorAll('.middle-content');
  if (!$middles.length || !$line) {
    return;
  }
  const bodyWidth = document.documentElement.clientWidth; //页面宽度
  const classDom = $middles[index];
  const lineWidth = $line.clientWidth;
  const { clientWidth, offsetLeft } = classDom;
  // console.log(clientWidth, offsetLeft, lineWidth);
  const percent = ((offsetLeft + clientWidth / 2 - lineWidth / 2) / bodyWidth) * 100; //下划线为18px去掉一半9
  leftPercent.value = percent.toFixed(4) + 'vw';
};
onMounted(() => {
  if (showMiddles.value) {
    updteLineStyle(store.state.deviceHome.currentTab - 1);
  }
});

const back = () => {
  if (props.close) {
    clearRefreshInterval();
    native.jhkLegcayAPi.finish();
  } else {
    window.history.back();
  }
};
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
    margin-right: 5%;
  }

  .left-img {
    width: 24px;
    height: 24px;
  }

  .ios-font-class {
    font-family: @PingFangSC-Medium;
  }

  .title {
    font-size: 17px;
    color: #fff;
    text-align: center;
    line-height: 44px;
    flex: auto;
    width: 70%;
    font-weight: 500;
  }

  .middle {
    width: 70%;
    display: flex;
    justify-content: center;
    position: relative;
    flex: auto;

    .middle-content {
      padding: 0px 18px;
    }

    .select-class {
      height: 24px;
      font-size: 17px;
      color: #fff;
      text-align: center;
      font-weight: 500;
    }

    .unselect-class {
      height: 24px;
      opacity: 0.8;
      font-family: @PingFangSC-Regular;
      font-size: 17px;
      color: #1a1a1a;
      text-align: center;
      font-weight: 400;
    }

    .color-offline {
      color: #fff;
    }

    .line {
      width: 18px;
      height: 3px;
      background: #1a1a1a;
      border-radius: 1.5px;
      position: absolute;
      transition: all 0.3s;
      top: 40px;
    }

    .line-offline {
      background: #1a1a1a;
    }
  }

  .right {
    width: 15%;
    height: 44px;
    line-height: 44px;
    flex: none;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
