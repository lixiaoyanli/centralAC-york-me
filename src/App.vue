<template>
  <div id="app">
    <template v-if="appLoading">
      <!-- 当前暂无 Loading UI -->
      <LoadingView />
    </template>

    <template v-else-if="appError">
      <ErrorView :text-list="appErrorTexts" @retry="handleAppRetry" />
    </template>

    <template v-else>
      <keep-alive>
        <router-view v-if="$route.meta.keepAlive" />
      </keep-alive>
      <router-view v-if="!$route.meta.keepAlive" />
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { GLOBAL_EVENT } from '@/constants/event';
import store from '@/store';
import ErrorView from '@/components/base/ErrorView.vue';
import LoadingView from '@/components/base/LoadingView.vue';
import _global from '@/utils/global';

const appLoading = computed(() => {
  return store.state.appStatus.loading ?? false;
});

const appError = computed(() => {
  return store.state.appStatus.error ?? false;
});

const appErrorTexts = ['加载失败', '请检查网络后重试'];

const handleAppRetry = () => {
  _global.EventBus.$emit(GLOBAL_EVENT.REFRESH);
};
</script>
