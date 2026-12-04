import { ref } from 'vue';

export default function useVisible(defaultVisible = false) {
  const visible = ref(defaultVisible);

  // 打开
  const open = () => {
    visible.value = true;
  };

  // 关闭
  const close = () => {
    visible.value = false;
  };

  return [visible, open, close];
}
