import direction from './direction';
import PointInPoly from './pointInPoly';
const calcPointInArea = ({ rate, ltPoint, point, parts = [] }) => {
  const diffX = point.x - ltPoint.x;
  const diffY = point.y - ltPoint.y;
  const x = parseInt(diffX * rate, 10);
  const y = parseInt(diffY * rate, 10);
  const finalPoint = { x, y };
  let result = -1;
  for (let i = 0; i < parts.length; i++) {
    const rectArea = parts[i];
    const checkIn = PointInPoly(finalPoint, rectArea);
    if (checkIn) {
      result = i;
      break;
    }
  }
  return result;
};
/**
 * 判断点击或鼠标移动的区域索引
 * @param {int} width - 设计稿对应区域宽度
 * @param {Array[Array[Point]]} parts 多个矩形区域顺时针点坐标 集合
 * @param {function} onMove 传入参数index，告知是当前触摸滑动到的区域索引
 * @param {function} onStart 传入参数index,告知触摸起始位置的区域索引
 */
function touchArea({ width, parts = [], onMove = () => {}, onStart = () => {} }) {
  if (parts.length === 0) {
    throw new Error('矩形区域列表数据无效');
  }
  let rect = {};
  let dir;
  let ltPoint;
  let rate;
  let element;
  let lastMoveIndex = -1;
  const result = {
    bind(node) {
      if (!node) {
        return;
      }
      if (typeof node === 'string') {
        node = document.querySelector(node);
      }
      if (element) {
        // 允许重复调用绑定
        result.dispose();
      }
      element = node;
      dir = direction();
      dir.bind(node, {
        onTouchStart(e, { startX, startY }) {
          rect = node.getBoundingClientRect();
          const { x, y, width: realWidth } = rect;
          ltPoint = { x, y };
          rate = width / realWidth;
          lastMoveIndex = calcPointInArea({
            rect,
            rate,
            ltPoint,
            point: { x: startX, y: startY },
            e,
            parts,
          });
          onStart(lastMoveIndex);
        },
        onTouchMove(e, { endX, endY }) {
          const moveIndex = calcPointInArea({
            rect,
            rate,
            ltPoint,
            point: { x: endX, y: endY },
            e,
            parts,
          });
          if (moveIndex !== lastMoveIndex) {
            lastMoveIndex = moveIndex;
            onMove(moveIndex);
          }
        },
      });
    },
    dispose() {
      dir && dir.unbind();
      element = null;
      rect = null;
      dir = null;
      ltPoint = null;
      rate = null;
      lastMoveIndex = -1;
    },
  };

  return result;
}

export default touchArea;
