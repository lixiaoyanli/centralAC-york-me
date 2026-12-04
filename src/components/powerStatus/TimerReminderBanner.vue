<template>
  <div v-if="showReminder" class="timer-reminder-banner">
    <img class="timer-reminder-icon" :src="timingIcon" alt="" />
    <span class="timer-reminder-text">{{ reminderText }}</span>
  </div>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { debounce as $LoDebounce } from 'lodash-es';
import { useStore } from '@/hooks/vueApi';
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { VENTILATIONWINDSWITCH_FAULT } from '@/constants/constants';
import { getCloudTimersList } from '@/api/timed.js';
import { getTimerDayText, findRecentCloudTimer } from '@/constants/cloudTime.js';
import { OPERATE_TIMER } from '@/pages/timed/utils/time';
import timingIcon from '@/assets/images/powerStstus/icon-timer.png';

const store = useStore();
// 开关机状态
const { status: powerStatusValue } = useGetFunctionViewDetail('powerStatus', FUNCTION_CODE.POWER_CONTROL);
const powerStatus = computed(() => powerStatusValue?.value === '1');

// 云定时、设备定时支持情况
const cloudTimer = useDeviceFunctionView(FUNCTION_CODE.CLIOUND_TIEMR);
const powerTimer = useDeviceFunctionView(FUNCTION_CODE.POWER_TIMER_RT);
const isCloudTimer = computed(() => cloudTimer.support !== false);
const isPowerTimer = computed(() => powerTimer.support !== false);

// 动作文案：水模块/水温控制器使用开机、关机，其他机型使用开空调、关空调
const actionText = computed(() => {
  if (store.getters.isWaterModule) {
    return powerStatus.value ? '关机' : '开机';
  }
  return powerStatus.value ? '关空调' : '开空调';
});

// 设备定时（倒计时）
const timerInfo = computed(() => store.getters.timerInfo);
const deviceTimerText = computed(() => {
  if (!isPowerTimer.value) {
    return '';
  }
  const remainTime = +timerInfo.value?.remainTime;
  // timerAction 0:定时关, 1:定时开；仅当定时动作与当前开关状态相反时展示
  if (OPERATE_TIMER[powerStatusValue?.value] === timerInfo.value?.timerAction && remainTime) {
    return `${remainTime}小时后${actionText.value}`;
  }
  return '';
});

// 云定时（最近一条）
// 列表缓存在 store 中，页面重建后可直接展示，接口返回后再静默更新
const recentCloudTimer = computed(() => findRecentCloudTimer(store.state.cloudTimerList, powerStatus.value ? 2 : 1));
const cloudTimePoint = computed(() => recentCloudTimer.value?.timerCycleDetail?.[0]?.timePoint || '');
// 定时执行日期文案：明天、后天、具体日期，当天为空
const cloudDayText = computed(() => getTimerDayText(recentCloudTimer.value));
const getCloudTimersRecent = async () => {
  if (!isCloudTimer.value) {
    return;
  }
  try {
    const res = await getCloudTimersList();
    const payload = res?.data?.payload;
    if (payload?.status === 'SUCCESS') {
      store.commit('setCloudTimerList', payload.cloudTimers);
    }
  } catch (error) {
    console.log(error);
  }
};
const getCloudTimersRecentDebounced = $LoDebounce(getCloudTimersRecent, 300, {
  leading: true,
  trailing: true,
});

const cloudTimerText = computed(() => {
  if (!cloudTimePoint.value) {
    return '';
  }
  return `${cloudDayText.value}${cloudTimePoint.value}${actionText.value}`;
});

// 与底部定时栏保持一致：优先展示设备定时
const reminderText = computed(() => deviceTimerText.value || cloudTimerText.value);

// 离线状态
const isOnline = computed(() => store.getters.onlineStatus);
// 设备故障（含豁免故障）
const { supported: faultSupported, status: faultStatusValue } = useGetFunctionViewDetail(
  STATE_CODE.FAULT_STATUS,
  FUNCTION_CODE.FAULT_STATUS,
);
const isFault = computed(() => faultSupported?.value && faultStatusValue?.value === '1');
// 新风模块故障
const { status: ventilationFaultStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFAULT,
  FUNCTION_CODE.VENTILATIONFAULT,
);
const isVentilationFault = computed(() => ventilationFaultStatus?.value === VENTILATIONWINDSWITCH_FAULT);
// 提醒优先级：离线>故障提醒>定时提醒，离线或故障时隐藏定时提醒
const showReminder = computed(
  () => reminderText.value && isOnline.value && !isFault.value && !isVentilationFault.value,
);

onMounted(getCloudTimersRecent);
// 开关机状态变化时定时任务类型随之切换，需要重新获取
watch(
  () => powerStatusValue?.value,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      getCloudTimersRecentDebounced();
    }
  },
);
// 定时列表变更（新增/取消/更新）后刷新
watch(
  () => store.state.timedInfo,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      getCloudTimersRecentDebounced();
    }
  },
  {
    deep: true,
  },
);
onBeforeUnmount(() => getCloudTimersRecentDebounced.cancel());
</script>

<style lang="less" scoped>
.timer-reminder-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 8px auto 0;
  width: fit-content;
}

.timer-reminder-icon {
  width: 16px;
  height: 16px;
  margin-right: 6px;
}

.timer-reminder-text {
  font-size: 14px;
  font-family: @PingFangSC-Regular;
  color: #ffffff;
  letter-spacing: 0;
  line-height: 1.5;
}
</style>
