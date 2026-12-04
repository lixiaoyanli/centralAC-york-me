<template>
  <div class="device-picture">
    <!-- 1.设备图层 -->
    <div class="device-img" v-show="showDeviceImg">
      <img v-show="deviceImg" :src="deviceImg" @error.once="errHandle" @load="loadHandle" />
    </div>
    <!-- 2.精灵图层 -->
    <div
      v-show="showSprite && showDeviceSprite"
      :style="{ 'background-image': `url(${spriteUrl})` }"
      class="device-sprite"
    >
      <!-- 用于判断图片加载完成再展示 -->
      <img class="device-sprite-img" :src="spriteUrl" @load="loadSpriteHandle" />
    </div>
    <!-- TODO，后期可根据业务扩展gif动画等图层 -->
  </div>
</template>

<script setup>
import { computed, ref, watch, defineExpose } from 'vue';
import getResourceUrl, { RESOURCE_TYPE } from '../utils/devicePicture';

const props = defineProps({
  // 资源列表
  resourceList: {
    type: Array,
    default: () => [],
  },
  // 资源列表
  defaultResourceList: {
    type: Array,
    default: () => [],
  },
  // 资源维度信息
  resourceCodeValue: {
    type: Object,
    default: () => ({}),
  },
  // 资源类型
  resourceType: {
    type: Number,
    default: 1,
  },
  // 资源维度信息-精灵图
  resourceCodeValueSprite: {
    type: Object,
    default: () => {},
  },
  // 默认拟物图
  defaultImg: {
    type: String,
    default: '',
  },
  // 是否展示精灵图
  showSprite: {
    type: Boolean,
    default: false,
  },
});

const showDeviceImg = ref(false);
const showDeviceSprite = ref(false);

// 设备图片获取
const deviceImg = computed(() => {
  return (
    getResourceUrl({
      resourceList: props.resourceList,
      resourceCodeValue: props.resourceCodeValue,
      resourceType: props.resourceType || RESOURCE_TYPE.PICTURE,
    }) || props.defaultImg
  );
});

const resultResourceList = computed(() => {
  if (deviceImg?.value) {
    return props.resourceList || [];
  }
  return props.defaultResourceList || props.resourceList || [];
});
// 精灵图获取
const spriteUrl = computed(() => {
  return getResourceUrl({
    resourceList: resultResourceList.value,
    resourceCodeValue: props.resourceCodeValueSprite,
    resourceType: RESOURCE_TYPE.PICTURE,
  });
});

watch(spriteUrl, () => {
  showDeviceSprite.value = false;
});

// 设备图片加载及异常处理
function loadHandle() {
  showDeviceImg.value = true;
}
function errHandle(e) {
  e.target.src = props.defaultImg;
  e.target.onerror = null;
}
// 精灵图加载及异常处理
function loadSpriteHandle() {
  showDeviceSprite.value = true;
}
defineExpose({
  deviceImg,
});
</script>
<style lang="less" scoped>
.device-picture {
  position: relative;
  width: 100%;
  height: 250px;
  pointer-events: none;
  overflow: hidden;

  .device-img,
  .device-sprite {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 250px;
    z-index: 1;
  }

  .device-img img {
    width: 100%;
    height: 250px;
  }

  .device-sprite {
    background-size: 100% 4000%;
    animation: 1.8s animation steps(40) 0s infinite;
    z-index: 2;

    &-img {
      display: none;
    }
  }
}

@keyframes animation {
  0% {
    background-position-y: 0%;
  }

  100% {
    background-position-y: -4000%;
  }
}
</style>
