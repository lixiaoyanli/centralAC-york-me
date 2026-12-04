<template>
  <div
    class="device-status"
    :class="{
      'device-status-offline': !isOnline,
    }"
  >
    <div v-if="isOnline" :class="['deviceContent']">
      <!-- 顶部：设备状态文字 -->
      <div class="device-info-row">
        <!-- 左侧：设备状态文字 -->
        <div class="device-status-left">
          <!-- 开机状态 -->
          <div v-if="powerStatus" class="online-swiper font-bold">
            <template v-if="aldehydeInfo.isShow">
              <div class="aldehyde-info">
                <span class="onText">{{ aldehydeInfo?.text }}</span>
                <div
                  class="on-control"
                  @click="dryingRoomOnOff({ running })"
                  v-if="aldehydeInfo.btn"
                  v-offlineIntercept="store.getters.defaultStatus"
                >
                  {{ aldehydeInfo.btn }}
                </div>
              </div>
            </template>
            <template v-else>
              <div v-if="aiStatusText">
                <div
                  v-for="(line, index) in parseStatusText(aiStatusText)"
                  :key="index"
                  :class="['off-text', line.type === 'running' ? 'running-text' : 'status-text']"
                >
                  <span>{{ line.text }}</span>
                </div>
              </div>
              <template v-else>
                <!-- 第一级：模式运行中 -->
                <div v-if="showModeText">
                  <div
                    v-for="(line, index) in parseStatusText(onMode)"
                    :key="index"
                    :class="['off-text', line.type === 'running' ? 'running-text' : 'status-text']"
                  >
                    <span>{{ line.text }}</span>
                  </div>
                </div>
                <!-- 附加功能运行中（自清洁/地板干燥/高温除菌，单行展示） -->
                <div v-if="onAddFunction" class="off-text status-text">
                  <span>{{ onAddFunction }}</span>
                </div>
                <!-- 兜底文案 -->
                <div v-if="!onAddFunction && !showModeText">
                  <div class="off-text status-text">
                    <span>已开机</span>
                  </div>
                </div>
                <!-- 第二级：XX运行中（最多2个，同一行拼接） -->
                <div v-if="secondLevelText" class="off-text running-text">
                  <span>{{ secondLevelText }}</span>
                </div>
              </template>
            </template>
            <!-- 第三级：室内温度和湿度 -->
            <div v-if="showRoomTempHumidityText" class="room-temp-text">{{ roomTempHumidityText }}</div>
          </div>
          <!-- 关机状态 -->
          <div v-if="!powerStatus">
            <div class="online">
              <!-- 第一级：关机态优先显示运行中的附加功能/人感，否则已关机 -->
              <div class="text-bold font-bold status-text">
                <span>{{ powerOffStatusText }}</span>
              </div>
              <!-- 第二级：预热/防冻结等运行中 -->
              <div v-if="secondLevelText" class="off-text running-text">
                <span>{{ secondLevelText }}</span>
              </div>
              <!-- 第三级：室内温度和湿度 -->
              <div v-if="showRoomTempHumidityText" class="room-temp-text">{{ roomTempHumidityText }}</div>
            </div>
          </div>
          <!-- 设定温度（条件显示） -->
          <div
            v-if="showSetTemperature"
            class="set-temperature"
            :class="{ 'water-temp-controller': isWaterTempController() }"
          >
            <div>{{ setTemperatureText }}</div>
            <div class="set-temperature-unit">℃</div>
          </div>
        </div>
      </div>

      <!-- 底部：空气质量网格 -->
      <AirQuality ref="airQualityRef" />
    </div>
    <!-- 离线状态 -->
    <div v-else class="deviceContent">
      <div class="device-info-row">
        <div class="device-status-left">
          <div class="off-bold font-bold">已离线</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { computed, ref } from 'vue';
import { FUNCTION_CODE, STATE_CODE, MODEVALUES, MODECODES } from '@/constants/functionCode';
import { DEVICE_STATUS, MAX_DEVICE_STATUS, SENSOR_TEXT, isValidNumberValue } from './utils/status';
import { useStore } from '@/hooks/vueApi.js';
import vOfflineIntercept from '@/directives/offlineIntercept.js';
import useDeviceColumnsView from '@/hooks/useDeviceColumnsView';
import { useWorkModeOperate } from '@/hooks/useWorkModeOperate';
import _global from '@/utils/global';
import { CATEGORY_CODE, isCentralController, isWaterModule, isWaterTempController } from '@/constants/commonConstants';
import AirQuality from './AirQuality.vue';

