<template>
  <div class="error-view flex-center-center">
    <div class="nav-bar">
      <NavBar :close="close">
        <template slot="left">
          <img v-show="showArrow" class="nav-bar-left" :src="backPng" />
        </template>
      </NavBar>
    </div>
    <img class="error-view-icon" :src="DATA_ERROR_ICON" />
    <p v-for="(text, index) in errorTips" :key="index" class="error-view-text">
      {{ text }}
    </p>
    <button type="button" class="error-view-button-retry" @click="handleRetry">
      {{ retryText }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { throttle as $LoThrottle, castArray as $LoCastArray } from 'lodash-es';
import DATA_ERROR_ICON from '@/assets/images/common/data_error.png';
import NavBar from './NavBar.vue';
import backPng from '@/assets/images/common/back_white.png';
import { useStore } from '@/hooks/vueApi';
import { parseSearch } from '@/utils/url-tool';

const props = defineProps({
  textList: {
    type: [Array, String],
    default: '加载失败',
  },
  retryText: {
    type: String,
    default: '重试',
  },
});
const emit = defineEmits(['retry']);
const enterCode = parseSearch(window.location.search).enterCode;
const close = computed(() => {
  return enterCode != '1';
});

const errorTips = computed(() => {
  return $LoCastArray(props.textList);
});

const handleRetry = $LoThrottle(
  () => {
    emit('retry');
  },
  {
    wait: 500,
    leading: true,
    trailing: true,
  },
);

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
  background-color: #f7f6f8;

  &-icon {
    width: 210px;
    height: 200px;
    flex: none;
  }

  &-text {
    width: 100%;
    font-family: @PingFangSC-Regular;
    font-size: 16px;
    color: #666666;
    letter-spacing: 0;
    text-align: center;
    line-height: 21px;
    font-weight: 400;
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
</style>
