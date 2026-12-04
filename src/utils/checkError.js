import store from '@/store';
import { JHKToast } from '@/components/jhkui';
import { controlLockStatus } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';

function showError() {
  store.commit('setAppStatus', {
    error: true,
    loading: false,
  });
}
// 判断参数中是否存在，自定义项（otherCallback，isShowError）
const findJudgingInfo = (data = []) => {
  const index = data?.findIndex((item) => {
    if (item && typeof item === 'object') {
      return 'otherCallback' in item || 'isShowError' in item;
    }
    return false;
  });

  return {
    judgingData: index >= 0 ? data[index] : {},
    index,
  };
};
// 判断是否是自己throw的错误，否则自定义错误数据
const getErrorinfo = (e, defaultErrorData) => {
  try {
    console.log('网络链接错误：', JSON.parse(e.message));
    return JSON.parse(e.message);
  } catch (error) {
    return defaultErrorData;
  }
};
/**
 * 网络异常判断，showError
 * 自定义项： {isShowError, otherCallback, defaultErrorData}
 * isShowError: true，报错调用showError，直接展示错误页面，默认true
 * otherCallback：存在时，通过otherCallback的返回值是true/false判断是否调用showError，ture时调用
 * otherCallback：不存在时，根据status是否为SUCCESS判断是否调用showError
 * defaultErrorData：自定义接口错误时返回的数据，默认{}
 */
export const checkError = (callback) => {
  return async (...args) => {
    // 判断数据
    const { judgingData } = findJudgingInfo(args);
    const isShowError = judgingData?.isShowError ?? true;
    const otherCallback = judgingData?.otherCallback;
    // defaultErrorData默认错误时返回的数据
    const defaultErrorData = judgingData?.defaultErrorData ?? {};
    try {
      const res = await callback(...args);
      const status = res?.status || res?.payload?.status || res?.data?.payload?.status;
      const result = otherCallback ? otherCallback(res) : true;
      const jsonRes = JSON.stringify(res);
      if (!result) {
        throw new Error(jsonRes);
      }
      if (status !== 'SUCCESS' && !otherCallback) {
        throw new Error(jsonRes);
      }
      return res;
    } catch (e) {
      if (store.getters.isNetDisconnected && isShowError) {
        showError();
      }
      return getErrorinfo(e, defaultErrorData);
    }
  };
};

const getLastArgs = (args, supplementItem) => {
  const { judgingData, index } = findJudgingInfo(args);
  const list = [...args];
  // 如果最后有自定义
  if (index >= 0) {
    // 合并自定义项
    list.splice(index, 1, { ...supplementItem, ...judgingData });
  } else {
    list.push(supplementItem);
  }
  return list;
};
export const resCallback = (res) => {
  const resultCode = res?.resultCode ?? res?.data?.resultCode;
  return +resultCode === 0;
};
// resultCode为0的判断
export const checkOtherError = (callback) => {
  const request = checkError(callback);
  return (...args) => {
    const list = getLastArgs(args, { otherCallback: resCallback });
    return request(...list);
  };
};

const listOtherCallback = (res) => {
  return !!res;
};
// 返回是否有值的判断
export const checkListOtherError = (callback) => {
  const request = checkError(callback);
  return (...args) => {
    const list = getLastArgs(args, {
      otherCallback: listOtherCallback,
      defaultErrorData: [],
    });
    return request(...list);
  };
};

export const checkIsNetDisconnected = (callback, errorCallback) => {
  return async (...args) => {
    try {
      const res = await callback(...args);
      return res;
    } catch (e) {
      if (store.getters.isNetDisconnected) {
        JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络' });
        errorCallback && errorCallback(...args);
      }
      return { isNetDisconnected: store.getters.isNetDisconnected };
    }
  };
};
export const errorToast = () => {
  let message = '系统繁忙，请重试';
  if (store.getters.isNetDisconnected) {
    message = '网络异常，请检查网络';
  }

  // 非固件升级时提示
  if (!controlLockStatus()) {
    JHKToast({ brandTheme: 'york', message });
  }
  return { isNetDisconnected: store.getters.isNetDisconnected };
};
