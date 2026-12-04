import Home from '@/components/DeviceHome.vue';
import _global from '@/utils/global';
import { computed } from 'vue';
const nickName = computed(() => {
  return _global.data?.deviceControlView?.title ?? '';
});
const tabConstants = {
  navList: [
    {
      name: nickName || '中央空调',
      id: 1,
      isSelect: true,
      componentName: Home,
      isShowComponent: true,
    },
  ],
};
export default tabConstants;
