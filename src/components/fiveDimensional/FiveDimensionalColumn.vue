<!--
* @FileDescription: 五维功能入口组件
* @Author: chenliping
* @Date: 202308
-->
<template>
  <div class="five-dimensional-container-wrapper" :style="wrapperStyle">
    <div
      class="five-dimensional-container"
      :class="[
        { 'five-dimensional-container-offline': onlineStatus == '0' },
        { 'five-dimensional-container-single': tiles.length === 1 },
      ]"
      :style="opacityStyle"
    >
      <!-- 多个tab时显示card-menu -->
      <div class="card-menu" v-if="tiles.length > 1">
        <FiveDimensionalCard
          v-for="(item, index) in tiles"
          :isOnly="false"
          :key="index"
          v-show="!isTileHidden(item)"
          :tile-info="item"
          :selected="isSelected(index)"
          @clickEvent="clickEvent(index)"
        />
      </div>

      <!-- 单个tab时显示文字信息 -->
      <div class="single-card-info" v-else-if="tiles.length === 1">
        <div class="info-label">{{ singleCardLabel }}</div>
        <div class="info-content">
          <!-- 关机状态与多tab卡片保持一致：值的位置显示图标 -->
          <img v-if="isSingleOff" :src="singleCardImgUrl" class="info-img" alt="" />
          <div class="info-value" v-else-if="powerOnOff">
            <span>{{ singleCardValue }}</span>
            <span v-if="singleCardUnit" class="info-unit">{{ singleCardUnit }}</span>
          </div>
        </div>
      </div>

      <component
        :is="selectedComponent"
        :model-function="tiles[selectedIndex]?.actionInfo?.modelFunction"
        :power-on-off="powerOnOff"
        :online-status="onlineStatus"
        class="card-slider"
      />
    </div>
    <JHKPopup
      :showPopUp="state.showPop"
      :title="state?.title"
      :showConfirmBtn="false"
      :showCancelBtn="false"
      :closeable="true"
      @onCancel="onCancel"
      closeOnClickOverlay
    >
      <template #middle-content>
        <div
          :class="[
            'popup-content',
            {
              'popup-content-no-pd': popupInfo.isAiPopupSwitch,
            },
          ]"
        >
          <div class="action-value" v-if="!popupInfo?.isNotShowActionValue && !popupInfo?.isNotShowTop">
            <div v-if="popupInfo.text" class="action-text">
              {{ popupInfo.text }}
            </div>
            <div v-else :class="['action-number', +popupInfo.integer < 0 && 'opacity-0']">
              <div :class="['action-number-value', !popupInfo.decimal && 'action-number-value-decimal']">
                <span>{{ popupInfo.integer }}</span>
                <span v-if="popupInfo.decimal" class="action-number-decimal">
                  {{ popupInfo.decimal }}
                </span>
              </div>
              <span v-if="popupInfo.unit" class="action-number-unit">
                {{ popupInfo.unit }}
              </span>
            </div>
          </div>
          <component
            :is="selectedComponent"
            :model-function="tiles[selectedIndex]?.actionInfo?.modelFunction"
            :power-on-off="powerOnOff"
            :online-status="onlineStatus"
            class="card-slider"
            :is-popup-card="true"
          />
        </div>
      </template>
    </JHKPopup>
  </div>
