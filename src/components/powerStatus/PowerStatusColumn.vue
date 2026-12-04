<template>
  <div>
    <div class="power-status-column-placeholer" ref="columnBox">
      <!-- 不吸顶 -->
      <div class="power-status-column">
        <div class="full-buttons">
          <!-- 开关机按钮 -->
          <div v-if="onOff" :class="['button-box', isNotTiming ? 'power-status-button-only-onoff' : 'add-margin']">
            <div class="button-box-content">
              <button
                type="button"
                class="power-status-button"
                :class="{ 'power-status-button-selected': powerOnOffContext.active }"
                :style="changePowerStyle"
                @click="switchPowerOnOff"
              >
                <img
                  class="power-status-button-icon"
                  :class="{ 'power-status-button-icon-selected': powerOnOffContext.active }"
                  :src="powerOnOffContext.icon"
                  alt=""
                />
              </button>
            </div>
            <div class="power-status-button-onoff-text">
              {{ powerOnOffContext.buttonText }}
            </div>
          </div>
          <!-- 定时按钮 -->
          <div v-if="!isNotTiming" class="button-box add-margin">
            <div class="button-box-content">
              <button
                type="button"
                class="power-status-button"
                :class="[timingClass, { 'power-status-button-selected': powerTimingContext.active }]"
                :style="opacityStyle"
                @click="handleTiming"
              >
                <img
                  class="power-status-button-icon"
                  :class="{ 'power-status-button-icon-selected': powerTimingContext.active }"
                  :src="powerTimingContext.icon"
                  v-show="powerTimingContext.icon"
                  alt=""
                />
              </button>
            </div>
            <div
              class="power-status-button-onoff-text"
              :class="formatVal ? 'power-status-button-timing-text' : 'power-status-button-timing-text-big'"
            >
              <span>{{ powerTimingContext.buttonText }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 底部安全距离：安卓 8px；iOS 8px + (安全区域高度 - 10px) -->
      <div class="button-android-ios-safe-bottom" />
    </div>
    <div class="time-group-pop">
      <!-- 定时弹出框 -->
      <TimePop
        :show-time-select="showTimePop"
        @clickPop="offPop"
        :isCloudTimer="isCloudTimer"
        :offTextTime="offTextTime"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onBeforeUnmount } from 'vue';
