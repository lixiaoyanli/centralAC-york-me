<template>
  <div class="chart-container" @click="handleContainerClick">
    <!-- 日期和时间维度选择 -->
    <div class="chart-header">
      <div class="date-selector" @click.stop="toggleDatePicker">
        {{ currentDateText }}
        <span class="arrow-down" />
      </div>
      <div class="time-dimension">
        <div class="dimension-item" :class="{ active: timeDimension === 'day' }" @click.stop="timeDimension = 'day'">
          天
        </div>
        <div
          class="dimension-item"
          :class="{ active: timeDimension === 'month' }"
          @click.stop="timeDimension = 'month'"
        >
          月
        </div>
      </div>
    </div>

    <!-- 图表 -->
    <div class="chart-wrapper">
      <div ref="chartCanvas" class="chart-canvas" @click.stop />
      <!-- 自定义tooltip -->
      <div v-if="tooltipVisible" class="custom-tooltip" :style="tooltipStyle">{{ tooltipValue }}</div>
    </div>

    <!-- 图表说明 -->
    <div class="chart-note">注：曲线展示的数据为{{ timeDimension === 'day' ? '每小时' : '每天' }}的平均数值。</div>

    <!-- 日期选择器 -->
    <BasePicker
      title="选择日期"
      :showPicker="showDatePicker"
      :columns="datePickerColumns"
      :defaultIndex="selectedDateIndex"
      brandTheme="york"
      @onCancel="onDateCancel"
      @onConfirm="onDateConfirm"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import BasePicker from '@/pages/timed/BasePicker.vue';
import dayjs from 'dayjs';
import echarts from '@/utils/deps/echarts/register.js';
import { getCentralAirIndexHistoryData } from '@/api/aiot.js';

