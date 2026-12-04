function direction() {
  function GetSlideAngle(dx, dy) {
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }
  // 根据起点和终点返回方向 1：向上，2：向下，3：向左，4：向右,0：未滑动
  function GetSlideDirection(startX, startY, endX, endY) {
    const dy = startY - endY;
    const dx = endX - startX;
    let result = 0;
    // 如果滑动距离太短
    if (Math.abs(dx) < 2 && Math.abs(dy) < 2) {
      return result;
    }
    const angle = GetSlideAngle(dx, dy);
    if (angle >= -45 && angle < 45) {
      result = 4;
    } else if (angle >= 45 && angle < 135) {
      result = 1;
    } else if (angle >= -135 && angle < -45) {
      result = 2;
    } else if ((angle >= 135 && angle <= 180) || (angle >= -180 && angle < -135)) {
      result = 3;
    }
    return result;
  }
  let startX;
  let startY;
  let endX;
  let endY;
  const result = {
    get diffX() {
      return Math.abs((endX || 0) - (startX || 0));
    },
    get diffY() {
      return Math.abs((endY || 0) - (startY || 0));
    },
    get distance() {
      const diffX = result.diffX;
      const diffY = result.diffY;
      return Math.round((diffX ** 2 + diffY ** 2) ** 0.5);
    },
  };
  result.start = function (event) {
    result.direction = 'nothing';
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
    endX = startX;
    endY = startY;
    result.onTouchStart &&
      result.onTouchStart(event, { startX, startY, endX, endY, direction: result.direction, element });
  };

  result.stop = function (event) {
    try {
      event.stopPropagation();
      event.preventDefault();
    } catch (e) {
      //
    }
  };
  result.move = function (event) {
    endX = event.changedTouches[0].clientX;
    endY = event.changedTouches[0].clientY;
    const dir = GetSlideDirection(startX, startY, endX, endY);
    const tmpr = {
      0: 'nothing',
      1: 'up',
      2: 'down',
      3: 'left',
      4: 'right',
    }[dir];
    // 记录方向
    result.direction = tmpr;
    result.onTouchMove &&
      result.onTouchMove(event, { startX, startY, endX, endY, direction: result.direction, element });
  };
  result.finish = function (event) {
    result.onTouchFinish &&
      result.onTouchFinish(event, { startX, startY, endX, endY, direction: result.direction, element });
  };
  // 记录最后一次的触屏划动方向
  result.direction = '';
  let element = {};
  // 绑定指定元素
  result.bind = (node, { onTouchMove, onTouchFinish, onTouchStart } = {}) => {
    if (!node) {
      return;
    }
    result.onTouchMove = onTouchMove;
    result.onTouchFinish = onTouchFinish;
    result.onTouchStart = onTouchStart;
    element = node;
    element.addEventListener('touchstart', result.start, { passive: false, capture: true });
    element.addEventListener('touchmove', result.move, { passive: false, capture: true });
    element.addEventListener('touchcancel', result.finish, { passive: false, capture: true });
    element.addEventListener('touchend', result.finish, { passive: false, capture: true });
  };
  result.unbind = () => {
    if (!element) {
      return;
    }
    element.removeEventListener('touchstart', result.start, { passive: false, capture: true });
    element.removeEventListener('touchmove', result.move, { passive: false, capture: true });
    element.removeEventListener('touchcancel', result.finish, { passive: false, capture: true });
    element.removeEventListener('touchend', result.finish, { passive: false, capture: true });
  };
  return result;
}

export default direction;
