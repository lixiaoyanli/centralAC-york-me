/**
 * 创建一个手动控制的Promise对象
 */
export const createManualPromise = function () {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  promise.resolve = resolve;
  promise.reject = reject;
  return promise;
};
/**
 * 创建延迟一定时间后完成的promise对象
 * 这里一般用于规定最低的等待时间
 */
export const createDelayResolvePromise = function (delay = 0) {
  const p = createManualPromise();
  const timer = setTimeout(() => {
    p.resolve({ timeout: true });
  }, delay);
  p.timer = timer;
  p.cancel = () => {
    clearTimeout(timer);
    p.reject({ cancel: true });
  };
  return p;
};
/**
 * 创建延迟一定时间后失败的promise对象
 * 这里一般用于规定某个过程的超时
 */
export const createDelayRejectPromise = function (delay = 0) {
  const p = createManualPromise();
  const timer = setTimeout(() => {
    p.reject({ timeout: true });
  }, delay);
  p.timer = timer;
  p.cancel = () => {
    clearTimeout(timer);
    p.reject({ cancel: true });
  };
  return p;
};
