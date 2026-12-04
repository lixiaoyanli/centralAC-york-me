/**
 * 防止异步方法被重复执行
 * @param {object} base 按钮所在页面组件的实例this，或者this中的一个变量，this.ing={}
 * @param {string} key='saving' 表示进行中的字段名，比如保存(saving)
 * @param {object} config={} 可选配置 { keep = false, delay = 0 }
 * @param {boolean} config.keep=false 异步方法执行结束后是否保持锁定
 * 如果设置为true，方法执行结束后，变量依然等于true(保持锁定)
 * keep=true 的场景适用于 保存后返回列表的场景，在返回列表过程中，无论怎么点击都不再响应。
 * 需要解锁的时候，调用者自己去修改变量的值为false
 * 如果重新进入页面，就会有新的实例，按钮就会恢复初始的未锁定状态
 * @param {number} config.delay=500 在指定的毫秒数内只响应第一次请求
 * @param {function} config.updater 如何更新内存中的变量，默认是直接赋值，也可以变更成setData等操作
 * @example
 * await util.lock(this.ing,'saving',{keep:false,delay:600})(this.save)(...参数);
 * 或
 * await util.lock(this.data,'saving',{keep:true,updater:(val)=>{this.setData({saving:val});}})(this.save)(...参数);
 * ...
 * this.ing.saving=false // 自己决定什么时候解锁，不解锁点击会一直抛出锁定异常
 * !本方法正好与debounce逻辑相反
 * !debounce是延迟执行最新请求，
 * !lock是执行首次请求，请求过程中锁定
 */
export const lock = function (base, key = 'saving', { keep = false, delay = 0, updater } = {}) {
  if (!base) {
    throw new Error('必须绑定一个组件实例');
  }
  return function (method) {
    return async function (...args) {
      // eslint-disable-next-line consistent-this
      const that = this;
      const runtimeBase = base instanceof Function ? base.call(that, ...args) : base;
      const updateAction =
        updater ||
        ((val) => {
          runtimeBase[key] = val;
        });
      if (runtimeBase[key]) {
        throw { lock: true };
      }
      await updateAction(true);
      const startTime = Date.now();
      try {
        const result = await method.call(that, ...args);
        if (!keep) {
          // 如果不保持锁定,就执行解锁
          const diff = Date.now() - startTime;
          if (!delay || diff >= delay) {
            // 如果没有设置延迟,或者已经超时，则立即解锁
            await updateAction(false);
          } else {
            // delay有效的场景
            const lastSec = delay - diff;
            // 锁在promise返回后依然保持，直到超时
            setTimeout(() => {
              // 延迟解锁
              updateAction(false);
            }, lastSec);
          }
        }
        return result;
      } catch (err) {
        await updateAction(false);
        throw err;
      }
    };
  };
};

export default lock;