const { bottomColumns } = useDeviceColumnsView() || {};
const store = useStore();
const categoryCode = _global.data.query?.categoryCode;

// 空气质量组件引用
const airQualityRef = ref(null);

// 在离线状态
const {
  onlineStatus: {
    state: { truthy: onlineStatus },
  },
} = useDeviceFunctionView(FUNCTION_CODE.ONLINE);
const isOnline = computed(() => {
  return onlineStatus?.value == '1';
});
// 开关机状态
const { status: powerStatusValue } = useGetFunctionViewDetail(STATE_CODE.POWER_CONTROL, FUNCTION_CODE.POWER_CONTROL);
const powerStatus = computed(() => {
  return powerStatusValue?.value === '1';
});

const modeColumns = computed(() => {
  // 模式
  return (
    bottomColumns?.find((item) => {
      return item?.tiles?.[0]?.actionInfo?.modelCombFunction?.[0]?.function.includes(FUNCTION_CODE.MODES);
    })?.tiles || []
  );
});

// 模式状态
const {
  supported: workModeSupported,
  status: workModeControlValue,
  currentOption: workModeOptionsInfo,
} = useGetFunctionViewDetail(STATE_CODE.MODES, FUNCTION_CODE.MODES);
const {
  supported: workModeReadOnlySupported,
  status: workModeReadOnlyValue,
  currentOption: workModeReadOnlyInfo,
} = useGetFunctionViewDetail(STATE_CODE.MODES, FUNCTION_CODE.MODES_READONLY);

const getOptions = (item = {}) => {
  const name =
    modeColumns.value?.find((ele) => ele.actionInfo.modelCombFunction[0].subFunction == item.code)?.showInfo?.title ||
    item.name;
  return { ...item, name };
};
const workModeOptions = computed(() => {
  if (workModeSupported?.value && workModeControlValue?.value) {
    return getOptions(workModeOptionsInfo?.value);
  } else if (workModeReadOnlySupported?.value && workModeReadOnlyValue?.value) {
    return getOptions(workModeReadOnlyInfo?.value);
  }
  return null;
});

const { status: senseState } = useGetFunctionViewDetail(STATE_CODE.SENSESTATE, FUNCTION_CODE.SENSESTATE);

// 人感
const humanPresenceText = computed(() => {
  const humanPresenceState = senseState?.value;
  return SENSOR_TEXT[humanPresenceState] || '';
});

// 自清洁状态（状态展示读 ClearStatus，开关和下发仍使用 ClearSwitch）
const { status: clearStatus } = useGetFunctionViewDetail(STATE_CODE.CLEARSTATUS, FUNCTION_CODE.CLEARSTATUS);
// 地板干燥
const { status: floorDryingSwitch } = useGetFunctionViewDetail(
  STATE_CODE.FLOORDRYINGSWITCH,
  FUNCTION_CODE.FLOORDRYINGSWITCH,
);
// 高温除菌状态（状态展示读 HotSterilizeStatus，开关和下发仍使用 HotSterilizeSwitch）
const { status: hotSterilizeStatus } = useGetFunctionViewDetail(
  STATE_CODE.HOTSTERILIZESTATUS,
  FUNCTION_CODE.HOTSTERILIZESTATUS,
);

const FUNCTION_TITLE = {
  CLEANING: '自清洁运行中',
  CLEARBURIAL: '自清洁冷却中',
  FLOORDRYINGSWITCH: '地板干燥运行中',
  HOTSTERILIZESTATUS: '高温除菌运行中',
  HOTSTERILIZECOOLING: '高温除菌冷却中',
};
// 修改时要看functionText是要添加排除
const onAddFunction = computed(() => {
  // 自清洁
  if (clearStatus?.value === DEVICE_STATUS.CLEANING) {
    return FUNCTION_TITLE.CLEANING;
  } else if (DEVICE_STATUS.COOLING.indexOf(clearStatus?.value) !== -1) {
    return FUNCTION_TITLE.CLEARBURIAL;
  }
  // 地板干燥
  if (floorDryingSwitch?.value === DEVICE_STATUS.CLEANING) {
    return FUNCTION_TITLE.FLOORDRYINGSWITCH;
  }
  // 高温除菌
  if (hotSterilizeStatus?.value === DEVICE_STATUS.CLEANING) {
    return FUNCTION_TITLE.HOTSTERILIZESTATUS;
  } else if (DEVICE_STATUS.COOLING.indexOf(hotSterilizeStatus?.value) !== -1) {
    return FUNCTION_TITLE.HOTSTERILIZECOOLING;
  }
  return '';
});

