<template>
  <div class="air-quality-container">
    <div class="air-quality-grid" :class="{ 'is-offline': isAirBoxOffline }">
      <div
        class="air-quality-item"
        v-for="item in airQualityList"
        :key="item.code"
        @click="handleAirQualityClick(item)"
      >
        <div class="item-value" :style="{ color: item.color }">
          {{ item.displayValue }}
          <span v-if="item.displayUnit" class="item-unit">{{ item.displayUnit }}</span>
        </div>
        <div class="item-label">
          {{ item.label }}
          <img class="arrow-icon" :src="arrowTransImg" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useRouter, useStore } from '@/hooks/vueApi';
import { ROUTE_NAME } from '@/router/routeName';
import { isAirBoxValueOutOfRange } from '@/constants/commonConstants';
import arrowTransImg from '@/assets/images/arrow_trans.png';

const store = useStore();
const router = useRouter();

// 判断是否为空气盒子且离线 - 直接使用 getter
const isAirBoxOffline = computed(() => {
  return !store.getters.onlineStatus;
});

// 定义空气盒子固定的5项空气质量指标配置
const airBoxIndicators = [
  {
    label: '室内温度',
    code: STATE_CODE.REAL_TEMPERATURE,
    functionCode: FUNCTION_CODE.REAL_TEMPERATURE,
    indicatorCode: 'realTemperature',
  },
  {
    label: '室内湿度',
    code: STATE_CODE.Humidity,
    functionCode: FUNCTION_CODE.Humidity,
    indicatorCode: 'humidity',
  },
  {
    label: '室内TVOC',
    code: STATE_CODE.TVOC,
    functionCode: FUNCTION_CODE.TVOC,
    indicatorCode: 'tvoc',
  },
  {
    label: '室内PM2.5',
    code: STATE_CODE.PM25,
    functionCode: FUNCTION_CODE.PM25,
    indicatorCode: 'pm25',
  },
  {
    label: '室内CO₂',
    code: STATE_CODE.CO2,
    functionCode: FUNCTION_CODE.CO2,
    indicatorCode: 'co2',
  },
];

// 获取各项指标的状态值
const indicatorStatusMap = airBoxIndicators.reduce((map, item) => {
  const { status: statusValue } = useGetFunctionViewDetail(item.code, item.functionCode);
  map[item.code] = statusValue;
  return map;
}, {});

// 计算空气质量数据列表
const airQualityList = computed(() => {
  return airBoxIndicators.map((indicator) => {
    const statusValue = indicatorStatusMap[indicator.code];
    const value = statusValue?.value;

    // 判断是否有有效值：0 是有效值，只有 null/undefined/'' 才算无数据
    let hasValue = value !== null && value !== undefined && value !== '';

    // 空气盒子防守处理：超出有效值区间的数值丢弃，显示--
    if (hasValue && isAirBoxValueOutOfRange(indicator.code, value)) {
      hasValue = false;
    }

    const displayValue = hasValue ? value : '--';
    let displayUnit = '';
    let color = '#52C41A';

    // 根据不同类型设置颜色和单位
    if (hasValue) {
      const numValue = Number(value);

      if (indicator.code === STATE_CODE.PM25) {
        // PM2.5
        displayUnit = 'μg/m³';
        if (numValue <= 35) {
          color = '#52C41A'; // 绿色-优
        } else if (numValue <= 75) {
          color = '#FAAD14'; // 橙色-良
        } else {
          color = '#F5222D'; // 红色-差
        }
      } else if (indicator.code === STATE_CODE.TVOC) {
        // TVOC
        displayUnit = 'mg/m³';
        if (numValue <= 0.6) {
          color = '#52C41A'; // 绿色
        } else if (numValue <= 1.5) {
          color = '#FAAD14'; // 橙色
        } else {
          color = '#F5222D'; // 红色
        }
      } else if (indicator.code === STATE_CODE.CO2) {
        // CO2
        displayUnit = 'ppm';
        if (numValue <= 800) {
          color = '#52C41A'; // 绿色-优
        } else if (numValue <= 1200) {
          color = '#FAAD14'; // 橙色-一般
        } else {
          color = '#F5222D'; // 红色-差
        }
      } else if (indicator.code === STATE_CODE.Humidity) {
        // 湿度
        displayUnit = '%';
        if (numValue < 30) {
          color = '#F5222D'; // 红色-干燥
        } else if (numValue <= 60) {
          color = '#52C41A'; // 绿色-舒适
        } else {
          color = '#33A3FF'; // 蓝色-潮湿
        }
      } else if (indicator.code === STATE_CODE.REAL_TEMPERATURE) {
        // 室内温度
        displayUnit = '℃';
        if (numValue < 18) {
          color = '#33A3FF'; // 蓝色-低温
        } else if (numValue <= 26) {
          color = '#52C41A'; // 绿色-舒适
        } else {
          color = '#F5222D'; // 红色-高温
        }
      }
    }

    return {
      ...indicator,
      displayValue,
      displayUnit,
      color,
    };
  });
});

/**
 * 描述：空气质量项点击；跳转到详情页
 * 参数：item {object} 空气质量项
 * 返回值：无
 */
function handleAirQualityClick(item) {
  // 空气盒子离线时禁止点击
  if (isAirBoxOffline.value) {
    return;
  }
  router.push({ name: ROUTE_NAME.AirQualityDetailPage, query: { indicatorCode: item.indicatorCode } });
}
</script>

<style lang="less" scoped>
.air-quality-container {
  padding: 0 16px 12px;

  .air-quality-grid {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    position: relative;
    background: rgba(82, 89, 104, 0.2);
    border-radius: 20px;
    padding: 16px;
    backdrop-filter: blur(30.68px);
    box-sizing: border-box;

    // 圆角渐变描边
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      padding: 0.5px;
      border-radius: 20px;
      background: linear-gradient(113deg, #c9e8ff26 35%, #c9e8ff00 75%);
      -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: destination-out;
      mask-composite: exclude;
      pointer-events: none;
    }

    // 空气盒子离线状态
    &.is-offline {
      opacity: 0.4;
      pointer-events: none;
    }
  }

  .air-quality-item {
    width: calc(33.333% - 8px);
    margin-right: 12px;
    margin-bottom: 16px;
    padding: 0;
    background: transparent;
    border-radius: 0;
    box-sizing: border-box;
    text-align: center;

    &:nth-child(3n) {
      margin-right: 0;
    }

    &:nth-last-child(-n + 3) {
      margin-bottom: 0;
    }
  }

  .item-value {
    font-size: 21px;
    font-weight: bold;
    margin-bottom: 6px;
    font-family: @Oswald-Regular;

    .item-unit {
      font-size: 11px;
      font-weight: normal;
    }
  }

  .item-label {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.9);
    line-height: 18px;

    // 箭头图片
    .arrow-icon {
      width: 12px;
      height: 12px;
      margin-left: -2px;
      vertical-align: middle;
      position: relative;
      top: -1px;
    }
  }
}
</style>
