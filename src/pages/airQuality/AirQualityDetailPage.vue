<!--
  描述：空气盒子空气质量详情二级页（当前温度 + 舒适刻度 + 趋势曲线）
  作者：mengxiangtong
  创建时间：2026-10-14
-->
<template>
  <div class="temperature-detail-page">
    <!-- 上半部分：导航 + 当前温度 + 舒适刻度（背景图） -->
    <div class="page-hero">
      <img class="page-hero-bg" :src="topBgImg" aria-hidden="true" />
      <NavBar>{{ currentIndicatorLabel }}</NavBar>
      <div class="hero-body">
        <!-- 当前温度 -->
        <div class="current-temp" :class="{ 'current-temp--with-label': currentIndicatorCode === 'airQuality' }">
          <span class="temp-value">{{ displayTemp }}</span>
          <span class="temp-unit">{{ currentIndicatorUnit }}</span>
        </div>
        <!-- 清洁指数页：数值下方的“当前”文字 -->
        <div v-if="currentIndicatorCode === 'airQuality'" class="current-label">当前</div>
        <!-- 今日统计数据（清洁指数不显示） -->
        <div v-if="showChartSection" class="statistic-info">
          <div class="statistic-item">今日最高：{{ formatDecimal(statisticData.valueMax) }}</div>
          <div class="statistic-item">今日最低：{{ formatDecimal(statisticData.valueMin) }}</div>
          <div class="statistic-item">今日平均：{{ formatDecimal(statisticData.valueAvg) }}</div>
        </div>

        <!-- 舒适刻度 -->
        <div class="comfort-scale" v-if="scaleLabels.length > 0">
          <div class="scale-track">
            <img
              class="scale-indicator"
              :style="indicatorStyle"
              src="@/assets/images/common/inverted-triangle.png"
              alt="指示器"
            />
            <div
              class="scale-bar"
              :class="{ 'scale-bar--reversed': ['humidity'].includes(currentIndicatorCode) }"
            />
          </div>
          <div class="scale-labels">
            <span v-for="(label, index) in scaleLabels" :key="index">{{ label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 清洁指数说明文字 -->
    <div v-if="currentIndicatorCode === 'airQuality'">
      <div class="air-quality-description">
        室内空气清洁指数反映的是您家中空气质量的综合状态。我们根据约克小方检测的PM2.5、CO₂、TVOC计算得出，数值越高，空气质量越好。
      </div>

      <!-- 等级划分标题 -->
      <div class="level-title">空气清洁指数等级划分</div>

      <!-- 等级划分列表 -->
      <div class="level-box">
        <div class="level-item level1">优：100</div>
        <div class="level-item level2">良：50-99</div>
        <div class="level-item level3">差：0-49</div>
      </div>
    </div>

    <!-- 下半部分：趋势曲线 -->
    <div class="page-body" v-if="showChartSection">
      <div class="trend-title-row" @click="onTipClick">
        <span class="trend-title">{{ currentIndicatorLabel }}</span>
        <img class="trend-tip-icon" :src="questionImg" alt="说明" />
      </div>
      <HistoryChart :indicatorCode="currentIndicatorCode" :showTooltip="true" :unit="currentIndicatorUnit" />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import dayjs from 'dayjs';
import { useRoute } from '@/hooks/vueApi';
import NavBar from '@/components/base/NavBar.vue';
import HistoryChart from '@/components/runningStatus/HistoryChart.vue';
import { JHKDialogCmd } from '@/components/jhkui';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { isAirBoxValueOutOfRange } from '@/constants/commonConstants';
import { getCentralAirIndexStatisticData } from '@/api/aiot.js';
import questionImg from '@/assets/images/model-tip.svg';
import topBgImg from '@/assets/images/device/top_bg_img.png';

const route = useRoute();

// 指标代码映射
const indicatorCodeMap = {
  realTemperature: {
    label: '温度',
    stateCode: STATE_CODE.REAL_TEMPERATURE,
    functionCode: FUNCTION_CODE.REAL_TEMPERATURE,
    unit: '℃',
    levelStateCode: null,
    levelFunctionCode: null,
  },
  humidity: {
    label: '湿度',
    stateCode: STATE_CODE.Humidity,
    functionCode: FUNCTION_CODE.Humidity,
    unit: '%',
    levelStateCode: null,
    levelFunctionCode: null,
  },
  pm25: {
    label: 'PM2.5',
    stateCode: STATE_CODE.PM25,
    functionCode: FUNCTION_CODE.PM25,
    unit: 'μg/m³',
    levelStateCode: STATE_CODE.PM25Level,
    levelFunctionCode: FUNCTION_CODE.PM25Level,
  },
  co2: {
    label: 'CO₂',
    stateCode: STATE_CODE.CO2,
    functionCode: FUNCTION_CODE.CO2,
    unit: 'ppm',
    levelStateCode: STATE_CODE.CO2Level,
    levelFunctionCode: FUNCTION_CODE.CO2Level,
  },
  tvoc: {
    label: 'TVOC',
    stateCode: STATE_CODE.TVOC,
    functionCode: FUNCTION_CODE.TVOC,
    unit: 'mg/m³',
    levelStateCode: STATE_CODE.TVOCLevel,
    levelFunctionCode: FUNCTION_CODE.TVOCLevel,
  },
  airQuality: {
    label: '清洁指数',
    stateCode: STATE_CODE.AirQuality,
    functionCode: FUNCTION_CODE.AirQuality,
    unit: '',
    levelStateCode: STATE_CODE.AirQualityLevel,
    levelFunctionCode: FUNCTION_CODE.AirQualityLevel,
  },
};

// 当前指标代码
const currentIndicatorCode = computed(() => route.query.indicatorCode || 'realTemperature');

// 当前指标配置
const currentIndicatorConfig = computed(
  () => indicatorCodeMap[currentIndicatorCode.value] || indicatorCodeMap.realTemperature,
);

// 当前指标显示名称
const currentIndicatorLabel = computed(() => currentIndicatorConfig.value.label);

// 当前指标单位
const currentIndicatorUnit = computed(() => currentIndicatorConfig.value.unit);

// 是否显示图表区域（清洁指数不显示）
const showChartSection = computed(() => currentIndicatorCode.value !== 'airQuality');

const { status: realTempStatus } = useGetFunctionViewDetail(
  STATE_CODE.REAL_TEMPERATURE,
  FUNCTION_CODE.REAL_TEMPERATURE,
);

const { status: humidityStatus } = useGetFunctionViewDetail(STATE_CODE.Humidity, FUNCTION_CODE.Humidity);

const { status: pm25Status } = useGetFunctionViewDetail(STATE_CODE.PM25, FUNCTION_CODE.PM25);

const { status: co2Status } = useGetFunctionViewDetail(STATE_CODE.CO2, FUNCTION_CODE.CO2);

const { status: tvocStatus } = useGetFunctionViewDetail(STATE_CODE.TVOC, FUNCTION_CODE.TVOC);

const { status: airQualityStatus } = useGetFunctionViewDetail(STATE_CODE.AirQuality, FUNCTION_CODE.AirQuality);

// 获取各指标等级的枚举选项和状态值
const { status: pm25LevelStatus, options: pm25LevelOptions } = useGetFunctionViewDetail(
  STATE_CODE.PM25Level,
  FUNCTION_CODE.PM25Level,
);

const { status: co2LevelStatus, options: co2LevelOptions } = useGetFunctionViewDetail(
  STATE_CODE.CO2Level,
  FUNCTION_CODE.CO2Level,
);

const { status: tvocLevelStatus, options: tvocLevelOptions } = useGetFunctionViewDetail(
  STATE_CODE.TVOCLevel,
  FUNCTION_CODE.TVOCLevel,
);

const { status: airQualityLevelStatus, options: airQualityLevelOptions } = useGetFunctionViewDetail(
  STATE_CODE.AirQualityLevel,
  FUNCTION_CODE.AirQualityLevel,
);

// 根据指标代码获取对应的状态值
const currentIndicatorStatus = computed(() => {
  const statusMap = {
    realTemperature: realTempStatus,
    humidity: humidityStatus,
    pm25: pm25Status,
    co2: co2Status,
    tvoc: tvocStatus,
    airQuality: airQualityStatus,
  };
  return statusMap[currentIndicatorCode.value]?.value;
});

// 根据指标代码获取对应的等级状态值
const currentLevelStatus = computed(() => {
  const levelStatusMap = {
    realTemperature: null,
    humidity: null,
    pm25: pm25LevelStatus,
    co2: co2LevelStatus,
    tvoc: tvocLevelStatus,
    airQuality: airQualityLevelStatus,
  };
  return levelStatusMap[currentIndicatorCode.value];
});

// 根据指标代码获取对应的等级枚举选项
const currentLevelOptions = computed(() => {
  const optionsMap = {
    realTemperature: null, // 温度没有等级枚举
    humidity: null, // 湿度没有等级枚举
    pm25: pm25LevelOptions?.value, // 需要访问 .value
    co2: co2LevelOptions?.value,
    tvoc: tvocLevelOptions?.value,
    airQuality: airQualityLevelOptions?.value,
  };
  return optionsMap[currentIndicatorCode.value];
});

// 刻度标签列表（从等级枚举选项中提取 name）
const scaleLabels = computed(() => {
  const options = currentLevelOptions.value;
  if (!options || !Array.isArray(options) || options.length === 0) {
    // 温度和湿度没有等级枚举，使用默认标签
    const defaultLabelsMap = {
      realTemperature: ['低温', '舒适', '高温'],
      humidity: ['干燥', '舒适', '潮湿'],
    };
    return defaultLabelsMap[currentIndicatorCode.value] || [];
  }
  // 从等级枚举选项中提取 name 字段
  return options.map((option) => option.name).filter(Boolean);
});

const tempNumber = computed(() => {
  const raw = currentIndicatorStatus.value;
  if (raw === undefined || raw === null || raw === '') {
    return null;
  }
  const num = Number(raw);
  if (Number.isNaN(num)) {
    return null;
  }
  // 空气盒子防守处理：超出有效值区间的数值丢弃，显示--
  if (isAirBoxValueOutOfRange(currentIndicatorConfig.value.stateCode, num)) {
    return null;
  }
  return num;
});

const displayTemp = computed(() => {
  if (tempNumber.value === null) {
    return '--';
  }
  return String(tempNumber.value);
});

/**
 * 描述：根据等级值计算指示器位置
 * 参数：levelValue {string|number} 当前等级值
 * 参数：options {Array} 等级枚举选项数组
 * 返回值：{number} 百分比位置
 */
const mapLevelToPercent = (levelValue, options) => {
  if (!options || !Array.isArray(options) || options.length === 0) {
    return 50;
  }

  // 找到当前等级在枚举中的索引
  const index = options.findIndex((opt) => String(opt.value) === String(levelValue));

  if (index === -1) {
    return 50; // 未找到则居中
  }

  // 根据索引计算位置
  // 如果有 n 个等级，第 i 个等级的位置为 i / (n - 1) * 100
  // 例如：3个等级，索引 0 -> 0%, 索引 1 -> 50%, 索引 2 -> 100%
  const totalCount = options.length;
  if (totalCount === 1) {
    return 50;
  }

  return (index / (totalCount - 1)) * 100;
};

/**
 * 描述：根据温度值判断等级索引
 * 参数：value {number} 温度值
 * 返回值：{number} 等级索引（0:低温, 1:舒适, 2:高温）
 */
const getTemperatureLevelIndex = (value) => {
  if (value < 18) {
    return 0; // 低温
  }
  if (value <= 26) {
    return 1; // 舒适
  }
  return 2; // 高温
};

/**
 * 描述：根据湿度值判断等级索引
 * 参数：value {number} 湿度值
 * 返回值：{number} 等级索引（0:干燥, 1:舒适, 2:潮湿）
 */
const getHumidityLevelIndex = (value) => {
  if (value < 30) {
    return 0; // 干燥
  }
  if (value <= 60) {
    return 1; // 舒适
  }
  return 2; // 潮湿
};
// 指示箭头水平偏移量：正方形图片随高度 43.5px 等比渲染，偏移量取宽度一半（43.5 / 2）用于居中
const INDICATOR_OFFSET = 21.75;
const indicatorStyle = computed(() => {
  let percent = 50;

  // 温度：根据数值判断等级，然后映射到对应位置
  if (currentIndicatorCode.value === 'realTemperature') {
    const tempValue = tempNumber.value;
    if (tempValue !== null) {
      const levelIndex = getTemperatureLevelIndex(tempValue);
      // 3个等级：低温(0%), 舒适(50%), 高温(100%)
      percent = (levelIndex / 2) * 100;
    }
  } else if (currentIndicatorCode.value === 'humidity') {
    // 湿度：根据数值判断等级，然后映射到对应位置（tempNumber 已做超出有效值区间的防守处理）
    const humidityValue = tempNumber.value;
    if (humidityValue !== null) {
      const levelIndex = getHumidityLevelIndex(humidityValue);
      // 3个等级：干燥(0%), 舒适(50%), 潮湿(100%)
      percent = (levelIndex / 2) * 100;
    }
  } else {
    // 其他指标：根据等级值计算
    const levelStatus = currentLevelStatus.value;
    const levelValue = levelStatus?.value;
    const options = currentLevelOptions.value;

    if (levelValue !== undefined && levelValue !== null && Array.isArray(options)) {
      percent = mapLevelToPercent(levelValue, options);
    }
  }

  const style = {
    left: `calc(${percent}% - ${INDICATOR_OFFSET}px)`,
  };

  // 当百分比大于 70% 时，调整 margin-left
  if (percent > 70) {
    style.marginLeft = `-${INDICATOR_OFFSET}px`;
  }
  if (percent < 30) {
    style.marginLeft = `${INDICATOR_OFFSET}px`;
  }

  return style;
});

// 百科内容映射
const encyclopediaContent = {
  realTemperature: {
    title: '温湿度百科',
    desc: '人体感受到的温度取决于多项因素，例如气温、热辐射、湿度、风速、人体活动和健康状况、着装等。其中温度和湿度是影响人体舒适度的两个重要因素。',
  },
  humidity: {
    title: '温湿度百科',
    desc: '人体感受到的温度取决于多项因素，例如气温、热辐射、湿度、风速、人体活动和健康状况、着装等。其中温度和湿度是影响人体舒适度的两个重要因素。',
  },
  pm25: {
    title: 'PM2.5百科',
    desc:
      'PM2.5 指≤2.5 微米的细颗粒物，可侵入肺泡，损害呼吸、心血管系统，诱发支气管炎、哮喘、冠心病等。' +
      '来源分自然（扬尘、火山、森林火灾等）与人为（工业燃料燃烧、机动车尾气、焚烧扬尘）；室内主要来自二手烟、烹饪油烟。',
  },
  tvoc: {
    title: 'TVOC百科',
    desc: 'TVOC 为总挥发性有机化合物，有刺激性气味，且有些化合物具有毒性。会刺激身体，引发头晕胸闷、恶心不适，严重可损伤肝脏及造血系统。',
  },
  co2: {
    title: 'CO₂百科',
    desc: 'CO₂即二氧化碳，约占大气体积的0.04%(400ppm)，室内主要来源于人体呼吸。浓度过高易犯困、头痛恶心，超过5000ppm 环境请勿久留。',
  },
};

// 当前百科内容
const currentEncyclopedia = computed(
  () => encyclopediaContent[currentIndicatorCode.value] || encyclopediaContent.realTemperature,
);

/**
 * 描述：打开百科说明弹窗
 */
const onTipClick = async () => {
  try {
    await JHKDialogCmd.confirm({
      title: currentEncyclopedia.value.title,
      dialogContentList: [{ desc: currentEncyclopedia.value.desc }],
      showCancelButton: false,
      confirmButtonText: '我知道了',
      brandTheme: 'york',
    });
  } catch (error) {
    // 取消时指令式弹框会 reject，不需要提示
  }
};

// 空气质量统计数据
const statisticData = ref({
  valueMax: null,
  valueMin: null,
  valueAvg: null,
});

// 获取空气质量详情页统计数据
const fetchStatisticData = async () => {
  try {
    const params = {
      indicatorCode: currentIndicatorCode.value,
      dateCode: dayjs().format('YYYY-MM-DD'), // 本地日期，避免 UTC 跨天偏差
      valueNow: currentIndicatorStatus.value, // 当前指标值
    };
    const res = await getCentralAirIndexStatisticData(params);

    // 解析统计数据
    if (res?.data?.payload?.status === 'SUCCESS') {
      const data = res.data.payload.statisticData || {};
      statisticData.value = {
        valueMax: data.valueMax ?? null,
        valueMin: data.valueMin ?? null,
        valueAvg: data.valueAvg ?? null,
      };
    }
  } catch (error) {
    console.error('获取统计数据失败:', error);
  }
};

/**
 * 格式化小数：有小数保留一位，无小数显示整数
 * @param {number|string|null} value 数值
 * @returns {string} 格式化后的字符串
 */
const formatDecimal = (value) => {
  if (value === null || value === undefined || value === '') {
    return '--';
  }
  const num = Number(value);
  if (Number.isNaN(num)) {
    return '--';
  }
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
};

// 监听指标切换，重新获取统计数据
watch(currentIndicatorCode, () => {
  fetchStatisticData();
});

onMounted(() => {
  fetchStatisticData();
});
</script>

<style lang="less" scoped>
.temperature-detail-page {
  width: 100%;
  min-height: 100%;
  background: #222426;
  color: #ffffff;
}

.page-hero {
  position: relative;
  width: 100%;
  overflow: hidden;

  /deep/ .nav-bar-container {
    position: relative;
    z-index: 1;
    width: 100%;
    background: transparent;
  }
}

.page-hero-bg {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  object-fit: fill;
  pointer-events: none;
}

.hero-body {
  position: relative;
  z-index: 1;
  padding: 16px 20px 30px;
  // 为固定定位的进度条区域预留高度（185 + 18 轨道 + 10 间距 + 18 标签 - 16 顶部内边距）
  min-height: 215px;
}

.page-body {
  padding: 0 20px 40px;
}

.trend-title-row {
  display: flex;
  align-items: center;
  margin: 0 4px 12px;
  cursor: pointer;
}

.trend-title {
  font-size: 15px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
}

.trend-tip-icon {
  position: relative;
  top: -1px;
  width: 20px;
  height: 20px;
  margin-left: 6px;
}

.current-temp {
  display: flex;
  align-items: baseline;
  justify-content: center;
  margin-top: 10px;
  margin-bottom: 41.5px;
}

// 清洁指数页：数值下方紧跟“当前”文字，缩小底部间距
.current-temp--with-label {
  margin-bottom: -6px;
}

// 清洁指数页数值下方的“当前”文字
.current-label {
  font-family: @PingFangSC-Regular;
  font-size: 11px;
  font-weight: normal;
  line-height: normal;
  text-align: center;
  letter-spacing: 0px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 28px;
}

.temp-value {
  font-family: @Oswald;
  font-size: 45px;
  font-weight: normal;
  line-height: normal;
  text-align: center;
  letter-spacing: 0px;
  color: rgba(255, 255, 255, 0.92);
}

.temp-unit {
  margin-left: 4px;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.85);
}

// 进度条固定在距 nav 底部 180px 处（所有指标页统一），不随数值区高度变化
.comfort-scale {
  position: absolute;
  top: 180px;
  left: 20px;
  right: 20px;
}

.scale-track {
  position: relative;
  height: 18px;
}

.scale-indicator {
  position: absolute;
  top: -15px;
  height: 39px;
  z-index: 1;
}

.scale-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 12px;
  border-radius: 12px;
  background: linear-gradient(90deg, #77c4ff 0%, #c4d79f 45%, #ffb347 100%);
}

.scale-bar--reversed {
  background: linear-gradient(90deg, #ffb347 0%, #c4d79f 55%, #77c4ff 100%);
}

.scale-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-family: @PingFangSC-Regular;
  font-size: 13px;
  font-weight: normal;
  line-height: normal;
  text-align: center;
  letter-spacing: 0px;
  color: rgba(255, 255, 255, 0.92);
}

// 统计行固定在进度条上方 30px（185 - 30 - 18 行高）
.statistic-info {
  position: absolute;
  top: 137px;
  left: 20px;
  right: 20px;
  display: flex;
  justify-content: space-between;
}

.statistic-item {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.level-title {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.92);
  text-align: center;
  padding: 45px 0 30px;
}

.level-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  padding: 0 18.5px;
  background-color: #36393b;
  margin: 0 20px 20px;
  border-radius: 20px;
}

.level-item {
  border-radius: 40px;
  opacity: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}
.level1 {
  color: #55ca4b;
}
.level2 {
  color: #ffaa16;
}
.level3 {
  color: #ff3141;
}
.air-quality-description {
  font-family: @PingFangSC-Regular;
  font-size: 14px;
  font-weight: normal;
  line-height: normal;
  letter-spacing: 0px;
  color: rgba(255, 255, 255, 0.6);
  padding: 0 20px;
}
</style>