// 关机态状态文字：优先显示运行中的附加功能/人感，否则显示已关机
const powerOffStatusText = computed(() => {
  return onAddFunction.value || humanPresenceText.value || '已关机';
});

// 防霉运转
const { status: mouldProofSwitchStatus } = useGetFunctionViewDetail(
  STATE_CODE.MOULDPROOFSWITCH,
  FUNCTION_CODE.MOULDPROOFSWITCH,
);
// 干燥运转
const { status: dryOpStateStatus } = useGetFunctionViewDetail(STATE_CODE.DRYOPSTATE, FUNCTION_CODE.DRYOPSTATE);
// 防冻结
const { status: antiFreezeSwitchStatus } = useGetFunctionViewDetail(
  STATE_CODE.ANTIFREEZESWITCH,
  FUNCTION_CODE.ANTIFREEZESWITCH,
);
// 除霜运转
const { status: defrostStatus } = useGetFunctionViewDetail(STATE_CODE.DEFROSTSTATE, FUNCTION_CODE.DEFROSTSTATE);
// 水箱辅热
const { status: heatSwitchStatus } = useGetFunctionViewDetail(
  STATE_CODE.WATERTANKHEATSTATUS,
  FUNCTION_CODE.WATERTANKHEATSTATUS,
);
// 辅热状态（普通辅热）
const { status: heatStateStatus } = useGetFunctionViewDetail(STATE_CODE.HEATSTATE, FUNCTION_CODE.HEATSTATE);
// 微正压
const { status: microPositivePressStatus } = useGetFunctionViewDetail(
  STATE_CODE.MICROPOSITIVEPRESS,
  FUNCTION_CODE.MICROPOSITIVEPRESS,
);
// 预热
const { status: preHeatStatus } = useGetFunctionViewDetail(STATE_CODE.PREHEATSTATUS, FUNCTION_CODE.PREHEATSTATUS);
// 集中控制
const { status: centralControllerStatus } = useGetFunctionViewDetail(
  STATE_CODE.CENTRALCONTROLLER,
  FUNCTION_CODE.CENTRALCONTROLLER,
);
// 防凝露
const { status: antiCondensation } = useGetFunctionViewDetail(
  STATE_CODE.ANTICONDENSATION,
  FUNCTION_CODE.ANTICONDENSATION,
);
// 寒冷地
const { status: coldAreaStatus } = useGetFunctionViewDetail(STATE_CODE.COLDGROUND, FUNCTION_CODE.COLDGROUND);
// 模式冲突
const { status: modeConflictStatus } = useGetFunctionViewDetail(
  STATE_CODE.MODECONFLICT,
  FUNCTION_CODE.MODECONFLICT,
);

const { humidifyingStatusText } = useWorkModeOperate();
const onMode = computed(() => {
  // 第一级按优先级只显示一个状态：人感 > 加湿中 > 模式
  if (humanPresenceText.value !== '') {
    return humanPresenceText.value;
  }
  // 智慧调湿模式下文案（加湿中）
  if (humidifyingStatusText.value) {
    return humidifyingStatusText.value;
  }
  if (workModeOptions?.value) {
    return workModeOptions?.value?.name + '运行中';
  }
  return '';
});

// 室内温度
const { status: realTemperatureStatus, supported: realTemperatureSupported } = useGetFunctionViewDetail(
  STATE_CODE.REAL_TEMPERATURE,
  FUNCTION_CODE.REAL_TEMPERATURE,
);

// 新风温度
const { status: freshAirTempStatus, supported: freshAirTempSupported } = useGetFunctionViewDetail(
  STATE_CODE.FRESHAIRTEMP,
  FUNCTION_CODE.FRESHAIRTEMP,
);

// 室内湿度（集控器接入的设备）
const { status: humidityStatus, supported: humiditySupported } = useGetFunctionViewDetail(
  STATE_CODE.Humidity,
  FUNCTION_CODE.Humidity,
);

