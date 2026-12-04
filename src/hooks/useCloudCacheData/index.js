import store from '@/store';
import { getSortedFunctionList } from '@/api/sortFunctionList';

// 云缓存业务类型列表
const allNeedCacheCode = [
  // 附加功能排序
  'sortCommonFunctions',
];

/**
 * 初始化云缓存数据
 * @param {Array} selfCodeList - 可选,指定需要获取的业务类型列表
 * @returns {Promise<void>}
 */
export const useCloudCacheData = async (selfCodeList) => {
  try {
    const { data: { payload = {} } = {} } = await getSortedFunctionList(selfCodeList || allNeedCacheCode);

    if (payload?.status === 'SUCCESS') {
      const allDataStrList = payload?.businessDatas || [];

      // 将接口返回的数据转换为对象格式
      const obj = allDataStrList.reduce((acc, cur) => {
        acc[cur.businessDataType] = JSON.parse(cur.businessData || '[]');
        return acc;
      }, {});

      // 合并更新数据到 Vuex
      store.commit('setCloudCacheData', {
        ...store.state.allCloudCacheData,
        ...obj,
      });
    } else {
      throw new Error('接口状态ERROR');
    }
  } catch (e) {
    console.error('[useCloudCacheData] 获取云缓存数据失败:', e);
    if (!store.state.allCloudCacheData) {
      store.commit('setCloudCacheData', {});
    }
  }
};
