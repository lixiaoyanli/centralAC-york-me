<template>
  <div class="air-quality-container" v-if="showAirQuality">
    <div class="air-quality-grid" :class="{ 'is-offline': isAirBoxOffline }">
      <div
        class="air-quality-item"
        v-for="item in airQualityList"
        :key="item.label"
        @click="handleAirQualityClick(item)"
      >
        <div class="item-value" :style="{ color: item.color }">
          {{ item.displayValue }}
          <span v-if="item.displayUnit" class="item-unit">{{ item.displayUnit }}</span>
        </div>
        <div class="item-label">
          {{ item.label }}
          <img v-if="allowEnterDetail(item)" class="arrow-icon" :src="arrowTransImg" alt="" />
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
import { isValidNumberValue } from './utils/status';

const store = useStore();
const router = useRouter();

// 判断是否为空气盒子且离线
const isAirBoxOffline = computed(() => {
  const isAirBox = store.getters.isAirBoxDevice;
  const isOnline = store.getters.onlineStatus;
  return isAirBox && !isOnline;
});

// PM2.5等级
const { currentOption: pm25LevelOptions } = useGetFunctionViewDetail(STATE_CODE.PM25Level, FUNCTION_CODE.PM25Level);

// 定义空气质量相关的数据项配置
const temperatureList = [
  {
    label: '室内温度',
    code: STATE_CODE.REAL_TEMPERATURE,
    functionCode: FUNCTION_CODE.REAL_TEMPERATURE,
    indicatorCode: 'realTemperature',
    clickable: true,
  },
  {
    label: '室内湿度',
    code: STATE_CODE.Humidity,
    functionCode: FUNCTION_CODE.Humidity,
    indicatorCode: 'humidity',
    unit: '%',
    clickable: true,
  },
  {
    label: '室内TVOC',
    code: STATE_CODE.TVOC,
    functionCode: FUNCTION_CODE.TVOC,
    indicatorCode: 'tvoc',
    unit: '级', // 线控器默认单位
    clickable: true,
  },
  {
    label: '室内PM2.5',
    code: STATE_CODE.PM25,
    functionCode: FUNCTION_CODE.PM25,
    indicatorCode: 'pm25',
    unit: 'μg/m³',
    clickable: true,
  },
  {
    label: '室内CO₂',
    code: STATE_CODE.CO2,
    functionCode: FUNCTION_CODE.CO2,
    indicatorCode: 'co2',
    unit: 'ppm',
    clickable: true,
  },
].map((item) => {
  const { status: statusValue, supported } = useGetFunctionViewDetail(item.code, item.functionCode);

  const resultValue = computed(() => {
    if (item?.code !== STATE_CODE.PM25) {
      return statusValue?.value;
    }
    if (pm25LevelOptions?.value?.name) {
      return pm25LevelOptions?.value?.name;
    }
    // 防止level为空
    // 0~35优
    if (statusValue?.value <= 35) {
      return '优';
    }
    // 76~500差
    if (statusValue?.value > 75) {
      return '差';
    }
    // 36~75良
    return '良';
  });

  const unit = computed(() => {
    if (item.code !== STATE_CODE.PM25) {
      return item.unit;
    }
    return ` ${statusValue?.value}${item?.unit || ''}`;
  });

  return {
    ...item,
    statusValue,
    resultValue,
    unit,
    supported,
  };
});

