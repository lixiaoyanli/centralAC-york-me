import { Toast } from 'vant';
import 'vant/lib/index.css';
import '../assets/css/vant.css';
import LOADING from '../assets/images/loading.png';
import INFO from '../assets/images/info.png';
import { isDarkTheme } from '../utils/theme';
import { BRAND_THEME } from './const';

export function JHKToast({
  message,
  type,
  icon,
  duration = 2500,
  brandTheme,
  supportedSkin = false,
  isDarkMode = false,
  isLargeLoading = false,
  ...theArgs
}) {
  const isDark =
    brandTheme === BRAND_THEME.asko || brandTheme === BRAND_THEME.york || isDarkTheme(supportedSkin) || isDarkMode;
  if (type === 'loading') {
    Toast.loading({
      ...theArgs,
      message: message || '加载中',
      duration,
      icon: icon || LOADING,
      className: ['loading-toast', isDark ? 'dark-theme' : '', isLargeLoading ? 'loading-toast-large' : ''],
      position: 'middle',
    });
    return;
  } else if (type === 'hasIcon') {
    Toast({
      ...theArgs,
      icon: icon || INFO,
      message,
      duration,
      className: ['icon-toast', isDark ? 'dark-theme' : ''],
      position: 'middle',
    });
    return;
  } else if (type === 'clear') {
    Toast.clear();
    return;
  }
  if (!message) {
    return;
  }
  Toast({
    ...theArgs,
    message,
    duration,
    className: ['normal-toast', isDark ? 'dark-theme' : ''],
    position: 'middle',
  });
}
