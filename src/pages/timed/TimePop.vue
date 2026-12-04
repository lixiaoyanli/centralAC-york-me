<template>
  <div class="timed-list-page" id="timed_list_page">
    <!-- 快捷定时选择时间 -->
    <TimePicker
      v-if="showTimeSelect"
      :show-picker="showTimeSelect"
      :title="title"
      @onCancel="clickClose"
      @onConfirm="confirms"
      :columns="data.columns"
      :firstTitle="data.timePoint"
      :visible-item-count="5"
      @onChange="onTimeChange"
    />
  </div>
</template>

<script setup>
import { throttle as $LoThrottle } from 'lodash-es';
import TimePicker from '@/pages/timed/BasePicker.vue';
import { FUNCTIONCPDE } from './component/commonData.js';
import { reactive, computed, watch, nextTick, onBeforeUnmount } from 'vue';
import { controlCurrentDevice } from '@/utils/Device/control';
import {
  TIMER_ERROR_MESSAGE,
  GE_TIME_LIST,
  DEFAULT_QUICK_TIME_ITEM,
  CODE_TYPE,
  TIMING_SETTINGS_INIT,
  OPERATE_MESSAGE,
  TIMER_COMMAND,
  setPreTimerInfo,
  clearInfoTimer,
} from './utils/time';
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import { FUNCTION_CODE, STATE_CODE, COMMAND } from '@/constants/functionCode';
import dayjs from 'dayjs';
import { JHKToast } from '@/components/jhkui';
import { useStore } from '@/hooks/vueApi.js';
import { getCloudTimersList, cloudTimersDelete, cloudTimersAdd, cloudTimersUpdate } from '@/api/timed.js';
import { cloneDeep } from '@/utils/tool';
import { useWaterTimer } from './useWaterTimer';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';

