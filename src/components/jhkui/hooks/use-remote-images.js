import { getDataTheme } from '../utils/theme';
import { isString as $LoIsString } from 'lodash-es';
import { computed, ref, watch, onMounted, onUnmounted } from 'vue';

/**
 * 生成 url
 */
export function remoteImage(image, supportedSkin) {
  if (!image || !$LoIsString(image)) {
    return '';
  }
  if (image.indexOf('{theme}') !== -1) {
    let themeName = getDataTheme() || 'default';
    if (!supportedSkin) {
      themeName = 'default';
    }
    /**
     * 全局替换皮肤主题
     */
    image = image.replace(/\{theme\}/g, themeName);
  }
  // 如果存在就直接返回缓存值
  // 如果不存在就生成并返回缓存后的值
  return image;
}

export const remoteImageRef = (image, supportedSkin) => {
  return computed(() => remoteImage(image, supportedSkin));
};

export const setImage = (image, supportedSkin) => {
  const img = ref(remoteImage(image, supportedSkin));

  const theme = ref(document.documentElement.getAttribute('data-theme'));
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
        theme.value = document.documentElement.getAttribute('data-theme');
      }
    });
  });

  onMounted(() => {
    observer.observe(document.documentElement, {
      attributes: true,
    });
  });

  onUnmounted(() => {
    observer.disconnect();
  });
  watch(theme, () => {
    img.value = remoteImage(image, supportedSkin);
  });
  return img;
};
