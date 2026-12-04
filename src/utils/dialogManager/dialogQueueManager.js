import { createDelayRejectPromise, createDelayResolvePromise } from '../promises';
const log = {
  info(...args) {
    console.log(...args);
  },
};

const util = {
  getCurrentPath() {
    return location.hash.replace(/^#/, '');
  },
};

export const defaultDialogShowFunc = () => false;
export const getDefaultDialogQueueSetting = () => {
  return {
    /**
     * online=false时，不参与弹窗轮候显示
     */
    online: false,
    /**
     * 标记当前弹窗正在展示
     */
    ing: false,
    /**
     * 允许返回promise
     * 队列管理器会等待结果
     * 如果promise的最终结果是false，则不会显示弹窗，并寻找下一个可用弹窗展示
     * 如果promise的最终结果是function,则会执行该方法以显示弹窗，执行后，如果方法继续返回function，则作为onClose存储，窗口关闭时调用
     */
    show: defaultDialogShowFunc,
  };
};
/**
 * 队列管理器的配置
 */
export const DialogQueueManagerSetting = {
  // 展示弹窗等待的最大时间
  showMaxWaitTime: 10000,
  // 初始阶段最低等待延迟
  initMinDelay: 200,
};
/**
 * 创建弹窗预约队列数组
 */
export const createDialogQueueList = (keyList = []) => {
  const queueList = [];
  keyList.forEach((key) => {
    queueList.push({
      key,
      ...getDefaultDialogQueueSetting(),
    });
  });
  return queueList;
};
/**
 * 弹窗队列管理器
 */
export class DialogQueueManager {
  keyList = [];
  // 内部队列
  list = [];
  // show方法的盐值，如果发生变化，那之前的show动作会停止执行
  showSalt = 0;
  // 当前批次的弹窗绑定的页面，如果当前页面不是绑定的页面，则不会展示弹窗
  bindPath = '';
  constructor({ keyList = [], bindPath = '' } = {}) {
    this.bindPath = bindPath;
    this.keyList = keyList;
    this.reset();
  }
  /**
   * 更新队列元素
   */
  setItem = ({ key, ...otherProps } = {}) => {
    const item = this.list.find((item) => item.key === key);
    if (!item) {
      throw `DialogQueueManager: key ${key} not found`;
    }
    Object.assign(item, otherProps);
  };
  /**
   * 某队列元素设定参与弹窗轮候显示
   */
  setOnline = (key, { show, online = true } = {}) => {
    const setting = { key, online };
    if (show) {
      setting.show = show;
    }
    // log.info('setOnline', setting.key);
    this.setItem(setting);
  };
  show = async ({ delay = DialogQueueManagerSetting.initMinDelay } = {}) => {
    if (this.bindPath) {
      const currentPath = util.getCurrentPath();
      if (currentPath.indexOf(this.bindPath) !== 0) {
        // log.info('DialogQueueManager.show', 'not bind path', currentPath.substring(0, 20));
        return false;
      }
    }
    this.showSalt++;
    const showSalt = this.showSalt;
    // let now = Date.now();
    // log.info('dialogQueueManager show', showSalt, now);
    try {
      // 等待加载
      await createDelayResolvePromise(delay);
      if (this.showSalt !== showSalt) {
        throw 'DialogQueueManager: 展示方法已发生变化,阻止执行1';
      }
      // log.info('经过了最低延迟', Date.now() - now);
      // 筛选当前可以展示的队列列表
      const onlineList = this.list.filter((item) => item.online);
      if (onlineList.length === 0) {
        throw 'DialogQueueManager: 没有可用的dialog';
      }
      const someIsIng = onlineList.some((item) => item.ing);
      if (someIsIng) {
        throw 'DialogQueueManager: 其他dialog正在展示';
      }
      // log.info('等待注册结束开始执行', onlineList.map((x) => x.key).join(','));

      for (let i = 0; i < onlineList.length; i++) {
        const item = onlineList[i];
        try {
          // now = Date.now();
          // log.info('正在执行项的show方法', item.key);
          const showResult = await Promise.race([
            (async () => {
              const minDelayPromise = createDelayResolvePromise(delay);
              const res = await item.show();
              if (res === false) {
                return res;
              }
              await minDelayPromise;
              return res;
            })(),
            // 最大超时处理
            createDelayRejectPromise(DialogQueueManagerSetting.showMaxWaitTime),
          ]);
          if (this.showSalt !== showSalt) {
            throw 'DialogQueueManager: 展示方法已发生变化,阻止执行2,' + item.key;
          }
          // log.info('执行项的show方法结束', item.key, Date.now() - now);
          if (showResult === false) {
            // 如果该弹窗决定不展示，则跳过
            item.ing = false;
            // log.info('决定不展示', item.key);
            continue;
          } else if (typeof showResult === 'function') {
            item.ing = true;
            log.info('决定展示', item.key);
            // 如果该弹窗决定展示，并且返回了一个函数，则将该函数缓存起来
            const onClose = await showResult({
              next: async () => {
                await createDelayResolvePromise(0);
                await this.next();
              },
            });
            if (typeof onClose === 'function') {
              item.onClose = onClose;
            }
            break;
          }
          throw 'DialogQueueManager: show方法返回值不是function或false';
        } catch (errItem) {
          item.ing = false;
          log.info('队列元素show方法执行失败', errItem);
          continue;
        }
      }
    } catch (err) {
      log.info('队列展示异常：', err);
    }
  };
  next = async () => {
    try {
      // log.info('DialogQueueManager.next', 'start');
      await this.hide();
      // 重新调用队列管理器的show方法
      await this.show({ delay: 0 });
    } catch (err) {
      log.info('DialogQueueManager.next.error', err);
    }
  };
  /**
   * 单纯关闭正在打开的弹窗，防止无法释放ing变量
   */
  hide = async () => {
    try {
      // 找到当前正在展示的队列元素
      const ingItem = this.list.find((item) => item.ing);
      if (!ingItem) {
        throw '没有正在展示的队列元素';
      }
      // 如果有缓存的onClose函数，则执行
      try {
        // log.info('hide 触发当前元素的onClose函数', ingItem.key);
        ingItem.onClose && (await ingItem.onClose());
      } catch (err) {
        log.info('队列元素onClose方法执行失败', err);
      }
      // 关闭当前正在展示的队列元素
      ingItem.ing = false;
      // 设置当前元素下线，防止重复展示
      ingItem.online = false;
      // log.info(ingItem.key, '下线');
    } catch (err) {
      log.info('DialogQueueManager.close', err);
    }
  };
  /**
   * 重置队列
   */
  reset = () => {
    this.list = createDialogQueueList(this.keyList);
  };
}
