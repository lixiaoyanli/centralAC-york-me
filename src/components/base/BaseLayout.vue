<template>
  <div class="page-container">
    <NavBar
      :class="[navbarClass, 'online']"
      :close="close"
      :navList="navList"
      :online-status="onlineStatus"
      :style="showOtherColorNavBar"
      @changeTab="handleChangeTab"
    >
      <template slot="left">
        <slot name="nav-bar-left" />
      </template>
      <slot name="nav-bar-title" />
      <template slot="right">
        <slot name="nav-bar-right" />
      </template>
    </NavBar>

    <div
      class="scroll-container with-safe-bottom clear-fix"
      :style="staticStyle"
      ref="scrollRef"
      @scroll="handleScroll"
    >
      <div class="scroll-context" :style="scrollStyle">
        <div class="page-nav-bar-placeholder" :style="navbarStyle" />
        <slot />
      </div>
      <div v-if="showSafeBottom" class="ios-safe-bottom" />
    </div>
    <slot name="other" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { throttle as $LoThrottle } from 'lodash-es';
import { useStore } from '@/hooks/vueApi';
import useVuex from '@/hooks/use-vuex';
import NavBar from '@/components/base/NavBar.vue';
// import useDisableSpringEffect from '@/hooks/useDisableSpringEffect';

const store = useStore();
const navbarStyle = computed(() => {
  return store.getters.statusBarStyle || {};
});
const onlineStatus = computed(() => {
  // return store.state.deviceStatus['onlineStatus'] === '1';
  return store.getters.onlineStatus;
});

const props = defineProps({
  //关闭webview场景传true
  close: Boolean,
  navList: Array,
  showSafeBottom: {
    type: Boolean,
    default: true,
  },
  scrollStyle: {
    type: Object,
    default: null,
  },
  staticStyle: {
    type: Object,
    default: null,
  },
  showOtherColorNavBar: {
    type: Object,
    default: null,
  },
  recordTopMark: {
    type: String,
    default: null,
  },
});
const emit = defineEmits(['changeTab']);

// 滚动功能
const { scrollTop, setLayoutsItem } = useVuex(store, {
  states: {
    scrollTop(state) {
      return state.deviceHome.layouts?.aiControl?.scrollTop || 0;
    },
  },
  mutations: ['setLayoutsItem'],
});
const scrollRef = ref();
const updateScrollTopNow = (scrollTopNum) => {
  setLayoutsItem({
    layoutName: 'aiControl',
    key: 'scrollTop',
    value: scrollTopNum || 0,
  });
};
const updateScrollTop = $LoThrottle(updateScrollTopNow, 200);
const handleScroll = () => {
  const scrollTopNum = scrollRef.value?.scrollTop ?? 0;
  // console.log(scrollTopNum);
  if (scrollTop.value === 0 || scrollTopNum === 0) {
    updateScrollTop.cancel();
    updateScrollTopNow(scrollTopNum);
  } else {
    updateScrollTop(scrollTopNum);
  }
  if (props.recordTopMark) {
    window.sessionStorage.setItem(props.recordTopMark, scrollTopNum);
  }
};
// const [scrollRef, scrollContextRef, onScroll] = useDisableSpringEffect();
// onScroll(handleScroll);

/**
 * navbar
 */
const navbarClass = computed(() => {
  return scrollTop.value > 0 ? 'page-nav-bar page-nav-bar-show-color' : 'page-nav-bar';
});
const handleChangeTab = (navItem, newIndex) => {
  updateScrollTopNow(0);

  emit('changeTab', navItem, newIndex);
};

onMounted(() => {
  updateScrollTopNow(scrollRef.value?.scrollTop ?? 0);
  if (props.recordTopMark) {
    const scrollTopNum = window.sessionStorage.getItem(props.recordTopMark);
    scrollRef.value.scrollTop = scrollTopNum;
    updateScrollTop(Number(scrollTopNum));
  }
});
</script>

<style lang="less" scoped>
.page-container {
  box-sizing: border-box;
  display: flex;
  flex-flow: column nowrap;
  background-size: 100% auto;
  background-repeat: no-repeat;
  position: relative;
  height: 100vh; // 添加视口高度
  width: 100%;
  overflow: hidden; // 防止容器滚动
}

.page-nav-bar {
  position: absolute;
  left: 0;
  top: 0;
  flex: none;
  z-index: 2000;
  // 导航透明，背景图延伸到全屏
  background: transparent;

  &-show-color.online {
    background: rgb(34, 36, 38);
  }

  &-show-color.offline {
    background: rgb(34, 36, 38);
  }
}

.page-nav-bar-placeholder {
  width: 375px;
  height: 44px;
  flex: none;
}

.scroll-container {
  background-size: 100% auto;
  background-repeat: no-repeat;
  width: 100%;
  flex: 1; // 占据剩余空间
  overflow-y: scroll;
  display: flex;
  flex-flow: column nowrap;
}

.scroll-context {
  background-size: 100% auto;
  background-repeat: no-repeat;
  min-height: 100%;
  width: 100%;
  flex: 1 0 auto;
  display: flex;
  flex-flow: column nowrap;
}
</style>