import { JHKToast, JHKDialogCmd } from '@/components/jhkui';
import { throttle as $LoThrottle } from 'lodash-es';
import TimePop from '@/pages/timed/TimePop.vue';
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import { useStore } from '@/hooks/vueApi';
import { FUNCTION_CODE, STATE_CODE, MODECODES } from '@/constants/functionCode';
import { OFF_LINE_TEXT } from '@/constants/constants';
import {
  checkOnlineOff,
  checkClean,
  checkFloorDrying,
  checkHotSterilize,
  isWaterAntiFreezeAndUncontrollablel,
  useGetFunctionViewDetail,
  checkDefault,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import ICON_POWER_OFF from '@/assets/images/powerStstus/icon-power-off.png';
import ICON_POWER_ACTIVE from '@/assets/images/powerStstus/icon-power-active.png';
import ICON_TIMING from '@/assets/images/powerStstus/icon-timing.png';
import ICON_TIMING_ACTIVE from '@/assets/images/powerStstus/icon-timing-active.png';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { getCloudTimersList } from '@/api/timed.js';
import { debounce as $LoDebounce } from 'lodash-es';
import { getTimerDayText, findRecentCloudTimer } from '@/constants/cloudTime.js';
import { OPERATE_TIMER, setPreTimerInfo, setPreTimerInfoValue, clearInfoTimer } from '@/pages/timed/utils/time';
import { useWaterTimer } from '@/pages/timed/useWaterTimer';

// const { clickEventLog } = getLoggerFunc();
defineProps({
  columnInfo: {
    type: Object,
  },
});
const store = useStore();
// 开关机状态
const { status: powerStatusValue } = useGetFunctionViewDetail('powerStatus', FUNCTION_CODE.POWER_CONTROL);
const powerStatus = computed(() => {
  return powerStatusValue?.value === '1';
});
// 点击标记
const click = ref(false);
const formatVal = ref('');
const showTimePop = ref(false);
const opacityStyle = computed(() => store.getters.opacityStyle);

const offPop = () => {
  showTimePop.value = false;
};
// 故障状态
const { supported: support, status: faultStatusValue } = useGetFunctionViewDetail('fault', FUNCTION_CODE.FAULT_STATUS);

// 是否为非豁免故障（故障且未豁免）
const isFaultAndNotExempt = computed(() => {
  return (
    support?.value &&
    faultStatusValue?.value === '1' &&
    store.state.deviceStatus?.[STATE_CODE.FAULT_EXEMPT_STATUS] !== '1'
  );
});

// 设备定时状态信息
const timerInfo = computed(() => store.getters.timerInfo);
onBeforeUnmount(() => {
  clearInfoTimer();
});
// 云定时
const cloudTimer = useDeviceFunctionView(FUNCTION_CODE.CLIOUND_TIEMR);
// 设备定时
const powerTimer = useDeviceFunctionView(FUNCTION_CODE.POWER_TIMER_RT);
// 是否时云定时
const isCloudTimer = computed(() => cloudTimer.support !== false);
// 是否时设备时
const isPowerTimer = computed(() => powerTimer.support !== false);
// 是否不是云定时和设备定时
const isNotTiming = computed(() => ![isCloudTimer.value, isPowerTimer.value].some((item) => item));

const freshairsystemReq = async () => {
  return false;
};

const aiGoodAirPowerOnTimer = null;
// 关闭、开启缓存设置好空气管家为关闭，防止设备上报不及时造成状态跳变
const onSuccess = () => {
  clearTimeout(aiGoodAirPowerOnTimer);
  store.commit('setAiGoodAirPowerOn', false);
};
// 开机成功
const powerOnSuccess = () => {
  onSuccess();
};
// 关机成功
const powerOffSuccess = () => {
  onSuccess();
};
// 干燥运转设备状态，1-运行中
const { status: dryOpStateStatus } = useGetFunctionViewDetail(STATE_CODE.DRYOPSTATE, FUNCTION_CODE.DRYOPSTATE);
/**
 * 干燥运转运行中时，弹窗确认是否终止
 * @returns {Promise<boolean>} true-继续下发开关机指令，false-取消
 */
const confirmStopDryOp = () => {
  if (dryOpStateStatus?.value !== '1') {
    return Promise.resolve(true);
  }
  return JHKDialogCmd.confirm({
    message: '干燥运转运行中，确定是否终止？',
    brandTheme: 'york',
  })
    .then(() => true)
    .catch(() => false);
};
const switchPowerOnOffClick = (powerOnOff, powerOnOption, powerOffOption, changeStatusThro) => {
  return async (params) => {
    const paramsList = params?.flagMutex ? ['', params] : [];
    // 如果离线，无法控制
    if (checkOnlineOff()) {
      JHKToast({ brandTheme: 'york', message: OFF_LINE_TEXT });
      return false;
    }
    if (isWaterAntiFreezeAndUncontrollablel()) {
      return false;
    }
    paramsList[1] = {
      ...(paramsList[1] || {}),
      onSuccess,
    };
    // 如果当前状态为开机，即使故障，也能正常关机
    if (powerOnOff.value === powerOnOption.value.value) {
      paramsList[1].onSuccess = powerOffSuccess;
      const res = await freshairsystemReq();
      // 烘房除醛开启，新风机，阶段1，直接关闭
      paramsList[1] = res ? { flagMutex: true, onSuccess: powerOffSuccess } : paramsList[1];
      // 干燥运转运行中，确认终止后才下发关机指令
      if (!(await confirmStopDryOp())) {
        return false;
      }
      // 1.0.2.4版本修复关机状态
      // store.commit('setDeviceStatusItem', { code: 'powerStatus', value: powerOffOption.value.value });
      changeStatusThro(powerOffOption.value.value, ...paramsList);
    } else {
      // 如果当前为关机，故障状态下不支持开机操作（豁免状态除外）
      if (isFaultAndNotExempt.value) {
        JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
        return false;
      }
      paramsList[1].onSuccess = powerOnSuccess;
      // 干燥运转运行中，确认终止后才下发开机指令
      if (!(await confirmStopDryOp())) {
        return false;
      }
      changeStatusThro(powerOnOption.value.value, ...paramsList);
    }
    // clickEventLog(REPORT_LOG_CLICK_EVENT.POWER_ONOFF);
    // 设备定时时, 开关机取消设备定时预留状态
    isPowerTimer.value && setPreTimerInfo({});
  };
};
// 是否支持生活热水
const isSupportHotWater = computed(() => !!store.getters?.workModeInfo?.workModeType?.[MODECODES.HOTWATER]);
// 生活热水模式对应的value值
const hotWaterModeValue = computed(() => store.getters?.workModeInfo?.workModeType?.[MODECODES.HOTWATER]?.value);
// 设备定时 + 支持生活热水时，监听模式切换清空预设值(与设备保持一致)
watch(
  () => store.state.deviceStatus?.workMode,
  (newVal, oldVal) => {
    if (!isSupportHotWater.value || !isPowerTimer.value) {
      return;
    }
    const isOldHotWater = +oldVal === +hotWaterModeValue.value;
    const isNewHotWater = +newVal === +hotWaterModeValue.value;
    // 模式从生活热水->其他 或 从其他->生活热水，清空预设值
    if (isOldHotWater !== isNewHotWater) {
      setPreTimerInfo({});
    }
  },
);

// 开关功能
function useOnOff() {
  const { powerStatus: fv } = useDeviceFunctionView(FUNCTION_CODE.POWER_CONTROL);
  if (fv && fv.support !== false) {
    const {
      state: { status: powerOnOff, truthyOption: powerOnOption, falsyOption: powerOffOption },
      actions: { changeStatusThro },
    } = fv;

    const powerOnOffContext = computed(() => {
      if (powerOnOff?.value === powerOnOption?.value?.value) {
        return {
          icon: ICON_POWER_ACTIVE,
          active: true,
          buttonText: '关机',
          statusText: '已开机',
          class: '',
        };
      }
      return {
        icon: ICON_POWER_OFF,
        active: false,
        buttonText: '开机',
        statusText: '已关机',
        class: '',
      };
    });

    return {
      powerOnOffContext,
      // 单独提出，降低复杂度
      switchPowerOnOff: switchPowerOnOffClick(powerOnOff, powerOnOption, powerOffOption, changeStatusThro),
    };
  }
  return null;
}
const onOff = useOnOff();
const { powerOnOffContext, switchPowerOnOff } = onOff || {};
// 开关机以及故障样式判断
const changePowerStyle = computed(() => {
  if (
    store.state.deviceStatus.onlineStatus !== '1' ||
    // 关机状态且有故障（豁免状态除外）
    (store.state.deviceStatus.powerStatus === '0' && isFaultAndNotExempt.value)
  ) {
    return { opacity: 0.4 };
  }
  return { opacity: 1 };
});
const timerLabels = {
  ON: '开空调',
  OFF: '关空调',
  OFF_TEXT: '关机',
  ON_TEXT: '开机',
  TOMORROW: '明天',
};
let getDetail = null;
const getDetailInfo = () => {
  getDetail && getDetail();
};
const {
  timeText: TIME_TEXT,
  unitText,
  isHotWaterActive,
  isSupportDomesticHotWater,
} = useWaterTimer({
  timerLabels: { ...timerLabels },
  needWatchRefresh: true,
  getDetailInfo,
});
const isHotWaterActiveValue = computed(() => {
  return isHotWaterActive.value && isSupportDomesticHotWater.value;
});
const timerCycleDetail = computed(() => {
  if (!powerStatus.value || isHotWaterActiveValue.value) {
    if (Object.keys(store.state.timedContent.onTimed).length !== 0) {
      return store.state.timedContent.onTimed?.timerCycleDetail?.[0]?.timePoint;
    }
    return '';
  } else {
    if (Object.keys(store.state.timedContent.offTimed).length !== 0) {
      return store.state.timedContent.offTimed?.timerCycleDetail?.[0]?.timePoint;
    } else {
      return '';
    }
  }
});

// 定时开关机功能
const powerTimingContext = computed(() => {
  // 直接返回默认按钮内容，避免等待接口导致按钮延迟显示
  if (!offTextTime.value) {
    return {
      icon: ICON_TIMING,
      active: false,
      buttonText: '定时',
    };
  } else {
    return {
      icon: ICON_TIMING_ACTIVE,
      active: true,
      buttonText: '定时',
    };
  }
});

const getCloudTimersRecent = async () => {
  try {
    const params = {
      taskType: powerStatus.value ? 2 : 1, //1,获取开机云定时 2.获取关机云定时  ，传空则默认为1
    };
    // 不是云定时，不走接口
    if (!isCloudTimer.value) {
      return;
    }

    // 查询全量云定时列表，在前端筛选最近一条（getLast 接口不支持超过24小时的定时）
    const res = await getCloudTimersList();
    const payload = res?.data?.payload;
    if (payload?.status === 'SUCCESS') {
      const cloudTimer = findRecentCloudTimer(payload.cloudTimers, params.taskType);
      store.commit('setTimedContent', {
        taskType: params.taskType,
        timedContent: cloudTimer,
      });
      formatVal.value = getTimerDayText(cloudTimer);
    }
  } catch (error) {
    console.log(error);
  }
};

const powerStatusText = computed(() => {
  if (TIME_TEXT.ON !== timerLabels.ON) {
    return unitText.value;
  }
  return powerStatus.value ? timerLabels.OFF_TEXT : timerLabels.ON_TEXT;
});

// 下方watch监听powerStatus.value处已经添加初始化
// getCloudTimersRecent();
getDetail = getCloudTimersRecent;
const offTextTime = computed(() => {
  // 设备定时
  if (isPowerTimer.value) {
    const remainTime = +timerInfo?.value?.remainTime;
    // timerAction  0:定时关, 1:定时开
    // 是关机状态、开机定时，开机状态、关机定时，有剩余时间
    if (OPERATE_TIMER[powerStatusValue?.value] === timerInfo?.value?.timerAction && remainTime) {
      return `${remainTime}小时后${powerStatusText.value}`;
    }
  }
  // 不是云定时、无设备定时
  if (!isCloudTimer.value) {
    return '';
  }
  if (timerCycleDetail.value) {
    return ` ${formatVal.value}${timerCycleDetail.value}${
      // powerStatus.value ? TIME_TEXT.OFF : TIME_TEXT.ON
      unitText.value
    }`;
  }
  return '';
});
// 定时器Class
const timingClass = computed(() => {
  return {
    'power-status-timing': offTextTime.value,
    'power-status-timing-cloud': cloudTimer?.support !== false,
    'power-status-timing-power': powerTimer?.support !== false,
  };
});
// 防抖
const getTimed = $LoDebounce(getCloudTimersRecent, 500, {
  leading: true,
  trailing: true,
});
watch(
  () => powerStatus.value,
  (value) => {
    // 此处加锁是为了解决频繁开关机闪烁bug,首次监听到开关机变化不走防抖，之后才走防抖。
    // isHotWaterActiveValue解决同一位置开启关闭抖动
    if (!click.value || isHotWaterActiveValue.value) {
      getCloudTimersRecent();
      click.value = true;
      return;
    }

    if (click.value) {
      store.commit('setTimedContent', { taskType: -1 });
      console.log('getCloudTimersRecent', value);
      getTimed();
    }
  },
  { immediate: true },
);
watch(
  () => store.state.timedInfo,
  (value) => {
    console.log('getCloudTimersRecent', value);
    getCloudTimersRecent();
  },
  { deep: true },
);

const handleTiming = $LoThrottle(() => {
  const v = '定时';
  if (store.getters.isNetDisconnected) {
    JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络后重试' });
    return false;
  }
  if (checkOnlineOff() || checkDefault() || isWaterAntiFreezeAndUncontrollablel()) {
    return false;
  }
  if (isFaultAndNotExempt.value) {
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    return false;
  }
  if (checkClean(v)) {
    return false;
  }
  if (checkFloorDrying(v) || checkHotSterilize(v)) {
    return false;
  }

  // clickEventLog(REPORT_LOG_CLICK_EVENT.TIMING);
  // 取消开关机的预定时信息
  if (store.state.preTimerInfo && !Object.keys(store.state.preTimerInfo)) {
    setPreTimerInfoValue(null);
  }
  showTimePop.value = true;
});
// 故障和离线关闭弹层
watch([() => store.getters.onlineStatus, () => store.getters.defaultStatus], ([newOnline, newFailt]) => {
  if (!newOnline || newFailt) {
    showTimePop.value = false;
  }
});
</script>

<style lang="less" scoped>
// 布局尺寸对齐 air-conditioner 项目 BottomControlBar + PowerStatusColumn
.power-status-column-placeholer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  box-sizing: border-box;
  background: url('@/assets/images/common/bg_bottom.png') center / 100% 100% no-repeat;
  backdrop-filter: blur(30.68px);
  // 上 20px、左右 11px，底部高度由安全距离占位撑起
  padding: 20px 11px 0;
  z-index: 100;
  border-radius: 30px 30px 0 0;
  border: 0.5px solid;
}

