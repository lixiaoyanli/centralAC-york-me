import { JHKToast } from '@/components/jhkui';
import store from '@/store';
import { FAULT_TOAST_TEXT, OFF_LINE_TEXT } from '@/constants/constants';

// 离线状态提示
function showTip(e) {
  e.stopPropagation();
  // 设备离线文案
  if (!store.getters.onlineStatus) {
    JHKToast({ brandTheme: 'york', message: OFF_LINE_TEXT });
    return;
  }

  // 设备故障文案
  if (store.getters.defaultStatus) {
    JHKToast({ brandTheme: 'york', message: FAULT_TOAST_TEXT });
  }
}

function stopPropagation(e) {
  e.stopPropagation();
}
// 添加监听事件
function addListner(el, disableDrag) {
  el.style.opacity = 0.4;
  el.addEventListener('touchend', showTip, true);
  el.addEventListener('click', stopPropagation, true);
  if (disableDrag) {
    el.addEventListener('touchstart', stopPropagation, true);
    el.addEventListener('touchmove', stopPropagation, true);
  }
  el.__ndDialogClick__ = true;
}
// 移出监听事件
function removeListner(el, disableDrag) {
  el.style.opacity = 1;
  el.removeEventListener('touchend', showTip, true);
  el.removeEventListener('click', stopPropagation, true);
  if (disableDrag) {
    el.removeEventListener('touchstart', stopPropagation, true);
    el.removeEventListener('touchmove', stopPropagation, true);
  }
  el.__ndDialogClick__ = false;
}

export default {
  bind: (el, binding) => {
    // 离线需要拦截
    if (binding.value && !el.__ndDialogClick__) {
      addListner(el, binding.modifiers?.drag);
    }
  },
  update: (el, binding) => {
    // 需要拦截 && 没绑定点击拦截事件
    if (binding.value && !el.__ndDialogClick__) {
      addListner(el, binding.modifiers?.drag);
    }
    // 不需要拦截 && 绑定点击拦截事件
    if (!binding.value && el.__ndDialogClick__) {
      removeListner(el, binding.modifiers?.drag);
    }
  },
};
