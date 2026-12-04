<!--
* @FileDescription: 湿度组件，滑条
-->
<template>
  <div :class="{ 'popup-card': isPopupCard }">
    <JHKSlider
      v-if="powerOnOff && hasSetHumidity && isAutoDehumidification"
      :value="displayHumidityValue"
      :min="humidityInfo.min"
      :max="humidityInfo.max"
      :step="humidityInfo.step"
      :barValue="6"
      :active-color="'rgba(255,255,255,.9)'"
      :suffix="humidityInfo.unit"
      :showFooterBar="powerOnOff"
      :disabledMinMaxBtn="!powerOnOff || !onlineStatus"
      @clickSubtractBtn="clickSubtractBtn"
      @clickAddBtn="clickAddBtn"
      @updateValue="updateValue"
      @change="change"
      :isPopupCard="isPopupCard"
    />
    <div v-else-if="hasSetHumidity" class="off-content">
      <!-- 仅支持 1 个除湿模式：展示模式名 + 立即开启按钮 -->
      <template v-if="supportedDehumidificationModes.length === 1">
        <div class="off-content-text font-bold ping-fang-sc">
          开启{{ supportedDehumidificationModes[0].displayName }}模式
        </div>
        <div class="off-content-desc font-bold ping-fang-sc" @click="clickOffControl">立即开启</div>
      </template>
      <!-- 支持 2 个及以上除湿模式：仅展示文案，不展示按钮 -->
      <template v-else-if="supportedDehumidificationModes.length > 1">
        <div class="off-content-text font-bold ping-fang-sc">
          请先开启{{ supportedDehumidificationModes.map((m) => m.displayName).join('/') }}模式
        </div>
      </template>
    </div>
  </div>