</template>
<script setup>
import FiveDimensionalCard from './FiveDimensionalCard.vue';
import {
  FUNCTION_CODE,
  STATE_CODE,
  TEMPERATURECONTROL_FUNCTION_LIST,
  DEHUMIDIFICATION_AUTO_SWITCH_TAB_VALUES,
  DEHUMIDIFICATION_HUMIDITY_SWITCH_VALUES,
  MODEVALUES,
  WIND_SPEED_FUNCTION_LIST,
  HUMIDITY_ACTIVE_WORK_MODE_VALUES,
} from '@/constants/functionCode';
import useFiveDimensionalTiles, { hasAutoWetRegular } from '@/hooks/useFiveDimensional';
import { FIVE_DIMENSIONAL_IMAGES } from '@/hooks/useFiveDimensional/utils';
import deviceFunctionAndComponents from '@/hooks/deviceFunctionAndComponents';
import useReadonlyFunction from '@/hooks/useFiveDimensional/useReadonlyFunction';
import { useStore, useRefs } from '@/hooks/vueApi.js';
import { ref, computed, watch, reactive } from 'vue';
import {
  checkPowerOff,
  checkOnlineOff,
  checkDefault,
  useGetFunctionViewDetail,
  isWaterAntiFreezeAndUncontrollablel,
  isDehumidification,
  isFloorHeatWindSpeedBlocked,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { findIndex as $LoFindIndex } from 'lodash-es';
import VentilationWindSwitch from './VentilationWindSwitch.vue';
import { useWorkModeOperate } from '@/hooks/useWorkModeOperate';
import { JHKPopup, JHKToast } from '@/components/jhkui';
import { TEMP_COMPONENT_LIST, HUMIDITYSLIDER_COMPONENT_LIST } from '@/hooks/deviceFunctionAndComponents/utils';

// const { clickEventLog } = getLoggerFunc();
const props = defineProps({
  columnInfo: {
    type: Object,
  },
});
const state = reactive({
  title: '温度',
  showPop: false,
  modelFunction: '',
});
const refs = useRefs();
const store = useStore();
const powerOnOff = computed(() => store.getters.powerOnOff);
const onlineStatus = computed(() => store.getters.onlineStatus);
const opacityStyle = computed(() => store.getters.opacityStyle);
const wrapperStyle = computed(() => store.getters.bottomColumnsStyle);

const tilesComponents = deviceFunctionAndComponents(props.columnInfo?.tiles);
const tiles = useFiveDimensionalTiles(tilesComponents);

// 获取加湿状态
const { status: humidificationStatus } = useGetFunctionViewDetail(
  STATE_CODE.HUMIDIFICATIONSWITCH,
  FUNCTION_CODE.HUMIDIFICATIONSWITCH,
);

// 获取湿度控制-加湿的状态
const { status: humidificationHumidityStatus, changeStatusThro: changeHumidificationHumidity } =
  useGetFunctionViewDetail(STATE_CODE.HUMIDITY_CONTROL_HUMIDIFICATION, FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION);

// 获取模式状态
const { status: workModeStatus } = useReadonlyFunction(FUNCTION_CODE.MODES, FUNCTION_CODE.MODES_READONLY);

// 健康模式状态（地暖风速拦截判断用）
const healthModeSwitchStatus = computed(() => store.state.deviceStatus?.healthModeSwitch);
// 获取新风状态
const { status: ventilationWindSwitchStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONWINDSWITCH,
  FUNCTION_CODE.VentilationWindSwitch,
);
// 温度模块functionCode
// 需覆盖全部温度卡片类型（常规/只读/户水/舒润水温 + 璀璨），
// 否则退出除湿模式时找不到温度卡片下标（tempIndex=-1），无法切回温度卡片。
const TEMP_FUNCTION_LIST = [...TEMPERATURECONTROL_FUNCTION_LIST, FUNCTION_CODE.TEMPERATURECONTROL];
const cardIndex = computed(() => {
  const tempIndex = tiles?.findIndex((i) => TEMP_FUNCTION_LIST.includes(i?.actionInfo?.modelFunction));
  const humidityIndex = tiles?.findIndex((i) => i?.actionInfo?.modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL);
  const windSpeedIndex = tiles?.findIndex((i) => WIND_SPEED_FUNCTION_LIST.includes(i?.actionInfo?.modelFunction));
  const humidificationIndex = tiles?.findIndex(
    (i) => i?.actionInfo?.modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION,
  );
  return {
    // 温度card的下标
    tempIndex,
    // 湿度card的下标
    humidityIndex,
    // 湿度控制-加湿card的下标
    humidificationIndex,
    // 风速card的下标
    windSpeedIndex,
  };
});
watch(
  () => workModeStatus.value,
  (newVal, oldVal) => {
    const { tempIndex, humidityIndex } = cardIndex.value;
    // 在湿度card
    const isHumidityIndex = humidityIndex === selectedIndex.value;
    // 模式：除湿，不是点击自己，选中卡片是湿度, 并且温度模块存在
    if (
      DEHUMIDIFICATION_AUTO_SWITCH_TAB_VALUES.includes(oldVal) &&
      newVal !== oldVal &&
      isHumidityIndex &&
      tempIndex >= 0
    ) {
      selectedIndex.value = tempIndex;
    }
  },
);
// 地暖条件导致风速不可控时，若当前在风速tab则自动切回温度tab
// watcher 监听两个源，回调第一个参数是新值数组，第二个参数是旧值数组，直接解构使用
watch([() => workModeStatus.value, () => healthModeSwitchStatus?.value], ([newWorkMode, newHealthSwitch]) => {
  const { tempIndex, windSpeedIndex } = cardIndex.value;
  // 与 isFloorHeatWindSpeedBlocked() 保持一致：仅地暖模式（FloorHeating）拦截
  const isFloorHeatMode = newWorkMode === MODEVALUES.FloorHeating;
  // 健康功能已开启 → 风速可操作
  const isHealthOn = newHealthSwitch === '1';
  const isBlocked = isFloorHeatMode && !isHealthOn;
  if (windSpeedIndex >= 0 && selectedIndex.value === windSpeedIndex && tempIndex >= 0 && isBlocked) {
    selectedIndex.value = tempIndex;
  }
});

// 除湿状态
const { supported } = useGetFunctionViewDetail(STATE_CODE.HUMIDITY_CONTROL, FUNCTION_CODE.HUMIDITY_CONTROL);
// 默认选中，及点击事件
const selectedIndex = ref(0);

// 初始化时检查加湿状态，如果加湿关闭则切换到风速 tab
// 如果加湿关闭，切换到风速 tab（因为当前只有风速 tab 可用）
// 点击自动除湿/地暖除湿/四季除湿，切换至湿度卡片
watch(
  workModeStatus,
  (newValue) => {
    if (powerOnOff.value && DEHUMIDIFICATION_HUMIDITY_SWITCH_VALUES.includes(newValue) && supported?.value) {
      selectedIndex.value =
        $LoFindIndex(tiles, (item) => {
          return item?.currentStatus?.stateCode === STATE_CODE.HUMIDITY_CONTROL;
        }) || 0;
    }
  },
  { immediate: true },
);
watch(
  () => humidificationStatus?.value,
  (newValue, oldValue) => {
    const { tempIndex, humidityIndex, windSpeedIndex } = cardIndex.value;
    // 加湿 tab 的下标（湿度控制-加湿）
    const humidificationIndex = tiles?.findIndex(
      (i) => i?.actionInfo?.modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION,
    );

    // 加湿从关闭变为开启时，切换到湿度控制-加湿 tab 并下发默认湿度
    if (powerOnOff.value && newValue === '1' && oldValue !== '1') {
      selectedIndex.value = humidificationIndex >= 0 ? humidificationIndex : humidityIndex >= 0 ? humidityIndex : 0;

      // 开启加湿时，判断有没有湿度，有的话就下发湿度，没有的话下发50
      const setHumidity = humidificationHumidityStatus?.value;
      if (!setHumidity || setHumidity === '--' || isNaN(+setHumidity)) {
        // 优先使用当前实际湿度（setHumidity.Humidification），如果没有则使用接口返回的默认值，最后使用50
        const realHumidity =
          humidificationHumidityStatus?.value &&
          humidificationHumidityStatus.value !== '--' &&
          !isNaN(+humidificationHumidityStatus.value)
            ? humidificationHumidityStatus.value
            : null;

        if (realHumidity) {
          changeHumidificationHumidity(realHumidity);
        } else {
          const humidificationFunctionView = findFunctionView(
            store.state.deviceFunctions,
            FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION,
          );
          const defaultValue = humidificationFunctionView?.attributes?.[0]?.defaultValue || '50';
          changeHumidificationHumidity(defaultValue);
        }
      }
    }

    // 加湿关闭时，如果当前在湿度控制-加湿 tab，切换回温度或风速 tab
    if (powerOnOff.value && newValue !== '1' && oldValue === '1' && selectedIndex.value === humidificationIndex) {
      // 智慧调湿设备同时存在两个湿度 tab 时，加湿 tab 会被隐藏，切回普通湿度 tab
      if (isHumidityTabsExclusive.value && humidityIndex >= 0) {
        selectedIndex.value = humidityIndex;
      } else if (tempIndex >= 0) {
        selectedIndex.value = tempIndex;
      } else if (windSpeedIndex >= 0) {
        selectedIndex.value = windSpeedIndex;
      } else {
        selectedIndex.value = 0;
      }
    }
  },
);

// 智慧调湿设备同时配置了「湿度」和「湿度控制-加湿」两个 tab 时，两者互斥展示：
// 加湿开启展示加湿 tab，加湿关闭展示普通湿度 tab
const isHumidityTabsExclusive = computed(() => {
  const { humidityIndex, humidificationIndex } = cardIndex.value;
  return humidityIndex >= 0 && humidificationIndex >= 0 && !!hasAutoWetRegular();
});
const isTileHidden = (tile) => {
  if (!isHumidityTabsExclusive.value) {
    return false;
  }
  const modelFunction = tile?.actionInfo?.modelFunction;
  const isHumidificationOn = humidificationStatus?.value === '1';
  if (modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL) {
    return isHumidificationOn;
  }
  if (modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION) {
    return !isHumidificationOn;
  }
  return false;
};
// 兜底：当前选中的 tab 被隐藏时（如加湿状态由设备侧变化），切换到匹配的湿度 tab
watch(
  () => isTileHidden(tiles?.[selectedIndex.value]),
  (hidden) => {
    if (!hidden) {
      return;
    }
    const { humidityIndex, humidificationIndex } = cardIndex.value;
    selectedIndex.value = humidificationStatus?.value === '1' ? humidificationIndex : humidityIndex;
  },
);

const { checkModeTemp, checkModeHumidity } = useWorkModeOperate();
/**
 * 1、新风卡片可点击  2、新风开启时风速卡片可点击
 */
const isCanNotSelected = (modelFunction) => {
  // 不是新风
  const isNotVentilationWindSwitch = modelFunction !== FUNCTION_CODE.VentilationWindSwitch;
  // 非 新风开启时的风速
  const isNotWindSpeedWhenVentilationWindSwitchIsTrunedOn = !(
    modelFunction?.includes('WindSpeed') && ventilationWindSwitchStatus?.value === '1'
  );
  return isNotVentilationWindSwitch && isNotWindSpeedWhenVentilationWindSwitchIsTrunedOn;
};
const checkDialog = (modelFunction) => {
  // 新风在关机状态可展示
  return (
    checkOnlineOff() ||
    checkDefault() ||
    isWaterAntiFreezeAndUncontrollablel() ||
    (isCanNotSelected(modelFunction) && checkPowerOff()) ||
    checkModeTemp(modelFunction) ||
    checkModeHumidity(modelFunction)
  );
};

const clickEvent = (index) => {
  // report log
  const modelFunction = tiles[index]?.actionInfo?.modelFunction;
  if (checkDialog(modelFunction)) {
    return false;
  }

  if (modelFunction === FUNCTION_CODE.TEMPERATURECONTROL_MODES) {
    const text = isDehumidification();
    if (text) {
      JHKToast({ brandTheme: 'york', message: text });
      return;
    }
  }
  if (modelFunction === FUNCTION_CODE.WINDSPEED || modelFunction === FUNCTION_CODE.WINDSPEED_READONLY) {
    const floorHeatBlockText = isFloorHeatWindSpeedBlocked();
    if (floorHeatBlockText) {
      JHKToast({ brandTheme: 'york', message: floorHeatBlockText });
      return;
    }
  }
  // 湿度控制-加湿：加湿未开启时不可切换
  if (modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION && humidificationStatus?.value !== '1') {
    JHKToast({ brandTheme: 'york', message: '需开启加湿后可用' });
    return;
  }
  selectedIndex.value = index;
  if (TEMPERATURECONTROL_FUNCTION_LIST.includes(modelFunction)) {
    // clickEventLog(REPORT_LOG_CLICK_EVENT.TEMPERATURE);
    return;
  }
  // if (
  //   modelFunction === FUNCTION_CODE.WINDSPEED ||
  //   modelFunction === FUNCTION_CODE.WINDSPEED_READONLY
  // ) {
  //   clickEventLog(REPORT_LOG_CLICK_EVENT.WINDSPEED);
  // }
};

const selectedComponent = computed(() => {
  const info = tiles?.[selectedIndex.value];
  const modelFunction = info?.actionInfo?.modelFunction;
  if (modelFunction === FUNCTION_CODE.VentilationWindSwitch) {
    return VentilationWindSwitch;
  }

  return info?.functionComponent;
});

const isSelected = (index) => {
  return selectedIndex.value === index;
};

// 单个tab时的标签文字
const singleCardLabel = computed(() => {
  if (tiles.length !== 1) return '';
  const tile = tiles[0];
  return tile?.showInfo?.title || '';
});

// 单个tab时的值文字
const singleCardValue = computed(() => {
  if (tiles.length !== 1) return '';
  const tile = tiles[0];
  const modelFunction = tile?.actionInfo?.modelFunction;
  const status = tile?.currentStatus?.status;
  const statusInfo = tile?.currentStatus?.statusInfo?.value;

  if (!status?.value || status?.value === '--') return '';

  // 新风：显示"开启"/"关闭"/"故障"
  if (modelFunction === FUNCTION_CODE.VentilationWindSwitch) {
    const ventilationFaultStatus = store.state.deviceStatus?.ventilationFault;
    if (ventilationFaultStatus === '1') return '故障';
    return +status.value ? '开启' : '关闭';
  }

  // 风速：根据有极/无极显示档位名称或百分比
  if (modelFunction === FUNCTION_CODE.WINDSPEED || modelFunction === FUNCTION_CODE.WINDSPEED_READONLY) {
    const statusValue = status.value;
    const flag = tile?.currentStatus?.flag?.value;

    // 状态值 '0' → 显示"自动"
    if (statusValue === '0') return '自动';

    // 无极模式
    if (flag === 'Stepless') {
      const autoWindValue = tile?.currentStatus?.autoWindValue?.value;
      if (autoWindValue === '1') return '自动';
      return statusValue || '';
    }

    // 有极模式：从 windSpeedOptions 中查找 stateName
    const options = tile?.currentStatus?.windSpeedOptions?.value;
    const option = options?.find((ele) => ele?.value === statusValue);
    return option?.stateName || '';
  }

  // 加湿开关：不显示值
  if (modelFunction === FUNCTION_CODE.HUMIDIFICATIONSWITCH) {
    return humidificationStatus.value === '1' ? '' : '关闭';
  }

  // 湿度控制：显示"关闭"或数值
  if (modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL) {
    const workMode = store.state.deviceStatus?.workMode;
    if (!HUMIDITY_ACTIVE_WORK_MODE_VALUES.includes(workMode)) {
      return '关闭';
    }
  }

  // 其他（温度、湿度等）：显示数值
  const decimalNumber = statusInfo?.step === 0.5 ? 1 : 0;
  const min = statusInfo?.min;
  const max = statusInfo?.max;
  let value = Number(status.value);

  // 限制范围
  if (value < min) value = min;
  if (value > max) value = max;

  return value.toFixed(decimalNumber);
});

// 单个tab时的单位；状态文案不展示单位
const singleCardUnit = computed(() => {
  if (!singleCardValue.value) {
    return '';
  }
  const tile = tiles[0];
  return tile?.currentStatus?.statusInfo?.value?.unit || '';
});

// 单个tab时，关机状态显示图标
const isSingleOff = computed(() => {
  return tiles.length === 1 && !powerOnOff.value;
});

// 单个tab关机时显示的图标，取值逻辑与 FiveDimensionalCard 的 imgUrl 一致
// 加湿开关不会单独成tab，无需其“仅状态图标”的特殊分支
const singleCardImgUrl = computed(() => {
  const tile = tiles[0];
  return tile?.showInfo?.defaultPicUrl || FIVE_DIMENSIONAL_IMAGES[tile?.currentStatus?.stateCode];
});

watch([() => store.getters.powerOnOff, () => store.getters.onlineStatus], ([val, onlineStatus]) => {
  if (!val || !onlineStatus) {
    state.showPop = false;
  }
});
const cardInfo = computed(() => {
  return refs?.cardRef?.reduce((total, item) => {
    return {
      ...total,
      ...(item?.exposeInfo || {}),
    };
  }, {});
});

const popupInfo = computed(() => {
  return cardInfo.value?.[state.modelFunction] || {};
});

// 放在外层调用，防止弹窗消失组件销毁
const tempCheckDialog = () => {};
const humidityCheckDialog = () => {};
const onCancel = () => {
  state.showPop = false;
  // 监听关闭，清除数据
  if (TEMP_COMPONENT_LIST.includes(popupInfo.value?.functionCode)) {
    tempCheckDialog();
    return;
  }
  if (HUMIDITYSLIDER_COMPONENT_LIST.includes(popupInfo.value?.functionCode)) {
    humidityCheckDialog();
    return;
  }
  // 监听关闭，清除数据
  if (popupInfo.value?.functionCode === FUNCTION_CODE.TemperatureControl) {
    tempCheckDialog();
  }
  // event.emit(SSE_EVENT.TEMP_TIP, popupInfo.value);
};
</script>
<style lang="less" scoped>
.five-dimensional-container,
.five-dimensional-container-offline {
  position: relative;
  width: 347px;
  margin: 0 auto;
  background: rgba(82, 89, 104, 0.2);
  border-radius: 20px;
  border: 0.5px solid;
  padding-top: 9px;

  .card-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 347px;
    height: 195px;
    z-index: 1;
    &-img {
      width: 100%;
      height: 100%;
    }
  }
  .card-slider {
    position: relative;
    width: 100%;
    padding-bottom: 20px;
    z-index: 2;
  }

  .card-menu {
    position: relative;
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 331px;
    margin: 0 auto;
    height: 65px;
    border-radius: 20px;
    z-index: 2;
    background: rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(43.52px);
  }

  // 单个tab时的信息展示
  .single-card-info {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 331px;
    margin: 0 auto;
    height: 42px;
    margin-top: 10px;
    margin-bottom: -14px;
    .info-label {
      font-size: 13px;
      font-weight: normal;
      line-height: normal;
      text-align: center;
      letter-spacing: 0px;
      color: rgba(255, 255, 255, 0.9);
    }

    .info-content {
      display: flex;
      align-items: left;
      flex: none;
      width: 54px;
      height: 30px;
      margin-left: 5px;
    }

    .info-value {
      font-size: 25px;
      font-weight: 500;
      line-height: normal;
      letter-spacing: 0px;
      color: rgba(255, 255, 255, 0.9);
      white-space: nowrap;
    }

    .info-unit {
      font-size: 13px;
      font-weight: normal;
      line-height: normal;
      letter-spacing: 0px;
    }

    .info-img {
      width: 30px;
      height: 30px;
    }

  }

  /deep/.switch-div {
    width: 192px;
    margin: 0 auto;
  }
}
.five-dimensional-container-offline {
  margin-top: 4px !important;
}

