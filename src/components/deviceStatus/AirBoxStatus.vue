<template>
  <div
    class="device-status"
    :class="{
      'device-status-offline': !isOnline,
    }"
  >
    <div v-if="isOnline" class="deviceContent">
      <!-- 顶部：设备状态文字 -->
      <div class="device-info-row">
        <!-- 左侧：设备状态文字 -->
        <div class="device-status-left">
          <!-- 空气盒子专属：只显示清洁指数和空气质量，无开关机状态 -->
          <!-- 清洁指数 -->
          <div v-if="showCleanliness" class="status-text cleanliness-text">
            <span>
              清洁指数
              <span :style="{ color: cleanlinessColor }">{{ cleanlinessDisplayText }}</span>
            </span>
          </div>
          <!-- 空气质量 -->
          <div v-if="showAirQualityLevel" class="room-temp-text air-quality-text" @click="onAirQualityClick">
            <span>空气质量：{{ airQualityDisplayText }}</span>
            <img class="arrow-icon" :src="arrowTransImg" alt="" />
          </div>
        </div>
      </div>

      <!-- 底部：空气质量网格 -->
      <AirBoxAirQuality />
    </div>

    <!-- 离线状态 -->
    <div v-else class="deviceContent">
      <div class="device-info-row">
        <div class="device-status-left">
          <div class="air-box-font-bold">已离线</div>
        </div>
      </div>
      <!-- 底部：空气质量网格 -->
      <AirBoxAirQuality />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useStore, useRouter } from '@/hooks/vueApi.js';
import { ROUTE_NAME } from '@/router/routeName';
import arrowTransImg from '@/assets/images/arrow_trans.png';
import AirBoxAirQuality from './AirBoxAirQuality.vue';

const store = useStore();
const router = useRouter();

// 在离线状态 - 直接使用 getter
const isOnline = computed(() => store.getters.onlineStatus);

// 空气盒子专属：清洁指数和空气质量
const { status: cleanlinessStatus, supported: cleanlinessSupported } = useGetFunctionViewDetail(
  STATE_CODE.AirQuality,
  FUNCTION_CODE.AirQuality,
);
const { supported: airQualityLevelSupported, currentOption: airQualityLevelOption } = useGetFunctionViewDetail(
  STATE_CODE.AirQualityLevel,
  FUNCTION_CODE.AirQualityLevel,
);

// 清洁指数原始值
const cleanlinessRawValue = computed(() => {
  if (!cleanlinessSupported?.value) {
    return '';
  }
  return cleanlinessStatus?.value;
});

// 清洁指数显示文本（无数据显示"--"）
const cleanlinessDisplayText = computed(() => {
  const value = cleanlinessRawValue.value;
  if (value === '' || value === undefined || value === null) {
    return '--';
  }
  const numValue = Number(value);
  if (isNaN(numValue)) {
    return '--';
  }
  return String(numValue);
});

// 空气质量显示文本（从枚举值中获取名称）
const airQualityDisplayText = computed(() => {
  // 从枚举选项中获取当前值对应的名称
  if (airQualityLevelOption?.value?.name) {
    return airQualityLevelOption.value.name;
  }
  // 如果没有枚举值，返回默认值
  return '--';
});

// 清洁指数颜色（100=绿，≥50=橙，<50=红）
const cleanlinessColor = computed(() => {
  const value = cleanlinessRawValue.value;
  if (value === '' || value === undefined || value === null) {
    return 'rgba(255, 255, 255, 0.85)'; // 默认颜色
  }
  const numValue = Number(value);
  if (isNaN(numValue)) {
    return 'rgba(255, 255, 255, 0.85)';
  }
  if (numValue === 100) {
    return '#52C41A'; // 绿色-优
  } else if (numValue >= 50) {
    return '#FAAD14'; // 橙色-良
  } else {
    return '#F5222D'; // 红色-差
  }
});

// 是否显示清洁指数
const showCleanliness = computed(() => {
  return cleanlinessSupported?.value;
});

// 是否显示空气质量
const showAirQualityLevel = computed(() => {
  return airQualityLevelSupported?.value;
});

/**
 * 描述：空气质量点击，跳转二级页面
 */
const onAirQualityClick = () => {
  router.push({ name: ROUTE_NAME.AirQualityDetailPage, query: { indicatorCode: 'airQuality' } });
};
</script>

<style lang="less" scoped>
.device-status {
  text-align: center;
  z-index: 10;

  .deviceContent {
    position: relative;
  }

  // 顶部：左侧状态文案 + 右侧拟物图（对齐设计稿左右分区）
  .device-info-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 65px 16px 12px 30px;
    margin-bottom: 0;
    box-sizing: border-box;
    min-height: 200px;
  }

  .device-status-left {
    flex: 1;
    min-width: 0;
    max-width: 155px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding-right: 12px;
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
  }

  // 设计稿：大号模式名
  .status-text {
    font-size: 21px;
    line-height: 30px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
    letter-spacing: 0px;
    white-space: nowrap;
    margin-bottom: 10px;
  }

  // 空气盒子：清洁指数样式
  .cleanliness-text {
    font-family: @PingFangSC-Medium;
    font-weight: 500;
  }

  // 空气盒子：空气质量样式
  .air-quality-text {
    cursor: pointer;

    // 箭头图片
    .arrow-icon {
      width: 12px;
      height: 12px;
      margin-left: 4px;
      vertical-align: middle;
      position: relative;
      top: -1px;
    }
  }

  // 第三级：室内温度
  .room-temp-text {
    font-size: 14px;
    line-height: 20px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.75);
    letter-spacing: 0.5px;
    margin-top: 0;
    text-align: left;
    font-family: @PingFangSC-Regular;
  }
}

.air-box-font-bold {
  font-size: 22px;
  line-height: 50px;
  color: #ffffff;
  opacity: 0.9;
  text-align: left;
  letter-spacing: 1px;
}
</style>
