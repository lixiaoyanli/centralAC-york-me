<template>
  <div class="error-view flex-center-center">
    <div class="nav-bar">
      <NavBar :close="navBarClose">
        <template slot="left">
          <img v-show="showArrow" class="nav-bar-left" :src="backPng" />
        </template>
      </NavBar>
    </div>
    <div class="loading">
      <img class="icon-loading" :src="DATA_LOADING_ICON" alt="" />
      <div class="loading-text">加载中...</div>
    </div>
  </div>
</template>
<script setup>
import NavBar from './NavBar.vue';
import DATA_LOADING_ICON from '@/assets/images/common/loading-pic.png';
import backPng from '@/assets/images/common/back_white.png';
import { useStore } from '@/hooks/vueApi';
import { computed } from 'vue';

defineProps({
  navBarClose: {
    type: Boolean,
    default: true,
  },
});
const store = useStore();
const showArrow = computed(() => {
  return store.state.webViewInfo?.statusBar?.height;
});
</script>

<style lang="less" scoped>
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;

  .nav-bar-left {
    width: 24px;
    height: 24px;
  }
}

.error-view {
  width: 100%;
  height: 100%;
  flex-direction: column;
  background: #222426;

  &-icon {
    width: 128px;
    height: 128px;
    flex: none;
    margin-bottom: 14px;
  }

  &-text {
    width: 100%;
    line-height: 24px;
    font-size: 16px;
    color: #666666;
    letter-spacing: 0;
    text-align: center;
    font-weight: 500;
  }

  &-button-retry {
    width: 275px;
    height: 50px;
    background-image: linear-gradient(-38deg, #13bdc0 0%, #22cacd 96%);
    box-shadow: 0px 11px 22px 0px rgba(24, 193, 194, 0.13);
    border-radius: 32px;
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 0;
    font-weight: 500;
    margin-top: 30px;
  }
}

.loading {
  .icon-loading {
    width: 36px;
    height: 36px;
    animation: fadenum 3s linear infinite;
  }

  @keyframes fadenum {
    100% {
      transform: rotate(360deg);
    }
  }

  &-text {
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: #666666;
    letter-spacing: 0;
    font-weight: 400;
  }
}
</style>
