import lottie from 'lottie-web';

export default function useLottie({ animationRef, path, animationData, autoplay = false } = {}) {
  const animation = lottie.loadAnimation({
    container: animationRef,
    renderer: 'svg',
    loop: true,
    autoplay: autoplay,
    path: path,
    animationData: animationData,
  });
  // animation.play();
  return animation;
}
