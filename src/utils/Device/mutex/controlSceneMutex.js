import { Dialog } from 'vant';
import { DEHYDESCENE_TEXT } from '@/constants/constants';
import {
  checkNatureWind,
  checkClean,
  checkHotSterilize,
  checkDefault,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';

// 当其他场景开启时，开烘房除醛Dialog提示
export function openDehydeSceneMutex(message) {
  return Dialog.confirm({
    message: message || '烘房除醛启动后，新风稍后自动开启；其他功能均不可操作，确定启动吗？',
  })
    .then(() => true)
    .catch(() => false);
}

export function closeDehydeSceneMutex() {
  return Dialog.confirm({ message: DEHYDESCENE_TEXT.CLOSE_TEXT })
    .then(() => true)
    .catch(() => false);
}

export const checkAldehyRemovalMutex = () => {
  // 故障，自然风、自清洁、高温除菌 功能已开启，无法设置
  const text = '烘房除醛';
  if (checkDefault() || checkNatureWind(text) || checkClean(text) || checkHotSterilize(text)) {
    return true;
  }
  return false;
};