// 多个tab时固定高度（非单个tab）
.five-dimensional-container:not(.five-dimensional-container-single) {
  min-height: 175px;
}

// ai好空气
.ai-goodair-on {
  height: auto;
  margin-top: 14px;

  .ai-goodair-card-menu {
    display: flex;
    width: 100%;
    height: 76px;
    background-image:
      linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 34%),
      linear-gradient(179deg, rgba(190, 229, 255, 0.3) 28%, rgba(244, 251, 255, 0.09) 100%);
    border-radius: 10px;
    margin-bottom: 12px;
    box-sizing: border-box;
    padding: 11.5px 11px 9px;
  }

  /deep/.five-dimensional-card-container {
    position: relative;
    flex: 1;
  }

  /deep/.five-dimensional-card-container:not(:last-child)::after {
    position: absolute;
    height: 55.5px;
    width: 1px;
    transform: scaleX(0.5);
    background-color: rgba(255, 255, 255, 0.36);
    content: '';
    display: block;
    top: 0;
    right: 0;
  }
}

.popup-content {
  margin: 70px 5px 0;

  .active-icon {
    width: 24px;
    height: 24px;
  }

  .action-value {
    font-size: 30px;
    color: #1a1a1a;
    font-family: @PingFangSC-Semibold !important;
    font-weight: 601;
    justify-content: center;
    height: 42px;
    display: flex;
    align-items: center;

    .action-number {
      display: flex;
      justify-content: center;
      align-items: baseline;

      &-value {
        width: 54px;
        display: flex;
        justify-content: flex-end;
        align-items: baseline;
      }

      &-unit {
        font-size: 15px;
        margin-left: 4px;
        opacity: 0.8;
      }

      &-value-decimal {
        width: 34px;
      }
    }
  }

  .action-text {
    font-size: 25px;
  }
  /deep/.content-info {
    padding-left: 0;
    padding-right: 0;
  }
}

.popup-content-no-pd {
  margin: 0;
}
.opacity-0 {
  opacity: 0;
}
</style>
