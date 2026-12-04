/* eslint-disable no-unused-vars */
/* eslint-disable consistent-this */
// #region serialPromise
const defaultGroupKey = 'main';
// 共享的标记索引
let shareIndex = 0;
const calcFuncConfig = function (param, that, args) {
  param = typeof param === 'function' ? param.call(that, ...args) : param;
  return param;
};
const getGroupBase = function ({ getGroup, method, args }) {
  let group = getGroup(...args);
  if (typeof group === 'string') {
    group = group || defaultGroupKey;
    method[group] = method[group] || {};
    return method[group];
  }
  return group;
};
const buildNewSerialPromise = function ({ method, args, lastKey, saveArgs, group, funcName, lock, duration }) {
  const that = this;
  const isFirst = !group.promise;
  const isLock = !isFirst && calcFuncConfig(lock, that, args);
  // 记录最后输入的参数;对于首次执行的promise，saveArgs方法接受到的第三个参数一定是空数组
  group.lastArgs = saveArgs(args, group.lastArgs || [], (isFirst ? [] : group.promiseLastArgs) || []);
  if (isFirst) {
    const innerPromise = (async () => {
      try {
        const data = await method.apply(that, args);
        return data;
      } catch (err) {
        // 仅在出错的时候，立刻中断锁定
        group.promise = null;
        throw err;
      }
    })();
    group.promise = (async () => {
      const [result] = await Promise.all([
        innerPromise,
        duration > 0 ? new Promise((resolve) => setTimeout(resolve, duration)) : null,
      ]);
      group.promise = null;
      return result;
    })();
    // 增加一个专供首次调用的promise
    group.promise.innerPromise = innerPromise;
    // 记录最初动作发起方
    group.promiseLastKey = lastKey;
    // 记录最初动作发起方的参数
    group.promiseLastArgs = args;
  } else if (isLock) {
    throw { lock: true, funcName: calcFuncConfig(funcName, that, args) };
  }
};

const calcAcceptResult = function ({ lastKey, checkResult, group, isEnd }) {
  // 判断是否是最初发起方
  const isOriginAction = lastKey === group.promiseLastKey;
  // 如果结果满意，或者 虽然结果不满意但是是发起方,或者重试终止
  const result = checkResult || isOriginAction || isEnd;
  return result;
};
const waitCurrentPromise = async function ({ group, lastKey }) {
  if (!group.promise) {
    console.log('时序调用异常');
    return null;
  }
  const isFirst = group.promiseLastKey === lastKey;
  let result;
  if (isFirst) {
    // 首次执行等待内部promise
    result = await group.promise.innerPromise;
  } else {
    // 非首次执行需要受到duration的限制
    result = await group.promise;
  }
  return result;
};
const waitAction = async function ({ method, args, accept, lastKey, tryFunc, group, isEnd, duration }) {
  let finalResult;
  let finalErr;
  const that = this;
  // 执行结果检查
  let checkResult;
  try {
    finalResult = await waitCurrentPromise.call(that, {
      group,
      duration,
      lastKey,
    });
    checkResult = accept(finalResult, group.lastArgs || [], args);
  } catch (err) {
    // 存在错误的场景必须识别
    finalErr = err || null;
    checkResult = false;
  }
  const isAcceptResult = calcAcceptResult({
    lastKey,
    method,
    checkResult,
    group,
    isEnd,
  });
  if (isAcceptResult) {
    /**
     * 如果接受结果
     */
    if (finalErr !== undefined) {
      throw finalErr;
    }
    return finalResult;
  } else if (!group.promise) {
    // 如果无法接受该返回值,并且有新的参数传入，就使用最后的参数重新执行
    finalResult = await tryFunc.apply(that, group.lastArgs);
  } else {
    // 中间状态等待查询
    finalResult = await waitCurrentPromise.call(that, {
      group,
      duration,
      lastKey,
    });
  }
  return finalResult;
};
/**
 * 将某个返回Promise的方法作为串行调用，
 * 若一个过程已经进行，其余调用均等待此过程结束
 * @param {function} method - 需要被包装的方法
 * @param {object} config -包装配置
 * @param {function} config.accept - 决定 是否接受返回结果 的同步方法
 * 如果不接受，并且有新的调用，新的调用将按照最后一次执行的参数重新执行并等待结果。
 * 首次调用或单次调用始终不适用新参数。
 * (result,lastArgs,args)=>!!result
 * --result  Promise方法的最终返回值
 * --lastArgs 记忆的方法参数数组===saveArgs方法返回值
 * --args 进入等待的调用自身的执行参数数组
 * --returns true|false 是否接受最后的结果
 * @param {function} config.saveArgs - 记忆方法执行参数
 * (args,lastArgs,promiseLastArgs)=>args
 * --args 当次方法的参数数组
 * --lastArgs 记忆的方法参数数组
 * --promiseLastArgs 出现重复请求时，当前正在执行的过程方法参数数组
 * --returns 要求返回需要记忆的 参数数组
 * @param {function} config.getGroup - 根据方法参数 分组限流控制
 * (...args)=>'main' 返回字符串，则按照字符串分组
 * (...args)=>({}) 返回对象，则以该对象储存分组执行数据
 * (...args)=>null 返回null,则不执行限流控制
 * @param {string|function} config.funcName - 调用串行包装器的业务方法名，用于调试
 * 也可以是一个返回业务方法名的方法,参数是原方法的参数，用于组合方法名
 * @param {function|boolean} config.lock -
 * 在某些情况下，例如点击操作，应当适用lock逻辑，有其他过程执行时点击失败
 * 但一些加载类的操作，不应当因为有其他过程执行就抛弃，应当等待执行结果
 * ()=>false 传入方法的执行参数，根据参数动态决定方法适用lock还是等待，需要返回true/false
 * 返回true将切换为lock模式
 * @param {number} config.duration - 最低锁定时间(毫秒)，此参数对最初发起的非锁定promise无效
 * 例如一个过程原本执行需要300毫秒，设置duration为600，并不会让最开始执行的过程变成600毫秒才返回，
 * 只会影响非首个过程(600毫秒内并发执行的其他调用),最低等待到锁定结束再发起其他判断
 */
