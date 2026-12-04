import { isCentralACHitachi } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
/**
 * 用于同时下发上下风和左右风的指令做的上下风和左右风数据状态
 */
const sharing = () => {
  const store = {
    upwindAndDownwind: {
      //   value: '66',
      //   method: () => {},
    },
    LeftRightWind: {
      //   value: '66',
      //   method: () => {},
    },
  };

  //写入当前风向的数据
  function actions(type, data) {
    store[type] = { ...store[type], ...data };
  }

  //获取当前风向的数据
  function getState() {
    return store;
  }

  //同步发送指令
  function synchronousInstruction(type) {
    const obj = getState()[type];
    if (Object.keys(getState()[type])?.length && obj.value && !isCentralACHitachi()) {
      // 是否是并发
      obj?.method(obj?.value);
    }
  }
  return () => {
    return {
      store,
      actions,
      getState,
      synchronousInstruction,
    };
  };
};
const stores = sharing();
export default stores;
