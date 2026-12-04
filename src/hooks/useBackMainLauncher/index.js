import store from '@/store';
import { useRouter } from '@/hooks/vueApi';
import { computed, watch } from 'vue';
import { Dialog } from 'vant';

const onlineStatus = computed(() => {
  return store.getters.onlineStatus;
});

const backMainLauncher = (router) => {
  Dialog.alert({
    message: '设备已离线，请上线后再试',
    confirmButtonText: '返回',
    showCancelButton: false,
  })
    .then(() => {
      // 清空历史记录，并导航到首页
      const routeHistory = window.history.length - 1;
      if (routeHistory > 0) {
        router.go(-routeHistory);
      }
      router.replace({ name: 'MainLauncher' });
    })
    .catch(() => {});
};

export default function useBackMainLauncher() {
  const router = useRouter();
  watch([() => onlineStatus.value, () => router?.app?._route], ([newOnlineStatus, newRoute]) => {
    // 离线后所有Dialog关闭
    if (!newOnlineStatus) {
      Dialog.close();
    }
    // 是否APP直接跳转二级页
    const isFromPage = +newRoute?.query?.fromPage === 1;
    if (!newOnlineStatus && !newRoute?.meta?.offlineNoBackFlag && !isFromPage) {
      backMainLauncher(router);
    }
  });
}