</template>
<script setup>
import JHKSlider from '@/components/base/JHKSlider.vue';
import { computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE, MODECODES } from '@/constants/functionCode';
import useReadonlyFunction from '@/hooks/useFiveDimensional/useReadonlyFunction';
import { useStore } from '@/hooks/vueApi';
import {
  checkPowerOff,
  checkClean,
  checkOnlineOff,
  checkDefault,
  useGetFunctionViewDetail,
  checkHotSterilize,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { JHKToast } from '@/components/jhkui';
import { useHumidityInfo } from './utils';

const props = defineProps({
  powerOnOff: {
    type: Boolean,
    default: true,
  },
  onlineStatus: {
    type: Boolean,
    default: true,
  },
  modelFunction: {
    type: String,
    default: '',
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
});

const store = useStore();

// 判断是否是湿度控制-加湿功能
const isHumidificationControl = computed(() => {
  return props.modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL_HUMIDIFICATION;
});

// 根据是否是湿度控制-加湿功能，使用不同的 state code 和 function code
const humidityStateCode = computed(() =>
  isHumidificationControl.value ? STATE_CODE.HUMIDITY_CONTROL_HUMIDIFICATION : STATE_CODE.HUMIDITY_CONTROL,
);
// 与温度一致：直接使用 tab 实际匹配到的功能视图 code

const {
  supported: hasSetHumidity,
  status: humidityValue,
  statusInfo: humidityInfo,
  changeStatusThro: changeStatus,
  changeStatusTemp,
  actionsSupported,
} = useGetFunctionViewDetail(humidityStateCode.value, props.modelFunction);

// 获取当前实际湿度（直接从 store 获取 setHumidity.Humidification 状态）
const currentRealHumidity = computed(() => {
  const value = store.state.deviceStatus?.[STATE_CODE.HUMIDITY_CONTROL_HUMIDIFICATION];
  return value;
});

// 湿度控制-加湿功能：如果设置湿度无效，使用当前实际湿度作为显示值
const displayHumidityValue = computed(() => {
  if (isHumidificationControl.value) {
    const setHumidity = humidityValue?.value;
    if (!setHumidity || setHumidity === '--' || isNaN(+setHumidity)) {
      const realHumidity = currentRealHumidity.value;
      if (realHumidity && realHumidity !== '--' && !isNaN(+realHumidity)) {
        return realHumidity;
      }
      // 如果查询不到 setHumidity.Humidification，返回默认值 50
      return '50';
    }
  }
  return humidityValue?.value || '0';
});

const { onSuccess } = useHumidityInfo(displayHumidityValue.value);

const changeHumidityThro = (value) => {
  changeStatus(value, undefined, {
    onSuccess() {
      onSuccess({ value });
    },
  });
};
const step = 5;
function checkReadOnly() {
  const v = '湿度';
  if (checkOnlineOff() || checkDefault()) {
    return true;
  }
  if (checkPowerOff() || checkClean(v) || checkHotSterilize(v)) {
    return true;
  }
  if (!actionsSupported) {
    JHKToast({ brandTheme: 'york', message: '当前湿度已设置为不可控状态，请联系服务安装或售后人员' });
    return true;
  }

  return false;
}
const DIFFERENCE_TYPE = {
  ADD: 'add',
  SUBTRACT: 'subtract',
};
// 获取步长和现有的数据是步长倍数的差值
const getDifferenceStep = (value, step, type = DIFFERENCE_TYPE.ADD) => {
  let differenceValue = 0;
  if (type === DIFFERENCE_TYPE.ADD) {
    differenceValue = step - ((+value + step) % step);
  } else {
    differenceValue = value % step;
  }
  return differenceValue ? differenceValue : step;
};
const clickSubtractBtn = () => {
  if (checkReadOnly()) {
    return;
  }
  const difference = getDifferenceStep(humidityValue.value, step, DIFFERENCE_TYPE.SUBTRACT);
  const afterValue = Number(humidityValue.value) - difference;
  if (afterValue >= humidityInfo.value.min) {
    changeHumidityThro(afterValue);
  } else {
    changeHumidityThro(humidityInfo.value.min);
  }
};
const clickAddBtn = () => {
  if (checkReadOnly()) {
    return;
  }
  const difference = getDifferenceStep(humidityValue.value, step, DIFFERENCE_TYPE.ADD);
  const afterValue = Number(humidityValue.value) + difference;
  if (afterValue <= humidityInfo.value.max) {
    changeHumidityThro(afterValue);
  } else {
    changeHumidityThro(humidityInfo.value.max);
  }
};

const { changeStatusThro } = useReadonlyFunction(FUNCTION_CODE.MODES, FUNCTION_CODE.MODES_READONLY);

// 4 个可湿度调节的除湿模式 code
const DEHUMIDIFICATION_MODE_CODES = [
  MODECODES.AUTODEHUMIDIFICATION, // 自动除湿
  'FloorHeatingAndDehumidification', // 地暖+除湿
  MODECODES.COMFORTABLE, // 温湿双控
  MODECODES.ALLTIMEDEHUMIDIFICATION, // 四季除湿
];

// 过滤设备实际支持的除湿模式
const { options: modeOptions, status: currentWorkMode } = useReadonlyFunction(
  FUNCTION_CODE.MODES,
  FUNCTION_CODE.MODES_READONLY,
);

const supportedDehumidificationModes = computed(() => {
  // modelCombFunction 已被 useDeviceColumnsView 就地解析为数组
  const allTiles = (store.state.deviceColumns?.columns || []).flatMap((c) => c.tiles || []);
  const findOrchestrationName = (code) => {
    const tile = allTiles.find((t) => t.actionInfo?.modelCombFunction?.some?.((item) => item.subFunction === code));
    return tile?.showInfo?.title;
  };
  return (modeOptions?.value || [])
    .filter((opt) => DEHUMIDIFICATION_MODE_CODES.includes(opt.code))
    .map((mode) => ({
      ...mode,
      displayName: findOrchestrationName(mode.code) || mode.name,
    }));
});

const isAutoDehumidification = computed(() => {
  // 湿度控制-加湿功能不需要判断除湿模式
  if (isHumidificationControl.value) {
    return true;
  }
  return supportedDehumidificationModes.value.some((mode) => mode.value === currentWorkMode?.value);
});
const updateValue = (value) => {
  if (checkReadOnly()) {
    return;
  }
  changeStatusTemp(value);
};
const change = (val) => {
  changeHumidityThro(val);
};

const clickOffControl = () => {
  if (checkReadOnly()) {
    return;
  }
  const singleMode = supportedDehumidificationModes.value[0];
  if (singleMode) {
    changeStatusThro(singleMode.value);
  }
};
</script>
<style lang="less" scoped>
.off-content {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 43px;

  &-text {
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 0;
    height: 30px;
    line-height: 30px;
  }
  &-desc {
    margin-left: 8px;
    width: 100px;
    height: 34px;
    background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
    font-family: @PingFangSC-Regular;
    border-radius: 17.5px;
    line-height: 34px;
    text-align: center;
    font-size: 13px;
    color: #212223;
    letter-spacing: 0;
  }
}

.popup-card {
  .off-content {
    padding-top: 4px;
    flex-direction: column;

    .off-content-text {
      font-size: 16px;
      color: #1a1a1a;
      height: 23px !important;
      padding-bottom: 20px;
    }

    .off-content-desc {
      margin: 0;
      background-image: linear-gradient(-62deg, #13bdc0 0%, #22cacd 96%);
    }
  }
}
</style>
