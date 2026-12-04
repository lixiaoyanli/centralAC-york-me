<template>
  <div class="running-stats" v-if="showRunningStats" v-offlineIntercept="!isOnline">
    <!-- 标题 -->
    <div class="stats-title">运行统计</div>

    <!-- Tab 切换 -->
    <div class="stats-tabs">
      <div
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-item"
        :class="{ active: currentTab === tab.value }"
        @click="handleTabClick(tab.value)"
      >
        {{ tab.label }}
      </div>
    </div>

    <!-- 图表组件 -->
    <HistoryChart :key="currentTab" :indicatorCode="currentIndicatorCode" :showTooltip="true" />
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { useStore } from '@/hooks/vueApi';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import HistoryChart from './HistoryChart.vue';
import vOfflineIntercept from '@/directives/offlineIntercept.js';

const store = useStore();

// 获取在线状态
const isOnline = computed(() => store.getters.onlineStatus);

// 检查各功能是否支持
const { supported: temperatureSupported } = useGetFunctionViewDetail(
  STATE_CODE.REAL_TEMPERATURE,
  FUNCTION_CODE.REAL_TEMPERATURE,
);
const { supported: humiditySupported } = useGetFunctionViewDetail(STATE_CODE.Humidity, FUNCTION_CODE.Humidity);
const { supported: pm25Supported } = useGetFunctionViewDetail(STATE_CODE.PM25, FUNCTION_CODE.PM25);
const { supported: co2Supported } = useGetFunctionViewDetail(STATE_CODE.CO2, FUNCTION_CODE.CO2);
const { supported: tvocSupported } = useGetFunctionViewDetail(STATE_CODE.TVOC, FUNCTION_CODE.TVOC);

// 根据设备能力动态生成Tab
const tabs = computed(() => {
  const tabList = [];
  // 温度和湿度只要支持就有
  if (temperatureSupported.value) {
    tabList.push({ label: '温度', value: 'temperature' });
  }
  if (humiditySupported.value) {
    tabList.push({ label: '湿度', value: 'humidity' });
  }
  // TVOC/CO2/PM2.5 只有支持时才展示
  if (pm25Supported.value) {
    tabList.push({ label: 'PM2.5', value: 'pm25' });
  }
  if (co2Supported.value) {
    tabList.push({ label: 'CO₂', value: 'co2' });
  }
  if (tvocSupported.value) {
    tabList.push({ label: 'TVOC', value: 'tvoc' });
  }
  return tabList;
});

// 判断是否显示整个组件：只有支持TVOC/CO2/PM2.5中的至少一个才显示
const showRunningStats = computed(() => {
  return pm25Supported.value || co2Supported.value || tvocSupported.value;
});

const currentTab = ref('temperature');

// 监听tabs变化，如果当前选中的tab不在新tabs中，切换到第一个
watch(
  tabs,
  (newTabs) => {
    if (newTabs.length > 0 && !newTabs.find((tab) => tab.value === currentTab.value)) {
      currentTab.value = newTabs[0].value;
    }
  },
  { immediate: true },
);

// Tab值映射到接口indicatorCode
const tabToIndicatorCode = {
  temperature: 'realTemperature',
  humidity: 'humidity',
  pm25: 'pm25',
  co2: 'co2',
  tvoc: 'tvoc',
};

// 当前选中的 indicatorCode
const currentIndicatorCode = computed(() => tabToIndicatorCode[currentTab.value]);

// Tab 切换
const handleTabClick = (value) => {
  currentTab.value = value;
  // 切换tab时，通过改变key来重新渲染HistoryChart，关闭tooltip
};
</script>

<style lang="less" scoped>
.running-stats {
  padding: 16px;
  background: transparent;
}

.stats-title {
  font-size: 15px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
  margin-bottom: 16px;
  margin-left: 8px;
}

.stats-tabs {
  display: flex;
  margin: 0 0 16px;
  background: rgba(82, 89, 104, 0.2);
  border-radius: 12px;
  padding: 4px;
  border: 0.5px solid;
  .tab-item {
    flex: 1;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    font-size: 15px;
    color: rgba(255, 255, 255, 0.6);
    transition: all 0.3s;

    &.active {
      background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
      color: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(30.68px);
      box-shadow: inset 0.5px 0.5px 0.5px 0px rgba(255, 255, 255, 0.3);
    }
  }
}
</style>
