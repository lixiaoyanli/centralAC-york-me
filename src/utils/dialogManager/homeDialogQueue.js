import { DialogQueueManager } from './dialogQueueManager';

/**
 * 首页弹窗的key集合，用于各个模块引用
 */
export const homeDialogKey = {
  // 哈利弹窗
  HALI: 'HALI',
  // ai好空气
  AIGOODAIR: 'AIGOODAIR_GUIDE',
};
export const homeDialogQueueManager = new DialogQueueManager({
  keyList: [
    // ai好空气
    homeDialogKey.AIGOODAIR,
    // 哈利弹窗
    homeDialogKey.HALI,
  ],
  // bindPath: '/pages/index/index',
});
