import { watch, onMounted, onBeforeUnmount, ref } from 'vue';

export function useDisabledSlider(props, emit) {
  const sliderWrapper = ref(null);

  // slider禁用时点击响应事件
  const disabledSliderClick = (e) => {
    if (props.disabledSlider) {
      e.stopPropagation();
      emit('onDisabledSliderClick');
    }
  };

  watch(
    () => props.disabledSlider,
    (value) => {
      if (sliderWrapper.value) {
        if (value) {
          sliderWrapper.value.addEventListener('touchend', disabledSliderClick, true);
        } else {
          sliderWrapper.value.removeEventListener('touchend', disabledSliderClick, true);
        }
      }
    },
  );
  // silder被禁用，绑定禁用点击事件的touch事件
  onMounted(() => {
    if (props.disabledSlider && sliderWrapper.value) {
      sliderWrapper.value.addEventListener('touchend', disabledSliderClick, true);
    }
  });
  // 解除禁用点击事件的touch事件
  onBeforeUnmount(() => {
    sliderWrapper.value.removeEventListener('touchend', disabledSliderClick, true);
  });
  return sliderWrapper;
}
