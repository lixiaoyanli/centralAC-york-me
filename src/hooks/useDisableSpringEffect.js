import { getStylePixil } from '@/utils/style-tools';
import { onBeforeUnmount, onMounted, ref } from 'vue';

export default function useDisableSpringEffect() {
  const scrollRef = ref();
  const scrollContextRef = ref();

  let scroll = 0;
  let maxScrollTop = 0;
  let startY = 0;
  let moveY = 0;
  let canScroll = false;

  let _scrollHandler = () => {};

  function onScroll(fn) {
    _scrollHandler = fn;
  }
  function touchstartFunction(e) {
    canScroll = false;
    const el = scrollRef.value;
    maxScrollTop = el.scrollHeight - el.clientHeight;
    startY = e.touches[0].pageY;
    console.log('start', startY);
  }
  function touchmoveFunction(e) {
    moveY = e.touches[0].pageY;
    const offset = moveY - startY;
    console.log('move', offset);
    if (Math.abs(offset) >= 8) {
      canScroll = true;
    }
    if (!canScroll) {
      return;
    }
    const newScroll = getStylePixil(Math.max(0, Math.min(maxScrollTop, scroll - offset)));
    const transform = `translate3d(0,${-newScroll}px,0)`;
    requestAnimationFrame(() => {
      scrollContextRef.value.style.WebkitTtransform = transform;
      scrollContextRef.value.style.transform = transform;
    });
    _scrollHandler(newScroll);
  }
  function touchendFunction() {
    if (!canScroll) {
      return;
    }
    const offset = moveY - startY;
    // console.log('cancel', offset);
    const newScroll = getStylePixil(Math.max(0, Math.min(maxScrollTop, scroll - offset)));
    const transform = `translate3d(0,${-newScroll}px,0)`;
    requestAnimationFrame(() => {
      scrollContextRef.value.style.WebkitTtransform = transform;
      scrollContextRef.value.style.transform = transform;
    });
    scroll = newScroll;
    _scrollHandler(newScroll);
  }

  onMounted(() => {
    const el = scrollRef.value;
    el.scrollTop = 0;
    el.scrollLeft = 0;
    el.style.overflow = 'hidden';
    scroll = 0;
    maxScrollTop = el.scrollHeight - el.clientHeight;
    console.log(el.scrollHeight, el.clientHeight);
    const transform = 'translate3d(0,0,0)';
    scrollContextRef.value.style.WebkitTtransform = transform;
    scrollContextRef.value.style.transform = transform;

    // el.addEventListener('scroll', function (e) {
    //   e.preventDefault();
    //   e.stopPropagation();
    //   el.scrollTop = 0;
    //   el.scrollLeft = 0;
    //   return false;
    // });

    document.body.addEventListener('touchstart', touchstartFunction, {
      passive: false,
    });
    document.body.addEventListener('touchmove', touchmoveFunction, {
      passive: false,
    });
    document.body.addEventListener('touchend', touchendFunction, {
      passive: false,
    });
    document.body.addEventListener('touchcancel', touchendFunction, {
      passive: false,
    });
  });
  onBeforeUnmount(() => {
    document.body.removeEventListener('touchstart', touchstartFunction, {
      passive: false,
    });
    document.body.removeEventListener('touchmove', touchmoveFunction, {
      passive: false,
    });
    document.body.removeEventListener('touchend', touchendFunction, {
      passive: false,
    });
    document.body.removeEventListener('touchcancel', touchendFunction, {
      passive: false,
    });
  });

  return [scrollRef, scrollContextRef, onScroll];
}
