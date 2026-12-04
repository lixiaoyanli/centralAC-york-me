import { random } from '@/utils/math';
export function isSameAsString(val1, val2) {
  return String(val1).valueOf() === String(val2).valueOf();
}

export function keepDecimal(number, decimalPlaces = 2) {
  return parseFloat(Number(number).toFixed(decimalPlaces));
}

export function baseToBlob(b64, type) {
  const byteCharacters = atob(b64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type });
  return blob;
}

export function cloneDeep(data = {}) {
  // 屏蔽传入undefined导致的报错W
  return JSON.parse(JSON.stringify(data));
}

export function limitNumber(value, [min, max]) {
  return Math.max(min, Math.min(value, max));
}

export default function delay(time) {
  return new Promise(function (resolve) {
    setTimeout(() => {
      resolve();
    }, time);
  });
}

export function toFixedPlus(number, dig = 2) {
  const _number = Number(number);
  if (isNaN(_number)) {
    return 0;
  }
  return _number === 0 ? 0 : Number(_number.toFixed(dig));
}

export function toFloorNum(number) {
  const _number = Number(number);
  if (isNaN(_number)) {
    return 0;
  }
  return _number === 0 ? 0 : Number(Math.floor(_number));
}

export const jsonParse = (value, defaultValue = {}) => {
  try {
    return JSON.parse(value);
  } catch (e) {
    return defaultValue;
  }
};

/**
 *  *s内连续点击*次
 * @param {element} 选择器元素
 * @param {waitTime} 该时间间隔内点击才算连续点击，默认10000ms
 * @param {clickNum} 最大连续点击次数，默认6次
 * @param {callback} 回调函数
 */
export function multiClick({ element, waitTime = 10000, clickNum = 6, callback } = {}) {
  if (!element) {
    return;
  }
  if (typeof callback !== 'function') {
    console.error('callback must be a function.');
  }
  const ele = document.querySelector(element);
  // 连续点击次数
  let num = 0;
  let firstTime = 0;
  ele.addEventListener('click', () => {
    const nowTime = Date.now();
    if (firstTime === 0) {
      firstTime = nowTime;
    }
    if (nowTime - firstTime <= waitTime) {
      num++;
    } else {
      num = 0;
      firstTime = 0;
    }
    if (num >= clickNum) {
      num = 0;
      firstTime = 0;
      callback();
    }
  });
}

export const noop = () => {};

/**
 * 随机打乱数组顺序
 */
export function shuffle(arr) {
  // console.log('触发乱序');
  const new_arr = [...arr].map((i) => ({ v: i, r: random() }));
  new_arr.sort((a, b) => a.r - b.r);
  return [...new_arr.map((i) => i.v)];
}

/**
 * 用于移除运营配置过程中的单位
 * @example
 *  -9℃  => -9
 *  100%  => 100
 */
export const removeUnit = (numStr) => {
  return `${numStr}`.replace(/[^\d.-]/g, '');
};
