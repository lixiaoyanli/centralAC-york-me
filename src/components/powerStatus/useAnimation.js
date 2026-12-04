import { ref, reactive, onMounted, onUnmounted } from 'vue';
import useLottie from '@/hooks/useLottie';
import { remoteImageRef } from '@/hooks/use-remote-images';

const useAnimation = ({ bubbleAnimationUrl = '' }) => {
  const bubbleRef = ref();

  const state = reactive({
    animationLottie: null,
  });

  const picUrlTest = remoteImageRef('/central-aircondition/images/lottie/');

  const getPath = (url) => {
    return `${picUrlTest.value}${url}`;
  };

  const initAnimation = () => {
    if (bubbleAnimationUrl) {
      state.animationLottie = useLottie({
        animationRef: bubbleRef.value,
        path: getPath(bubbleAnimationUrl),
      });
      state.animationLottie.play();
    }
  };

  const destroyAnimation = () => {
    if (state.animationLottie) {
      state.animationLottie.destroy();
    }
  };

  onMounted(() => {
    initAnimation();
  });

  onUnmounted(() => {
    destroyAnimation();
  });

  return {
    bubbleRef,
  };
};

export default useAnimation;
