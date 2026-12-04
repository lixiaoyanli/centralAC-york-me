<template>
  <div class="container" :style="iconStyle" />
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  /**
   * 图片比例信息（设计图尺寸，px）
   * 格式 width,height,x,y,iconWidth,iconHeight
   * 100,100,34,50,10,10
   * 传入数据后，用于截取背景图
   * width 背景图宽度
   * height 背景图高度
   * x 取图标的相对横坐标
   * y 取图标的相对纵坐标
   * iconWidth 目标图标的宽度
   * iconHeight 目标图标的高度
   */
  offset: {
    type: String,
    default: '',
  },
  /**
   * 设计稿宽度，默认750
   */
  design: {
    type: String,
    default: '750',
  },
  /**
   * 用来截取的背景图地址
   */
  src: {
    type: String,
    default: '',
  },
});
const getRealPixelSize = (size) => {
  return Math.round(size * (window.innerWidth / +props.design));
};
const iconStyle = computed(() => {
  const { offset, src } = props;
  const backgroundImage = `url('${src}')`;
  const [widthStr, heightStr, xStr, yStr, iconWidthStr, iconHeightStr] = offset.split(',');
  const width = getRealPixelSize(+widthStr);
  const height = getRealPixelSize(+heightStr);
  const x = getRealPixelSize(+xStr);
  const y = getRealPixelSize(+yStr);
  const iconWidth = getRealPixelSize(+iconWidthStr);
  const iconHeight = getRealPixelSize(+iconHeightStr);
  const backgroundSize = `${width}px ${height}px`;
  const backgroundPosition = `${-x}px ${-y}px`;
  return [
    `background-image:${backgroundImage}`,
    `background-size:${backgroundSize}`,
    `background-position:${backgroundPosition}`,
    `width:${iconWidth}px`,
    `height:${iconHeight}px`,
  ].join(';');
});
</script>

<style lang="less" scoped>
.container {
  background-repeat: no-repeat;
  background-color: transparent;
  flex: none;
  display: block;
}
</style>