// 水泵状态
const { status: waterPumpStatus } = useGetFunctionViewDetail(STATE_CODE.WATERPUMPSTATE, FUNCTION_CODE.WATERPUMPSTATE);
// 出水温度
const { status: waterOutTemperatureStatus, supported: waterOutTemperatureSupported } = useGetFunctionViewDetail(
  STATE_CODE.WATEROUTTEMPERATURE,
  FUNCTION_CODE.WATEROUTTEMPERATURE,
);
// 回水温度
const { status: backWaterTemperatureStatus, supported: backWaterTemperatureSupported } = useGetFunctionViewDetail(
  STATE_CODE.BACKWATERREALTEMPERATURE,
  FUNCTION_CODE.BACKWATERREALTEMPERATURE,
);
// 水箱温度
const { status: waterTankTemperatureStatus, supported: waterTankTemperatureSupported } = useGetFunctionViewDetail(
  STATE_CODE.DOMESTIC_HOT_WATER_TEMPERATURE,
  FUNCTION_CODE.DOMESTIC_HOT_WATER_TEMPERATURE,
);
// 当前是否为生活热水模式
const isHotWaterMode = computed(() => {
  const currentMode = workModeSupported?.value ? workModeControlValue?.value : workModeReadOnlyValue?.value;
  const hotWaterModeValue = store.getters?.workModeInfo?.workModeType?.[MODECODES.HOTWATER]?.value;
  if (currentMode === undefined || currentMode === null || hotWaterModeValue === undefined) {
    return false;
  }
  return +currentMode === +hotWaterModeValue;
});
// 是否展示水箱温度：支持水箱温度且当前为生活热水模式
const showWaterTankTemperature = computed(() => {
  return !!waterTankTemperatureSupported?.value && isHotWaterMode.value;
});

// 判断是否为集控器接入的设备
const isWireControllerConnected = computed(() => isCentralController());

const FRESH_AIR_TEMP_MODE_VALUES = [
  MODEVALUES.SavingPowerAndFreshAir,
  MODEVALUES.CoolFreshAir,
  MODEVALUES.WarmFreshAir,
];

// 支持新风温度时，仅在指定新风模式且开机时展示。
const showFreshAirTemperature = computed(() => {
  return (
    freshAirTempSupported?.value &&
    powerStatus.value &&
    FRESH_AIR_TEMP_MODE_VALUES.indexOf(workModeOptions.value?.value) !== -1
  );
});

const freshAirTemperatureText = computed(() => {
  const value = freshAirTempStatus?.value;
  return `新风温度:${isValidNumberValue(value) ? `${value}℃` : '--'}`;
});

// 判断是否显示空气质量部分
const showAirQuality = computed(() => {
  return airQualityRef.value?.showAirQuality || false;
});

// 第三级：室内温度和湿度
const showRoomTempHumidityText = computed(() => {
  // 支持新风温度时，不展示室内温湿度。
  if (freshAirTempSupported?.value) {
    return showFreshAirTemperature.value;
  }

  // 水模块设备：出水温度、回水温度和水箱温度
  if (isWaterModule()) {
    return (
      waterOutTemperatureSupported?.value ||
      backWaterTemperatureSupported?.value ||
      showWaterTankTemperature.value
    );
  }

  // 支持空气质量网格的设备不展示
  if (showAirQuality.value) {
    return false;
  }
  // 至少支持温度或湿度之一
  return realTemperatureSupported?.value || humiditySupported?.value;
});

