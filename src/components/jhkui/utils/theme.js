import { nextTick } from 'vue';
// 皮肤主题类型
export const THEME_TYPE = {
  // 默认主题
  DEFAULT: 'default',
  // 璀璨主题
  TRESOR: 'tresor',
};

// 暗黑色主题集合
export const DARK_THEME_LIST = ['tresor'];

export const getDataTheme = () => {
  return document.documentElement.getAttribute('data-theme') || '';
};

export const isDarkTheme = (supportedSkin = false) => {
  if (!supportedSkin) {
    return false;
  }
  return DARK_THEME_LIST.includes(getDataTheme());
};

export const setAttributeDefault = (supportedSkin, selector) => {
  nextTick(() => {
    const elements = document.querySelectorAll(selector);
    // 遍历 NodeList 并对每个元素进行操作
    elements.forEach((element) => {
      element.setAttribute('data-theme', !supportedSkin ? 'default' : '');
    });
  });
};
