import {
  // 防冻提醒
  getFreezeProofingInfo,
} from '@/api/aiot';
import store from '@/store';
import _global from '@/utils/global';
import { getControlledDeviceHomeInfo } from '@/utils/native/interface';

// 获取防冻状态
export const getFreezeProofingShowInfo = async () => {
  try {
    const res = await getFreezeProofingInfo();
    const payload = res?.data?.payload;
    store.commit('setFreezeProofingInfo', payload.data);
  } catch (e) {
    console.log('获取防冻提醒失败', e);
  }
};

// 家庭信息
export const getControlledDeviceHomeInfoReq = async () => {
  try {
    const currentHome = await getControlledDeviceHomeInfo(_global.data.deviceInfo);
    _global.data.currentHome = currentHome;
    store.commit('setCurrentHome', _global.data.currentHome);
  } catch (e) {
    console.log('家庭信息获取失败');
  }
};