const roomTempHumidityText = computed(() => {
  if (freshAirTempSupported?.value) {
    return freshAirTemperatureText.value;
  }

  // 水模块设备：显示出水温度、回水温度和水箱温度
  if (isWaterModule()) {
    const parts = [];
    const isPowerOff = !powerStatus.value;

    // 关机显示 --，开机显示实际值或 --
    const formatTemp = (value) => {
      if (isPowerOff) return '--';
      return isValidNumberValue(value) ? `${value}℃` : '--';
    };

    // 生活热水模式下展示水箱温度，此时不展示出水温度和回水温度
    if (showWaterTankTemperature.value) {
      return `水箱温度:${formatTemp(waterTankTemperatureStatus?.value)}`;
    }
    if (waterOutTemperatureSupported?.value) {
      parts.push(`出水温度:${formatTemp(waterOutTemperatureStatus?.value)}`);
    }
    if (backWaterTemperatureSupported?.value) {
      parts.push(`回水温度:${formatTemp(backWaterTemperatureStatus?.value)}`);
    }

    return parts.join('\n');
  }

  // 其他设备：显示室内温度和湿度
  const parts = [];
  // 集控器接入的设备关机时温度/湿度显示 --
  const isWireControllerPowerOff = isWireControllerConnected.value && !powerStatus.value;

  // 室内温度
  if (realTemperatureSupported?.value) {
    if (isWireControllerPowerOff) {
      parts.push('室内温度:--');
    } else {
      const value = realTemperatureStatus?.value;
      parts.push(`室内温度:${isValidNumberValue(value) ? `${value}℃` : '--'}`);
    }
  }

  // 室内湿度
  if (humiditySupported?.value) {
    if (isWireControllerPowerOff) {
      parts.push('室内湿度:--');
    } else {
      const value = humidityStatus?.value;
      parts.push(`室内湿度:${isValidNumberValue(value) ? `${value}%` : '--'}`);
    }
  }

  // 分行展示，避免超出状态区域。
  return parts.join('\n');
});

// 设定温度 - 线控器和多联机直接从 deviceStatus 获取
const setTemperatureValue = computed(() => {
  return store.state.deviceStatus?.setTemperature;
});

// 温度显示值（线控器和多联机显示设定温度）
const setTemperatureText = computed(() => {
  const value = setTemperatureValue.value;
  if (value !== undefined && value !== null && value !== '') {
    // 水温控制器显示整数，其他设备显示1位小数
    if (isWaterTempController()) {
      return Math.round(Number(value)).toString();
    }
    return Number(value).toFixed(1);
  }
  return '';
});

// 是否显示设定温度（线控器 + 开机 + 在线 + 有温度值，水温控制器也显示）
const showSetTemperature = computed(() => {
  // 彩屏线控器在节能新风模式下不显示设定温度
  const isEnergySavingMode =
    categoryCode === CATEGORY_CODE.MULTIACWIRECONTROLLER &&
    store.state.deviceStatus?.workMode === MODEVALUES.SavingPowerAndFreshAir;

  return (
    (categoryCode === CATEGORY_CODE.VRVWIFIWIRECONTROLLER ||
      categoryCode === CATEGORY_CODE.MULTIACWIRECONTROLLER ||
      isWaterTempController()) &&
    isOnline.value &&
    powerStatus.value &&
    setTemperatureText.value &&
    !isEnergySavingMode
  );
});

// 第二级状态（优先级：模式冲突>集中控制>辅热>除霜运转>预热>防冻结>防霉运转>干燥运转>防凝露>寒冷地>微正压，最多展示2个）
const secondLevelList = computed(() => {
  // 水模块设备：辅热 > 水泵 > 除霜
  const modeList = [
    // noRunningSuffix：该状态不是运行状态，仅有这类状态时不拼接「运行中」
    { value: modeConflictStatus?.value, label: '模式冲突', noRunningSuffix: true },
    { value: centralControllerStatus?.value, label: '集中控制', noRunningSuffix: true },
    { value: heatSwitchStatus?.value || heatStateStatus?.value, label: '辅热' },
    { value: waterPumpStatus?.value, label: '水泵' },
    { value: defrostStatus?.value, label: isWaterModule() ? '除霜' : '除霜运转' },
    { value: preHeatStatus?.value, label: '预热' },
    { value: antiFreezeSwitchStatus?.value, label: '防冻结' },
    { value: mouldProofSwitchStatus?.value, label: '防霉运转' },
    { value: dryOpStateStatus?.value, label: '干燥运转' },
    { value: antiCondensation?.value, label: '防凝露' },
    { value: coldAreaStatus?.value, label: '寒冷地' },
    { value: microPositivePressStatus?.value, label: '微正压' },
  ].filter((item) => item.value === DEVICE_STATUS.RUNNING);
  return modeList.slice(0, MAX_DEVICE_STATUS);
});
// 第二级文案：同一行拼接，如「辅热 预热运行中」；模式冲突、集中控制时不拼接「运行中」，如「模式冲突 集中控制」
const secondLevelText = computed(() => {
  if (!secondLevelList.value.length) {
    return '';
  }
  const text = secondLevelList.value.map((item) => item.label).join(' ');
  const onlyNoRunningSuffix = secondLevelList.value.every((item) => item.noRunningSuffix);
  return onlyNoRunningSuffix ? text : `${text}运行中`;
});