.power-status-column {
  width: 100%;
  box-sizing: border-box;
}

.time-group-pop {
  height: 0;
  overflow: hidden;
}

.full-buttons {
  display: flex;
  justify-content: space-between;
}

// 按钮容器：64x66，内部 51x51 按钮顶部对齐（与 air-conditioner 一致）
.button-box {
  display: flex;
  flex-direction: column;
  align-items: center;

  &-content {
    position: relative;
    width: 64px;
    height: 66px;
    display: flex;
    justify-content: center;
  }
}

.power-status-button {
  background: transparent;
  border: none;
  width: 51px;
  height: 51px;
  border-radius: 0;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-family: @PingFangSC-Regular;
  letter-spacing: 0;
  font-weight: 500;
  padding: 0;

  &.active {
    background: transparent;
    color: #ffffff;
  }

  &-icon {
    width: 51px;
    height: 51px;
    display: block;
  }

  // 选中态：渐变底色外层 + 27px 图标
  &.power-status-button-selected {
    width: 51px;
    height: 51px;
    opacity: 1;
    background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
    box-sizing: border-box;
    border: 0.5px solid rgba(255, 255, 255, 0.2815);
    box-shadow: 0px 8px 12px -5px rgba(240, 180, 100, 0.3), inset 0px 4px 8px 0px rgba(255, 255, 255, 0.5);
    border-radius: 50%;
  }

  &-icon.power-status-button-icon-selected {
    width: 27px;
    height: 27px;
  }
}

// 文案：上拉 9px、12px 字号、16.5px 行高（与 air-conditioner 一致）
.power-status-button-onoff-text {
  margin-top: -9px;
  font-family: @PingFangSC-Regular;
  font-size: 12px;
  color: #ffffff;
  letter-spacing: 0;
  text-align: center;
  font-weight: 500;
  line-height: 16.5px;
}

// 首尾按钮与两侧间距 42px（与 air-conditioner 一致）
.add-margin:first-child {
  margin-left: 42px;
}

.add-margin:last-child {
  margin-right: 42px;
}

// 只有开关机，无定时时，开关机占据全部空间
.power-status-button-only-onoff {
  width: 100%;
}

// 底部安全距离：安卓 8px；iOS 8px + (安全区域高度 - 10px)（与 air-conditioner 一致）
.button-android-ios-safe-bottom {
  background: none;
  width: 100%;
  flex: none;
  padding-top: 8px;
  box-sizing: content-box;
  height: calc(constant(safe-area-inset-bottom) - 10px);
  height: calc(env(safe-area-inset-bottom) - 10px);
}
</style>