// 计算空气质量数据列表
const airQualityList = computed(() => {
  // 空气盒子：固定展示五项指标（温度、湿度、TVOC、PM2.5、CO2）
  if (store.getters.isAirBoxDevice) {
    const requiredItems = [
      STATE_CODE.REAL_TEMPERATURE,
      STATE_CODE.Humidity,
      STATE_CODE.TVOC,
      STATE_CODE.PM25,
      STATE_CODE.CO2,
    ];

    // 创建五项指标的完整列表
    return requiredItems.map((stateCode) => {
      const item = temperatureList.find((i) => i.code === stateCode);
      if (!item) {
        return {
          label: '',
          code: stateCode,
          displayValue: '--',
          displayUnit: '',
          color: '#52C41A',
          value: '--',
        };
      }

      const value = item?.statusValue?.value;
      // 判断是否有有效值：0 是有效值，只有 null/undefined/'' 才算无数据
      let hasValue = value !== null && value !== undefined && value !== '';
      // 空气盒子防守处理：超出有效值区间的数值丢弃，显示--
      if (hasValue && isAirBoxValueOutOfRange(stateCode, value)) {
        hasValue = false;
      }
      const displayValue = hasValue ? value : '--';
      let displayUnit = hasValue ? item?.unit?.value || item?.unit || '' : '';
      let color = '#52C41A';

      // 根据不同类型设置颜色和显示值
      if (stateCode === STATE_CODE.PM25) {
        // PM2.5 颜色判断
        if (hasValue) {
          const numValue = Number(value);
          displayUnit = 'μg/m³';
          if (numValue <= 35) {
            color = '#52C41A'; // 绿色-优
          } else if (numValue <= 75) {
            color = '#FAAD14'; // 橙色-良
          } else {
            color = '#F5222D'; // 红色-差
          }
        }
      } else if (stateCode === STATE_CODE.TVOC) {
        // TVOC 颜色判断
        if (hasValue) {
          const numValue = Number(value);
          displayUnit = 'mg/m³'; // 空气盒子TVOC单位为mg/m³
          if (numValue <= 0.6) {
            color = '#52C41A'; // 绿色
          } else if (numValue <= 1.5) {
            color = '#FAAD14'; // 橙色
          } else {
            color = '#F5222D'; // 红色
          }
        }
      } else if (stateCode === STATE_CODE.CO2) {
        // CO2 颜色判断
        if (hasValue) {
          const numValue = Number(value);
          displayUnit = 'ppm';
          if (numValue <= 800) {
            color = '#52C41A'; // 绿色-优
          } else if (numValue <= 1200) {
            color = '#FAAD14'; // 橙色-一般
          } else {
            color = '#F5222D'; // 红色-差
          }
        }
      } else if (stateCode === STATE_CODE.Humidity) {
        // 湿度颜色判断：<30 干燥-红；30~60 舒适-绿；>60 潮湿-蓝
        if (hasValue) {
          displayUnit = '%';
          const numValue = Number(value);
          if (numValue < 30) {
            color = '#F5222D'; // 红色-干燥
          } else if (numValue <= 60) {
            color = '#52C41A'; // 绿色-舒适
          } else {
            color = '#33A3FF'; // 蓝色-潮湿
          }
        }
      } else {
        // 室内温度颜色判断：<18 低温-蓝；18~26 舒适-绿；>26 高温-红
        if (hasValue) {
          displayUnit = '℃';
          const numValue = Number(value);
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
        ...item,
        value: hasValue ? `${displayValue}${displayUnit}` : '--',
        displayValue,
        displayUnit,
        color,
      };
    });
  }

  // 线控器：只显示有效数据（0 是有效值，null/undefined/''/非数值视为无数据不显示）
  const list = temperatureList?.filter((item) => {
    return isValidNumberValue(item?.statusValue?.value);
  });

  // 只显示前5个（室内温度、湿度、TVOC、PM2.5、CO2）
  return list?.slice(0, 5)?.map((item) => {
    const value = item?.statusValue?.value;
    let displayValue = value;
    let displayUnit = item?.unit?.value || item?.unit || '°C';
    let color = '#52C41A'; // 默认绿色

    // 根据不同类型设置颜色和显示值
    if (item.code === STATE_CODE.PM25) {
      // PM2.5 颜色判断
      const numValue = Number(value);
      if (numValue <= 35) {
        color = '#52C41A'; // 绿色-优
      } else if (numValue <= 75) {
        color = '#FAAD14'; // 橙色-良
      } else {
        color = '#F5222D'; // 红色-差
      }
      displayValue = value;
      displayUnit = 'μg/m³';
    } else if (item.code === STATE_CODE.TVOC) {
      // TVOC 颜色判断
      const numValue = Number(value);
      if (numValue <= 0.6) {
        color = '#52C41A'; // 绿色
      } else if (numValue <= 1.5) {
        color = '#FAAD14'; // 橙色
      } else {
        color = '#F5222D'; // 红色
      }
      displayValue = value;
      displayUnit = '级'; // 线控器TVOC单位为级
    } else if (item.code === STATE_CODE.CO2) {
      // CO2 颜色判断
      const numValue = Number(value);
      if (numValue <= 800) {
        color = '#52C41A'; // 绿色-优
      } else if (numValue <= 1200) {
        color = '#FAAD14'; // 橙色-一般
      } else {
        color = '#F5222D'; // 红色-差
      }
      displayValue = value;
      displayUnit = 'ppm';
    } else if (item.code === STATE_CODE.Humidity) {
      // 湿度
      displayValue = value;
      displayUnit = '%';
      color = '#52C41A';
    } else {
      // 室内温度等其他
      displayValue = value;
      displayUnit = '℃';
      color = '#52C41A';
    }

    return {
      ...item,
      value: `${displayValue}${displayUnit}`,
      displayValue,
      displayUnit,
      color,
    };
  });
});

// 判断是否显示空气质量部分：必须有 TVOC 或 PM2.5 才显示
const showAirQuality = computed(() => {
  // 空气盒子：始终显示空气质量面板
  if (store.getters.isAirBoxDevice) {
    return airQualityList.value && airQualityList.value.length > 0;
  }
  if (!airQualityList.value || airQualityList.value.length === 0) {
    return false;
  }
  // 检查是否包含 TVOC 或 PM2.5
  return airQualityList.value.some((item) => item.code === STATE_CODE.TVOC || item.code === STATE_CODE.PM25);
});

/**
 * 描述：判断空气质量项是否允许进入详情页；空气盒子且有 clickable 标记才允许
 * 参数：item {object} 空气质量项
 * 返回值：{boolean}
 */
function allowEnterDetail(item) {
  return store.getters.isAirBoxDevice && item?.clickable;
}

/**
 * 描述：空气质量项点击；仅允许进入详情页的项跳转
 * 参数：item {object} 空气质量项
 * 返回值：无
 */
function handleAirQualityClick(item) {
  // 不允许进入详情页或空气盒子离线时禁止点击
  if (!allowEnterDetail(item) || isAirBoxOffline.value) {
    return;
  }
  router.push({ name: ROUTE_NAME.AirQualityDetailPage, query: { indicatorCode: item.indicatorCode } });
}

// 导出给父组件使用的数据
defineExpose({
  showAirQuality,
  airQualityList,
});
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

    // 圆角渐变描边：border-image 不支持圆角，改用 ::before + mask 镂空实现（与 AirBoxSettingsColumn 卡片同款）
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

    // 箭头图片（arrow_trans.png，白色透明底），与空气质量行箭头一致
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
