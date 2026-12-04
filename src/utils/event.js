/* eslint-disable no-underscore-dangle */
const initArray = (base, key) => {
  if (!(base[key] instanceof Array)) {
    base[key] = [];
  }
  return base[key];
};
const dispose = (base, key) => {
  try {
    delete base[key];
  } catch (err) {
    base[key] = undefined;
  }
};
const delFunc = (base, key, func) => {
  const events = initArray(base, key);
  const index = events.findIndex((x) => x === func);
  if (index !== -1) {
    events.splice(index, 1);
  }
  return events;
};
const addFunc = (base, key, func) => {
  const events = delFunc(base, key, func);
  events.push(func);
  return events;
};
export const createEvent = () => {
  let pool = {};
  const listener = {
    on(key, func) {
      addFunc(pool, key, func);
    },
    off(key, func) {
      if (key === undefined) {
        pool = {};
        return;
      }
      if (func === undefined) {
        dispose(pool, key);
        return;
      }
      delFunc(pool, key, func);
    },
    /**
     * 注册排他事件
     * 注册后，其他事件均被清除
     * 通常用于在初始化阶段清除已注册方法，防止重复注册
     */
    one(key, func) {
      listener.off(key);
      listener.on(key, func);
    },
    /**
     * 注册使用一次后就移除队列的事件
     */
    once(key, func) {
      const newFunc = function (...args) {
        delFunc(pool, key, newFunc);
        return func(...args);
      };
      listener.on(key, newFunc);
    },
    /**
     * 执行注册的方法
     */
    emit(key, ...args) {
      const events = initArray(pool, key);
      let result;
      [...events].forEach((x) => {
        if (x) {
          try {
            // 返回队列里最后一个成功执行的方法返回值
            result = x(...args);
          } catch (err) {
            //
          }
        }
      });
      return result;
    },
    getListener(key) {
      return pool[key];
    },
  };
  // 添加别名
  listener.trigger = listener.emit;
  return listener;
};
const event = createEvent();
export default event;
