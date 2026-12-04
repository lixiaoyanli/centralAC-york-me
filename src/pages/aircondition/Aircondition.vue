<template>
  <BaseLayout
    :close="close"
    :navList="navList"
    :scroll-style="controlPageStlye"
    :show-safe-bottom="false"
    :static-style="controlPageStaticStlye"
    recordTopMark="HomePage"
  >
    <template #nav-bar-left>
      <img class="nav-bar-left" :src="`${backPng}`" />
    </template>
    <template #nav-bar-right>
      <img :src="`${ellipsisPng}`" class="setting-icon" alt="right" @click.stop="handlEllipsis" />
    </template>
    <template #default>
      <component v-for="item in state.navList" :key="item.id" :is="item.componentName" v-show="item.isShowComponent" />
    </template>
  </BaseLayout>
</template>

<script setup>
import { computed, reactive, defineProps, onMounted } from 'vue';
import { useRouter, useStore } from '@/hooks/vueApi.js';
import BaseLayout from '@/components/base/BaseLayout.vue';
import tabConstants from '@/constants/tabConstants.js';
import backPng from '@/assets/images/common/back_white.png';
import ellipsisPng from '@/assets/images/common/ellipsis_white.png';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode.js';
import { useCloudCacheData } from '@/hooks/useCloudCacheData';

const props = defineProps({
  categoryCode: {
    type: String,
    default: '',
  },
  enterCode: {
    type: String,
    default: '',
  },
});
// 判断：不是从设备页进入返回false,退回上一页，反之退回首页
const close = computed(() => {
  return props.enterCode != '1';
});
// 勿删！！！getters.controlPageStlye中使用，需要先在此创建
// eslint-disable-next-line no-unused-vars
const { status: onlineStatus } = useGetFunctionViewDetail(STATE_CODE.ONLINE, FUNCTION_CODE.ONLINE);
// eslint-disable-next-line no-unused-vars
const { status: powerStatus } = useGetFunctionViewDetail(STATE_CODE.POWER_CONTROL, FUNCTION_CODE.POWER_CONTROL);

const { navList } = tabConstants;
const $router = useRouter();
const store = useStore();
const state = reactive({
  navList: navList,
});
const controlPageStlye = computed(() => {
  return store.getters.controlPageStlye || {};
});

const controlPageStaticStlye = computed(() => {
  return {
    backgroundColor: controlPageStlye.value.backgroundColor,
  };
});
const handlEllipsis = () => {
  $router.push({ name: 'SettingUp' });
};

// 页面挂载时初始化云缓存数据
onMounted(() => {
  useCloudCacheData();
});
</script>

<style lang="less" scoped>
.page-container {
  background: none;

  .setting-icon {
    width: 24px;
    height: 24px;
  }

  .nav-bar-left {
    width: 24px;
    height: 24px;
  }
}
</style>