const props = defineProps({
  indicatorCode: {
    type: String,
    required: true,
  },
  showTooltip: {
    type: Boolean,
    default: false,
  },
  unit: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['dateChange']);

const timeDimension = ref('day'); // day | month
const chartCanvas = ref(null);
let chartInstance = null;

// 自定义tooltip相关
const tooltipVisible = ref(false);
const tooltipValue = ref('');
const tooltipStyle = ref({});

// 日期选择相关
const showDatePicker = ref(false);
const datePickerColumns = ref([]);
const selectedDateIndex = ref(0);

// 当前显示的日期/月份
const currentDateValue = ref(dayjs().format('YYYY-MM-DD'));

// 外层显示的日期文本（今天/本月 或 具体日期）
const currentDateText = computed(() => {
  if (timeDimension.value === 'day') {
    const selectedDate = dayjs(currentDateValue.value);
    if (selectedDate.isSame(dayjs(), 'day')) {
      return '今天';
    }
    if (selectedDate.year() === dayjs().year()) {
      return selectedDate.format('MM-DD');
    }
    return selectedDate.format('YYYY-MM-DD');
  } else {
    const selectedMonth = dayjs(currentDateValue.value);
    if (selectedMonth.isSame(dayjs(), 'month')) {
      return '本月';
    }
    return selectedMonth.format('YYYY-MM');
  }
});

// 生成日期选项（最近30天）
const generateDateOptions = () => {
  const options = [];
  for (let i = 0; i < 30; i++) {
    const date = dayjs().subtract(i, 'day');
    let text;
    if (date.year() === dayjs().year()) {
      text = date.format('MM-DD');
    } else {
      text = date.format('YYYY-MM-DD');
    }
    options.push({
      text,
      value: date.format('YYYY-MM-DD'),
      date,
    });
  }
  return options;
};

// 生成月份选项（最近12个月）
const generateMonthOptions = () => {
  const options = [];
  for (let i = 0; i < 12; i++) {
    const date = dayjs().subtract(i, 'month');
    const text = date.format('YYYY-MM');
    options.push({
      text,
      value: date.format('YYYY-MM'),
      date,
    });
  }
  return options;
};

// 根据时间维度生成选项
const generateOptions = () => {
  return timeDimension.value === 'day' ? generateDateOptions() : generateMonthOptions();
};

datePickerColumns.value = generateOptions();

// 打开/关闭日期选择器
const toggleDatePicker = () => {
  // 打开时重新生成选项
  datePickerColumns.value = generateOptions();
  // 找到当前选中值的索引
  const currentIndex = datePickerColumns.value.findIndex((item) => item.value === currentDateValue.value);
  selectedDateIndex.value = currentIndex >= 0 ? currentIndex : 0;
  showDatePicker.value = !showDatePicker.value;
};

// 确认日期选择
const onDateConfirm = (columnValue) => {
  showDatePicker.value = false;
  tooltipVisible.value = false;
  selectedDateIndex.value = columnValue.index;
  // 更新当前日期显示
  currentDateValue.value = columnValue.value;
  emit('dateChange', currentDateValue.value, timeDimension.value);
  renderChart();
};

// 取消日期选择
const onDateCancel = () => {
  showDatePicker.value = false;
  tooltipVisible.value = false;
};

// 获取历史数据
const fetchHistoryData = async () => {
  const params = {
    indicatorCode: props.indicatorCode,
    historyDataType: timeDimension.value === 'day' ? '1' : '2',
  };

  if (timeDimension.value === 'day') {
    params.dateCode = currentDateValue.value; // YYYY-MM-DD
  } else {
    params.monthCode = currentDateValue.value; // YYYY-MM
  }

  try {
    const res = await getCentralAirIndexHistoryData(params);
    if (res?.data?.payload?.status === 'SUCCESS') {
      const historyData = res.data.payload.historyData || [];
      return processHistoryData(historyData);
    }
    return null;
  } catch (error) {
    console.error('获取历史数据失败:', error);
    return null;
  }
};

// 处理历史数据
const processHistoryData = (historyData) => {
  // 如果值为 '--'，返回 null 让图表断开
  const parseValue = (item) => {
    if (item.valueAvg === '--' || item.valueAvg === null || item.valueAvg === undefined) {
      return null;
    }
    return Math.round(item.valueAvg);
  };

  // 日维度：按 0-23 小时补全缺失数据，缺失小时补 null；一个数据也没有时也输出 24 个刻度，保证横轴覆盖全天
  if (timeDimension.value === 'day') {
    const hourDataMap = new Map();
    (historyData || []).forEach((item) => {
      const hour = parseInt(item.hourCode, 10);
      if (!Number.isNaN(hour)) {
        hourDataMap.set(hour, item);
      }
    });

    const data = [];
    const labels = [];
    for (let hour = 0; hour < 24; hour++) {
      const item = hourDataMap.get(hour);
      data.push(item ? parseValue(item) : null);
      labels.push(item ? `${item.hourCode}:00` : `${hour}:00`);
    }
    return { data, labels };
  }

  // 月维度：按所选月份的实际天数补全缺失数据，缺失日期补 null；无数据时也输出整月刻度（daysInMonth 自动处理大小月和闰年）
  const selectedMonth = dayjs(currentDateValue.value); // YYYY-MM
  const dateDataMap = new Map();
  (historyData || []).forEach((item) => {
    dateDataMap.set(dayjs(item.dateCode).format('YYYY-MM-DD'), item);
  });

  const data = [];
  const labels = [];
  const daysInMonth = selectedMonth.daysInMonth();
  for (let day = 1; day <= daysInMonth; day++) {
    const date = selectedMonth.date(day);
    const item = dateDataMap.get(date.format('YYYY-MM-DD'));
    data.push(item ? parseValue(item) : null);
    labels.push(date.format('MM-DD'));
  }
  return { data, labels };
};

// 渲染图表
const renderChart = async () => {
  if (!chartCanvas.value) {
    return;
  }

  if (!chartInstance) {
    chartInstance = echarts.init(chartCanvas.value, null, {
      devicePixelRatio: window.devicePixelRatio || 1,
    });
    // 绑定图表点击事件
    chartInstance.on('click', handleChartClick);
  }

  // 获取数据
  const result = await fetchHistoryData();
  if (!result || !result.data || result.data.length === 0) {
    // 接口失败或无数据：仍按当前维度补全刻度（日 24 小时 / 月 当月天数），保证横轴有刻度
    const emptyResult = processHistoryData([]);
    renderChartOption(emptyResult.data, emptyResult.labels);
    return;
  }

  renderChartOption(result.data, result.labels);
};

// 渲染图表配置
const renderChartOption = (data, labels) => {
  const points = data.length;

  // 计算数据范围（过滤补全的 null 点，避免 null 被当作 0 影响坐标轴范围）
  const validData = data.filter((value) => value !== null && value !== undefined);
  const maxValue = validData.length > 0 ? Math.max(...validData) : 0;
  const minValue = validData.length > 0 ? Math.min(...validData) : 0;
  const valueRange = maxValue - minValue;
  const yAxisMin = Math.max(0, Math.floor(minValue - valueRange * 0.1));
  const yAxisMax = Math.ceil(maxValue + valueRange * 0.1);

  const option = {
    grid: {
      top: 20,
      right: 24,
      bottom: 10,
      left: 14,
      containLabel: true,
    },
    // 禁用默认tooltip，使用自定义点击显示
    tooltip: props.showTooltip ? { show: false } : undefined,
    xAxis: {
      type: 'category',
      data: labels,
      boundaryGap: false,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#FFFFFF',
        fontSize: 10,
        interval: points > 0 ? Math.floor(points / 6) : 0,
        margin: 10,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          type: 'dashed',
        },
      },
    },
    yAxis: {
      type: 'value',
      min: yAxisMin,
      max: yAxisMax,
      splitNumber: 6,
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          type: 'dashed',
        },
      },
      axisLabel: {
        color: '#FFFFFF',
        fontSize: 10,
      },
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
    },
    series: [
      {
        type: 'line',
        data: data,
        smooth: true,
        symbol: 'none',
        triggerLineEvent: true,
        lineStyle: {
          color: '#F2C585',
          width: 2,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(242, 197, 133, 0.7)',
              },
              {
                offset: 1,
                color: 'rgba(242, 197, 133, 0)',
              },
            ],
          },
        },
      },
    ],
  };

  chartInstance.setOption(option, true);
};

