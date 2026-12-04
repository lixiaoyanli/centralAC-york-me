<template>
  <div :class="['device-picture-column']">
    <DevicePicture
      :resourceList="resourceList"
      :resourceCodeValue="resourceCodeValue"
      :defaultImg="defaultImg"
      :showSprite="showSprite"
      :resourceCodeValueSprite="resourceCodeValueSprite"
    />
    <div class="device-status-overlay">
      <!-- 空气盒子设备 -->
      <AirBoxStatus v-if="isAirBoxDevice" />
      <!-- 其他设备 -->
      <DeviceStatus v-else />
    </div>
  </div>
</template>
<script setup>
import { DevicePicture } from '@/components/jhkui';
import getResourceDimensions from '@/hooks/useDevicePictureView';
import {
  SUPPORTED_IMG_STATE,
  SUPPORTED_ANIMATION_STATE,
  SUPPORTED_IMG_STATE_POWEROFF,
} from '@/hooks/useDevicePictureView/utils';
import WIFI_PIC from '@/assets/images/device/WiFi-Pic.png';
import WIFI_PIC_OFF from '@/assets/images/device/WiFi-Pic-off.png';
import { find as $LoFind } from 'lodash-es';
import { useStore } from '@/hooks/vueApi';
import { computed, ref, watch, onBeforeUnmount } from 'vue';
import { SCENE_CODE, CATEGORY_CODE } from '@/constants/commonConstants';
import _global from '@/utils/global';
import { SPECIAL_RESOURCECODE_VALUE, ONLY_SHOW_DEVICEPICTURE_LIST, ONLY_DEVICEPICTURE_LIST } from './utils/status';
import AirBoxStatus from './AirBoxStatus.vue';
import DeviceStatus from './DeviceStatus.vue';

const productCode = _global.data.query?.productCode;
const categoryCode = _global.data.query?.categoryCode;

const store = useStore();
const appearance = computed(() => {
  return store.getters.appearance || '1';
});
const onlineStatus = computed(() => {
  return store.getters.onlineStatus;
});
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});
const powerStatus = computed(() => {
  return powerOnOff.value ? '1' : '0';
});

// 判断是否为空气盒子设备
const isAirBoxDevice = computed(() => {
  return store.getters.isAirBoxDevice;
});

const resourceList = computed(() => {
  return (
    $LoFind(store.state.resourceFileList, {
      sceneCode: SCENE_CODE?.[categoryCode] || 'HitachiACMainPageTopPic',
    })?.resourceList || []
  );
});
const resourceCodeValue = computed(() => {
  // 设备只有静图，离线和在线一致
  if (ONLY_DEVICEPICTURE_LIST.includes(categoryCode)) {
    return SPECIAL_RESOURCECODE_VALUE[categoryCode];
  }
  // 设备离线/关机时展示关机拟物图
  if (!onlineStatus.value || !powerOnOff.value) {
    return { appearance: appearance.value, powerStatus: '0' };
  }

  // 只展示静态拟物图
  if (ONLY_SHOW_DEVICEPICTURE_LIST.includes(categoryCode)) {
    return SPECIAL_RESOURCECODE_VALUE[categoryCode];
  }

  const supportedArr = powerOnOff.value ? SUPPORTED_IMG_STATE : SUPPORTED_IMG_STATE_POWEROFF;
  return getResourceDimensions({
    supportedArray: supportedArr,
    actionPic: 2,
  });
});
const resourceCodeValueSprite = computed(() => {
  return getResourceDimensions({
    supportedArray: SUPPORTED_ANIMATION_STATE,
    actionPic: 1,
  });
});

const ventilationWindSwitchValue = computed(() => {
  return store.state?.deviceStatus?.ventilationWindSwitch === '1';
});
const spriteValue = computed(() => {
  return onlineStatus.value && (powerOnOff.value || ventilationWindSwitchValue.value);
});
const showSprite = ref(false);
/** 延时展示动效的定时器 id，卸载时需清理，避免组件销毁后仍改状态 */
let showSpriteTimer = null;
// 首屏延迟 400ms 再启用动效，避免刚进入页面时闪动
showSpriteTimer = setTimeout(() => {
  showSprite.value = spriteValue.value;
  showSpriteTimer = null;
}, 400);

watch(
  () => spriteValue.value,
  (newVal) => {
    showSprite.value = newVal;
  },
);

/**
 * 组件卸载时清理动效延时定时器。
 * @returns {void}
 */
onBeforeUnmount(() => {
  if (showSpriteTimer !== null) {
    clearTimeout(showSpriteTimer);
    showSpriteTimer = null;
  }
});

const DEVICE_IMAGES = {
  // 多联机（开机）
  [CATEGORY_CODE.VRVWIFIWIRECONTROLLER]: WIFI_PIC,
  // 其余
  DEFAULT: WIFI_PIC,
};

// 关机状态的设备图片
const DEVICE_IMAGES_OFF = {
  // 多联机（关机）
  [CATEGORY_CODE.VRVWIFIWIRECONTROLLER]: WIFI_PIC_OFF,
};

const PRODUCT_DEVICE_IMAGES = {};
const powerOnUrl = computed(() => {
  const resourceUrlList = $LoFind(resourceList.value, {
    resourceCode: 'appearance,powerStatus',
    resourceValue: `${appearance.value},${powerStatus.value}`,
    resourceType: 1,
  })?.resourceUrlList;
  return resourceUrlList?.[0] || '';
});
const defaultImg = computed(() => {
  if (powerOnUrl.value) {
    return powerOnUrl.value;
  }

  // 多联机品类：根据开关机状态选择不同图片
  if (
    categoryCode === CATEGORY_CODE.VRVWIFIWIRECONTROLLER ||
    categoryCode === CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER
  ) {
    // 关机或离线时显示关机图片
    if (!onlineStatus.value || !powerOnOff.value) {
      return DEVICE_IMAGES_OFF[categoryCode];
    }
    // 开机时显示开机图片
    return DEVICE_IMAGES[categoryCode];
  }

  return PRODUCT_DEVICE_IMAGES[productCode] || DEVICE_IMAGES[categoryCode] || DEVICE_IMAGES.DEFAULT || WIFI_PIC_OFF;
});
</script>
<style lang="less" scoped>
.device-picture-column {
  position: relative;
  width: 100%;
}
/deep/ .device-picture {
  width: 100%;

  .device-img {
    width: 100%;
    height: 100%;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
}

.not-show-five-dimensional-picture {
  /deep/.device-picture {
    height: 365px;

    .device-img {
      height: 100%;

      img {
        height: 100%;
      }
    }
  }
}

.device-status-overlay {
  position: relative;
  margin-top: -250px;
  z-index: 10;
  pointer-events: none;

  ::v-deep * {
    pointer-events: auto;
  }
}
</style>