const props = defineProps({
  showTimeSelect: {
    type: Boolean,
    default: false,
  },
  // 是否是云定时
  isCloudTimer: {
    type: Boolean,
    default: true,
  },
  offTextTime: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['clickPop']);
const store = useStore();
// 设备定时
const powerTimer = useDeviceFunctionView(FUNCTION_CODE.POWER_TIMER_RT);
const data = reactive({
  //云定时列表
  quickTimedList: [],
  // 快捷定时选择时间弹出层--时间
  timePoint: '请选择',
  timedObj: {},
  // 定时card的id
  cloudTimerId: '',
  editInfo: {},
  commands: [],
  columns: [],
  // 指令文案
  actionStr: '',
  // 要更新的数据
  updateDataObj: {},
  popKey: '',
  // 步长
  step: TIMING_SETTINGS_INIT.step,
  // 最大和最小范围
  range: TIMING_SETTINGS_INIT.range,
});
const clickClose = () => {
  emit('clickPop');
};

onBeforeUnmount(() => clearInfoTimer());
// 开关机状态
const powerStatusValue = computed(() => store.state.deviceStatus?.powerStatus);
// 开关机状态判断确认弹窗标题
const powerStatus = computed(() => {
  // 空调的开关机状态，当前是开机状态显示定时关机，当前是关机状态显示定时开机
  const serviceOnOff = powerStatusValue.value === '1' ? '0' : '1';
  return serviceOnOff;
});
// 是否支持地暖开关（功能视图中存在地暖开关功能）
const isSupportFloorHeatSwitch = !!findFunctionView(
  store.state.deviceFunctions,
  FUNCTION_CODE.UNDERFLOOR_HEAT_POWER_STATUS,
);
// 水热中心-地暖是否开启：开机且(地暖模式或地暖+生活热水模式)
const isFloorHeatingOn = computed(() => {
  return store.getters.isModeUnderHotWaterOpenText;
});
// 水热中心-地暖定时目标值：地暖关→开'1'，地暖开→关'0'
const floorHeatTimerValue = computed(() => (isFloorHeatingOn.value ? '0' : '1'));
const { isSupportDomesticHotWater } = useWaterTimer();

const title = computed(() => {
  if (isSupportDomesticHotWater.value) {
    return isFloorHeatingOn.value ? '地暖定时关机' : '地暖定时开机';
  }
  return powerStatusValue.value === '1' ? '定时关机' : '定时开机';
});
const powerTimerExecute = async (command) => {
  // 取消定时
  if (command === TIMER_COMMAND.CANCEL_TIMER) {
    const action = [
      {
        command,
        params: {},
      },
    ];
    const result = await controlCurrentDevice(action);
    if (result) {
      JHKToast({ brandTheme: 'york', message: OPERATE_MESSAGE.cancelSuccess });
      // 设置一个空对象，防止定时状态没及时返回
      setPreTimerInfo({});
      clickClose();
    }
    return;
  }
  // command=TIMER_COMMAND.TIMER_ONOFF:设备定时
  const selectedTime = data?.timePoint?.split(TIMING_SETTINGS_INIT.timeUnit)?.[0];
  const action = [
    {
      command: TIMER_COMMAND.TIMER_ONOFF,
      params: {
        [CODE_TYPE.action]: { value: isSupportFloorHeatSwitch ? floorHeatTimerValue.value : powerStatus.value },
        [CODE_TYPE.relativeTime]: { value: selectedTime },
      },
    },
  ];
  const result = await controlCurrentDevice(action);
  if (result) {
    JHKToast({ brandTheme: 'york', message: OPERATE_MESSAGE.success });
    // timerAction  0:定时关, 1:定时开
    setPreTimerInfo({
      timerAction: isSupportFloorHeatSwitch ? floorHeatTimerValue.value : powerStatus.value,
      remainTime: selectedTime,
    });
    clickClose();
  }
};
// 检查网络状态, 如果不是网络问题，提示原有错误提示
const showNetworkErrorMessage = (message) => {
  if (store.getters.isNetDisconnected) {
    JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络后重试' });
  } else if (message) {
    JHKToast({ brandTheme: 'york', message });
  }
};
// 拦截取消定时和添加定时
const useCheckNetAndOperation = (fn, command) => {
  return (...args) => {
    // 设备定时，拦截取消定时和添加定时，走原生接口
    if (!props.isCloudTimer && command) {
      // 定时和取消定时
      return powerTimerExecute(command);
    }
    // 云定时
    return fn(...args);
  };
};
// 快捷定时选择时间
const SelectTime = (timedObj) => {
  nextTick(() => {
    data.cloudTimerId = timedObj.cloudTimerId;
    // 定时存在信息存在，并且按钮展示定时
    if (data.quickTimedList[0]?.timerCycleDetail[0]?.timePoint && props.offTextTime) {
      data.timePoint = '取消定时';
    } else {
      data.timePoint = '请选择';
    }

    data.columns = getColumns();
  });
};
// 原先逻辑(无改动) ：存在快捷定时时，添加一条数据
const setQuickTimedList = (timedList = []) => {
  timedList.forEach((item) => {
    if (item.timerWay === 2) {
      // 快捷定时
      data.quickTimedList = [item];
      data.timedObj = item;
      SelectTime(data.timedObj);
    }
  });
  if (data.quickTimedList.length === 0) {
    // 不存在快捷定时时，添加一条数据
    data.quickTimedList = [DEFAULT_QUICK_TIME_ITEM];
    data.timedObj = data.quickTimedList[0];
    SelectTime(data.timedObj);
  }
};
// 获取云定时列表
const getTimersList = useCheckNetAndOperation(async () => {
  const res = await getCloudTimersList();
  data.quickTimedList = [];
  if (res?.data?.payload?.status === 'SUCCESS') {
    setQuickTimedList(res?.data?.payload?.cloudTimers);
  } else {
    showNetworkErrorMessage();
  }
});

// 获取定时设置：时间步长和范围
const getTimingSettings = () => {
  const timingSettingsInfo = powerTimer?.functionView?.attributes?.find((item) => item.code === CODE_TYPE.relativeTime);
  const step = +timingSettingsInfo?.step || TIMING_SETTINGS_INIT.step;
  const range = timingSettingsInfo.value?.replace(/[\[\]]/g, '')?.split(',');
  return {
    step,
    range: {
      // 防止范围不存在
      min: +range[0] || TIMING_SETTINGS_INIT.range.min,
      max: +range[1] || TIMING_SETTINGS_INIT.range.max,
    },
  };
};

const getPowerTimerList = () => {
  const { step, range } = getTimingSettings();
  data.step = step;
  data.range = range;
  const quickTimed = cloneDeep(DEFAULT_QUICK_TIME_ITEM);
  const remainTimerValue = +store.getters?.timerInfo?.remainTime;
  const timerActionValue = store.getters?.timerInfo?.timerAction;
  // timerAction  0:定时关, 1:定时开
  if (powerStatus.value === timerActionValue) {
    // 是否时已经定时判断，是否根据timePoint来判断是否是选中"取消定时",与原逻辑保持一直
    quickTimed.timerCycleDetail[0].timePoint = remainTimerValue;
    quickTimed.cloudTimerId = remainTimerValue;
  }
  setQuickTimedList([quickTimed]);
};
const getTimerListInit = () => {
  // 云定时
  if (props.isCloudTimer) {
    getTimersList();
    return;
  }
  // 设备定时
  getPowerTimerList();
};
watch(
  () => props.showTimeSelect,
  (val) => {
    // 时间弹窗展示的时候，展示数据，防止定时结束后，再次定时时没有获取最新数据
    if (val) {
      getTimerListInit();
    }
  },
);
// 时间选择器列表
const listMapping = { 请选择: 0, 取消定时: 0 };
const getColumns = () => {
  let list = ['请选择'];
  if (data.quickTimedList[0]?.timerCycleDetail[0]?.timePoint && props.offTextTime) {
    list = ['取消定时'];
  }
  for (let i = data.range.min; i <= data.range.max;) {
    const key = i + TIMING_SETTINGS_INIT.timeUnit;
    list.push(key);
    listMapping[key] = i * 1000 * 60 * 60;
    if (i >= 10) {
      /**
       * 分两个阶段：
       * 0.5~10 步长0.5
       * 10~72 步长1
       * 如果step>1,则按照step增加
       *
       */
      const nextStep = data.step >= 1 ? data.step : 1;
      i += nextStep;
    } else {
      i += data.step;
    }
  }
  return list;
};
watch(
  () => props.offTextTime,
  () => {
    data.columns = getColumns();
  },
  { immediate: true },
);
// 选择时间
const onTimeChange = (value, index) => {
  console.log('选择事件', index);
  data.timePoint = value;
};
// 监听云定时列表变化
watch(
  () => data.quickTimedList,
  (value) => {
    store.commit('setTimedInfo', value);
  },
  { deep: true },
);
// 删除
const clickDeleteBtn = useCheckNetAndOperation(async (timedObj) => {
  const cloudTimerIds = [timedObj.cloudTimerId];
  const res = await cloudTimersDelete(cloudTimerIds);
  if (res?.data?.payload?.status === 'SUCCESS') {
    JHKToast({ brandTheme: 'york', message: OPERATE_MESSAGE.cancelSuccess });
    emit('clickPop');
    getTimersList();
    store.commit('setTimedContent', { taskType: -1 });
  } else {
    if (res?.data?.payload?.errorCode === 'dataNotFound') {
      JHKToast({ brandTheme: 'york', message: OPERATE_MESSAGE.cancelError });
      getTimersList();
      return;
    }
    showNetworkErrorMessage('系统繁忙，请重试');
  }
}, TIMER_COMMAND.CANCEL_TIMER);

// 选择时间点击确认
const confirms = $LoThrottle(
  useCheckNetAndOperation(() => {
    if (data.timePoint === '请选择' || data.timePoint === '取消定时') {
      // 关闭定时
      if (data.cloudTimerId) {
        clickDeleteBtn({ cloudTimerId: data.cloudTimerId });
      } else {
        emit('clickPop');
      }
    } else {
      // 开启一次性定时
      const time = dayjs(listMapping[data.timePoint] + new Date().getTime()).format('YYYY-MM-DD HH:mm');
      const payload = {
        timerWay: 2, //快捷定时
        timerCycle: 1, //一次性定时
        timerCycleDays: time.split(' ')[0], //一次性定时的时间
        timerCycleDetail: [
          {
            seqNumber: 0,
            timePoint: time.split(' ')[1], //执行时间点
            actions: [
              {
                index: 0,
                command: isSupportFloorHeatSwitch ? COMMAND.UNDERFLOOR_HEAT_POWER_STATUS : FUNCTIONCPDE.POWER,
                params: isSupportFloorHeatSwitch
                  ? {
                    [STATE_CODE.UNDERFLOOR_HEAT_POWER_STATUS]: {
                      value: floorHeatTimerValue.value,
                    },
                  }
                  : {
                    onAndOff: {
                      value: powerStatus.value,
                    },
                  },
              },
            ],
          },
        ],
      };
      // 云定时，并且已有定时
      if (data.cloudTimerId && props.isCloudTimer) {
        // 更新云定时
        updateTimers(payload);
      } else {
        // 新增云定时  设备定时
        addTimers(payload);
      }
    }
  }),
  1500,
);
// 新增云定时
const addTimers = useCheckNetAndOperation(async (payload) => {
  const res = await cloudTimersAdd(payload);
  if (res?.data?.payload?.status === 'SUCCESS') {
    JHKToast({ brandTheme: 'york', message: OPERATE_MESSAGE.success });
    emit('clickPop');
    getTimersList();
  } else {
    const errorCode = res.data?.payload?.errorCode;
    showErrorInfo(errorCode);
    emit('clickPop');
  }
}, TIMER_COMMAND.TIMER_ONOFF);
// 更新云定时
const updateTimers = async (payload) => {
  payload.cloudTimerId = data.cloudTimerId;

  const res = await cloudTimersUpdate(payload);
  if (res?.data?.payload?.status === 'SUCCESS') {
    JHKToast({ brandTheme: 'york', message: OPERATE_MESSAGE.success });
    emit('clickPop');
    getTimersList();
  } else {
    const errorCode = res.data?.payload?.errorCode;
    showErrorInfo(errorCode);
    emit('clickPop');
  }
};
// 错误提示
const showErrorInfo = (errorCode) => {
  showNetworkErrorMessage(TIMER_ERROR_MESSAGE?.[errorCode] || TIMER_ERROR_MESSAGE.default);
  if (GE_TIME_LIST.includes(errorCode)) {
    getTimersList();
  }
};
</script>

<style lang="less" scoped>
.timed-list-page {
  height: 100%;
  background-color: #f7f6f8;
}
</style>