const serialPromiseWrapper = function (
  method,
  {
    accept = () => true,
    saveArgs = (args) => args,
    getGroup = () => defaultGroupKey,
    funcName = '',
    lock = () => false,
    duration = 0,
  } = {},
) {
  const tryFuncFactory = function ({ isEnd = false } = {}) {
    return async function (...args) {
      const that = this;
      // 动态获取业务调用过程
      const group = getGroupBase({ getGroup, method, args });
      const isAlone = !group;
      if (isAlone) {
        // console.info('单独执行方法');
        // 直接执行该方法，不执行额外的限流动作
        const result = await method.apply(that, args);
        return result;
      }
      // 本地标记
      const lastKey = ++shareIndex;
      // 公共标记
      group.lastKey = lastKey;
      // 创建promise
      buildNewSerialPromise.call(that, {
        method,
        args,
        lastKey,
        saveArgs,
        group,
        funcName,
        lock,
        duration,
      });
      // 执行动作
      const result = await waitAction.call(that, {
        method,
        accept,
        lastKey,
        tryFunc: tryFuncFactory({ isEnd: true }),
        group,
        isEnd,
        args,
        duration,
      });
      return result;
    };
  };
  return tryFuncFactory({ isEnd: false });
};
/**
 * 将某个返回Promise的方法作为串行调用，
 * 若一个过程已经进行，其余调用均等待此过程结束
 * @param {object|function} config - 等待包装的方法，或者包装配置
 * @param {function} config.accept - 决定 是否接受返回结果 的同步方法
 * 如果不接受，并且有新的调用，新的调用将按照最后一次执行的参数重新执行并等待结果。
 * 首次调用或单次调用始终不适用新参数。
 * (result,lastArgs,args)=>!!result
 * --result  Promise方法的最终返回值
 * --lastArgs 记忆的方法参数数组===saveArgs方法返回值
 * --args 进入等待的调用自身的执行参数数组
 * --returns true|false 是否接受最后的结果
 * @param {function} config.saveArgs - 记忆方法执行参数
 * (args,lastArgs,promiseLastArgs)=>args
 * --args 当次方法的参数数组
 * --lastArgs 记忆的方法参数数组
 * --promiseLastArgs 出现重复请求时，当前正在执行的过程方法参数数组
 * --returns 要求返回需要记忆的 参数数组
 * @param {function} config.getGroup - 根据方法参数 分组限流控制
 * (...args)=>'main' 返回字符串，则按照字符串分组
 * (...args)=>({}) 返回对象，则以该对象储存分组执行数据
 * (...args)=>null 返回null,则不执行限流控制
 * @param {string|function} config.funcName - 调用串行包装器的业务方法名，用于调试
 * 也可以是一个返回业务方法名的方法,参数是原方法的参数，用于组合方法名
 * @param {function|boolean} config.lock -
 * 在某些情况下，例如点击操作，应当适用lock逻辑，有其他过程执行时点击失败
 * 但一些加载类的操作，不应当因为有其他过程执行就抛弃，应当等待执行结果
 * ()=>false 传入方法的执行参数，根据参数动态决定方法适用lock还是等待，需要返回true/false
 * 返回true将切换为lock模式
 * @param {number} config.duration - 最低锁定时间(毫秒)，此参数对最初发起的非锁定promise无效
 * 例如一个过程原本执行需要300毫秒，设置duration为600，并不会让最开始执行的过程变成600毫秒才返回，
 * 只会影响非首个过程(600毫秒内并发执行的其他调用),最低等待到锁定结束再发起其他判断
 */
export const serialPromise = function (config) {
  if (typeof config === 'function') {
    return serialPromiseWrapper(config, {});
  }
  return function (method) {
    return serialPromiseWrapper(method, config);
  };
};
// #endregion