const showModeText = computed(() => {
  return (onMode.value || secondLevelText.value !== '') && !onAddFunction.value;
});

const aldehydeInfo = computed(() => {
  return {
    text: '',
    btn: '',
    isShow: false,
  };
});

// AI空气管家
const aiStatusText = computed(() => {
  return '';
});

// 第一级状态文案为单一状态，整体展示，不再拆分「运行中」到第二级
const parseStatusText = (text) => {
  if (!text) {
    return [];
  }
  return [{ text: text.trim(), type: 'status' }];
};
</script>
<style lang="less" scoped>
.device-status {
  text-align: center;
  z-index: 10;

  .online {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .online-swiper {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .online,
  .online-swiper {
    color: #ffffff;
    letter-spacing: 0;
  }

  .off-text {
    font-family: @PingFangSC-Semibold;
    display: flex;
    align-items: center;
    margin-bottom: 0;
  }

  // 设计稿：大号模式名（如「节能新风」）
  .status-text {
    font-size: 21px;
    line-height: 30px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
    letter-spacing: 0px;
    white-space: nowrap;
    margin-bottom: 10px;

    // 多段状态时，后续行缩小，避免占满屏
    & + .status-text {
      font-size: 18px;
      line-height: 26px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.9);
      letter-spacing: 0;
      margin-bottom: 4px;
    }
  }

  // 设计稿：模式名下方次级状态（如「预热运行中」），距第一级 10px（间距由第一级 status-text 自带的 margin-bottom 提供）
  .running-text {
    font-size: 14px;
    line-height: 20px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.85);
    letter-spacing: 0.5px;
    margin-top: 0;
    font-family: @PingFangSC-Regular;
  }

  // 第三级：室内温度（无第二级时正好位于第一级下方 10px：第一级自带 10px 下边距，此处不再叠加）
  .room-temp-text {
    font-size: 14px;
    line-height: 20px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.75);
    letter-spacing: 0.5px;
    margin-top: 0;
    text-align: left;
    white-space: pre-line;
    font-family: @PingFangSC-Regular;
  }

  // 有第二级时，第三级在第二级下方 10px（第二级只有 margin-top，无下边距）
  .running-text + .room-temp-text {
    margin-top: 10px;
  }

  // 设定温度（线控器）
  .set-temperature {
    position: absolute;
    top: 83px;
    right: 73px;
    font-size: 25px;
    font-weight: 500;
    color: #ececec;
    font-family: @PingFangSC-Regular;
    display: flex;
    align-items: baseline;
    .set-temperature-unit {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.9);
    }

    // 水温控制器
    &.water-temp-controller {
      top: 86px;
      right: 80px;
      align-items: flex-start;
      .set-temperature-unit {
        line-height: 22px;
      }
    }
  }

  .deviceContent {
    position: relative;
  }
}

// 离线态复用在线态的左右布局（.device-info-row），跟随栏目正常文档流，不再绝对居中
.text-bold {
  color: #ffffff;
}
.off-bold {
  font-size: 22px;
  line-height: 50px;
  color: #ffffff;
  opacity: 0.9;
  text-align: left;
  font-family: @PingFangSC-Semibold;
  letter-spacing: 1px;
}

.not-water-heat-hide-five-dimensional-status {
  .deviceContent {
    .online,
    .online-swiper {
      margin-top: -44px !important;
      margin-bottom: 102px !important;
    }
  }
}

.on-control {
  margin-left: 10px;
  padding: 0 11px;
  height: 24px;
  background: @icon-background-poweron;
  box-shadow: inset 0px -2px 3px 0px rgba(255, 255, 255, 0.04);
  border-radius: 12px;
  font-size: 12px;
  line-height: 24px;
  text-align: center;
  z-index: 12;
  display: flex;
  align-items: center;
}

.aldehyde-info {
  display: flex;
  justify-content: center;
  height: 24px;
  align-items: center;
}

.off-text {
  display: flex;
  align-items: center;
}

.font-bold {
  font-family: @PingFangSC-Semibold;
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

.device-picture-right {
  width: 200px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  position: relative;

  .device-img {
    width: 100%;
    height: auto;
    max-height: 188px;
    display: block;
    object-fit: contain;
  }
}
</style>
