import { ref } from 'vue';

/**
 * 文案
 * @param {object} [options] 调用方兼容参数
 * @param {Function} [options.getRecentTimerList] 最近定时数据查询接口
 * @param {object} [options.timerLabels] 定时文案标签
 * @returns {object} 空实现状态与方法集合
 */
export const useWaterTimer = ({ getRecentTimerList, timerLabels = {} } = {}) => {
  return {
    hasWaterTimer: ref(false),
    waterTimerInfo: ref(null),
    isHotWaterActive: ref(false),
    isSupportDomesticHotWater: ref(false),
    unitText: ref(''),
    timerLabels,
    timeText: {
      ON: '开',
      OFF: '关',
      TOMORROW: '明天',
    },
    getTimerListData: getRecentTimerList || (() => {}),
    showWaterTimerIcon: ref(false),
    clearInfoTimer: () => {},
  };
};

export default useWaterTimer;