const handleResize = () => {
  chartInstance?.resize();
};

// 处理容器点击（关闭tooltip）
const handleContainerClick = () => {
  tooltipVisible.value = false;
};

// 点击图表数据点显示tooltip
const handleChartClick = (params) => {
  if (!props.showTooltip || !params || !params.event) {
    tooltipVisible.value = false;
    return;
  }

  // 获取点击坐标
  const event = params.event;
  const pointInGrid = chartInstance.convertFromPixel({ seriesIndex: 0 }, [event.offsetX, event.offsetY]);

  if (!pointInGrid) {
    tooltipVisible.value = false;
    return;
  }

  const dataIndex = Math.round(pointInGrid[0]);

  // 从图表数据中获取值
  const option = chartInstance.getOption();
  const seriesData = option?.series?.[0]?.data;

  if (!seriesData || seriesData.length === 0 || dataIndex < 0 || dataIndex >= seriesData.length) {
    tooltipVisible.value = false;
    return;
  }

  const value = seriesData[dataIndex];

  if (value === null || value === undefined) {
    tooltipVisible.value = false;
    return;
  }

  tooltipValue.value = value;

  // 获取数据点的像素位置
  const point = chartInstance.convertToPixel({ seriesIndex: 0 }, [dataIndex, value]);
  tooltipStyle.value = {
    left: `${point[0]}px`,
    top: `${point[1] - 30}px`,
  };
  tooltipVisible.value = true;
};

// 监听 indicatorCode 变化
watch(
  () => props.indicatorCode,
  () => {
    renderChart();
  },
);

// 监听时间维度变化
watch(timeDimension, () => {
  // 切换时间维度时，关闭tooltip
  tooltipVisible.value = false;

  // 切换时间维度时，更新当前显示的日期/月份
  if (timeDimension.value === 'day') {
    currentDateValue.value = dayjs().format('YYYY-MM-DD');
  } else {
    currentDateValue.value = dayjs().format('YYYY-MM');
  }
  emit('dateChange', currentDateValue.value, timeDimension.value);
  renderChart();
});

// 挂载时渲染图表
onMounted(() => {
  renderChart();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  if (chartInstance) {
    chartInstance.off('click', handleChartClick);
    chartInstance.dispose();
    chartInstance = null;
  }
});
</script>

<style lang="less" scoped>
.chart-container {
  position: relative;
  background: rgba(82, 89, 104, 0.2);
  border-radius: 20px;
  padding-top: 16px;

  // 圆角渐变描边：border-image 不支持圆角，改用 ::before + mask 镂空实现（与首页设置卡片同款）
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
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
}

.date-selector {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);
  border-radius: 16px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.92);
  cursor: pointer;

  .arrow-down {
    margin-left: 6px;
    width: 0;
    height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 5px solid rgba(255, 255, 255, 0.9);
  }
}

.time-dimension {
  display: flex;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
  padding: 2px;

  .dimension-item {
    padding: 4px 12px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s;

    &.active {
      background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
      color: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(30.68px);
      box-shadow: inset 0.5px 0.5px 0.5px 0px rgba(255, 255, 255, 0.3);
    }
  }
}

.chart-wrapper {
  width: 100%;
  height: 240px;
  position: relative;
}

.chart-canvas {
  width: 100%;
  height: 100%;
}

// 图表底部说明文字（与详情页“今日最高”统计文字样式一致）
.chart-note {
  padding: 8px 16px 14px;
  font-size: 13px;
  font-weight: normal;
  line-height: normal;
  letter-spacing: 0px;
  color: rgba(255, 255, 255, 0.6);
}

// 自定义tooltip样式
.custom-tooltip {
  position: absolute;
  background: #dba251;
  color: #fff;
  padding: 3px 4px;
  border-radius: 8px 8px 8px 0;
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  white-space: nowrap;
  z-index: 2;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0px;
    width: 6px;
    height: 3px;
    background: #dba251;
    clip-path: polygon(0 0, 100% 0, 0 100%);
  }
}
</style>
