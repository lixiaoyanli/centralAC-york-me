import { concatUrlPath } from '@/utils/url-tool';
import {
  map as $LoMap,
  mapValues as $LoMapValues,
  isString as $LoIsString,
  isArray as $LoIsArray,
  isPlainObject as $LoIsPlainObject,
  memoize as $LoMemoize,
} from 'lodash-es';
import { computed } from 'vue';

const picUrlPath = window.APP_CONFIG.VUE_APP_STATIC_FILE_PATH;
const testPicUrlPath = window.APP_CONFIG.VUE_APP_STATIC_TEST_FILE_PATH;
export const ENV_TYPE = {
  TEST: 'test',
  ONLINE: 'online',
};
const typePathMap = {
  [ENV_TYPE.TEST]: testPicUrlPath,
  [ENV_TYPE.ONLINE]: picUrlPath,
};

function concatRemoteImage(image, env = ENV_TYPE.ONLINE) {
  return concatUrlPath(image, typePathMap[env]);
}

const memoConcatRemoteImage = $LoMemoize(concatRemoteImage);

/**
 * 生成 url 并缓存
 *
 * 传入非字符串会返回空
 *
 * 图片开头的/可以省略
 *
 * @param {string} image
 * @returns 生成缓存后的字符串
 */
export function toRemoteImage(image) {
  if (!image || !$LoIsString(image)) {
    return '';
  }
  if (image[0] === '/') {
    image = image.slice(1);
  }
  // 如果存在就直接返回缓存值
  // 如果不存在就生成并返回缓存后的值
  return memoConcatRemoteImage(image);
}

/**
 * 生成 url 并缓存
 *
 * 传入非字符串会返回空
 *
 * 图片开头的/可以省略
 *
 * @param {string} image
 * @param {string} env 环境类型 test=测试环境 dev=开发环境 online=线上环境
 * 一般情况下，手写env或test，不传默认是online
 * @returns 生成缓存后的字符串
 */
export function remoteImage(image, env = ENV_TYPE.ONLINE) {
  if (!image || !$LoIsString(image)) {
    return '';
  }
  if (image[0] !== '/') {
    image = `/${image}`;
  }
  // 如果存在就直接返回缓存值
  // 如果不存在就生成并返回缓存后的值
  return memoConcatRemoteImage(image, env);
}

/**
 * 按照传入的格式处理图片url，并按原格式返回
 *
 * 图片开头的/可以省略
 *
 * @param {object|string[]|string} imgs
 * @returns 按原格式返回处理后的数据
 */
export default function useRemoteImages(imgs) {
  if ($LoIsArray(imgs)) {
    return $LoMap(imgs, toRemoteImage);
  }
  if ($LoIsPlainObject(imgs)) {
    return $LoMapValues(imgs, toRemoteImage);
  }
  return toRemoteImage(imgs);
}

export const remoteImageRef = (...args) => {
  return computed(() => remoteImage(...args));
};
