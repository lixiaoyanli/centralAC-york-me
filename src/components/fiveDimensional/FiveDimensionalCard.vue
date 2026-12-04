<!--
* @FileDescription: 五维卡片组件
* @Author: chenliping
* @Date: 202303
-->
<template>
  <div
    class="five-dimensional-card-container"
    :class="{
      'card-select': selected,
    }"
    @click="clickCard(tileInfo?.actionInfo?.modelFunction)"
  >
    <div class="card-name text-ellipsis">{{ title }}</div>
    <div class="card-state" v-if="!isOnly">
      <img v-if="showImg" :src="imgUrl" />
      <div
        v-else-if="showText"
        :class="[
          hasSuffix ? 'card-text' : 'font-bold',
          'card-text2',
          'card-text-mixed',
          'text-ellipsis',
          { 'card-text-mixed-polar': isPolarWind },
          { 'card-text-mixed-baseline': isSteplessWithSuffix },
        ]"
        v-html="showText"
      />
      <div class="card-text text-ellipsis" v-else>
        <div class="state-integer state-integer-100" v-if="integer === '100'">
          {{ integer }}
        </div>
        <div class="state-integer" v-else-if="integer">{{ integer }}</div>
        <div class="state-decimal" v-if="decimal">{{ decimal }}</div>
        <div class="suffix">
          {{ tileInfo?.currentStatus?.statusInfo?.value?.unit }}
        </div>
      </div>
    </div>
    <!-- 单个卡片展示时样式特殊处理 -->
    <div class="card-state card-state-onlyone" v-else>
      <img v-if="showImg" :src="imgUrl" />
      <div
        v-else-if="showText"
        :class="[
          hasSuffix ? 'card-text' : 'font-bold',
          'card-text2',
          'card-text-mixed',
          'text-ellipsis',
          { 'card-text-mixed-polar': isPolarWind },
          { 'card-text-mixed-baseline': isSteplessWithSuffix },
        ]"
        v-html="showText"
      />
      <div class="card-text card-text-onlyone text-ellipsis" v-else>
        <div class="state-integer state-integer-onlyone" v-if="integer">
          {{ integer }}
        </div>
        <div class="state-decimal state-decimal-onlyone" v-if="decimal">
          {{ decimal }}
        </div>
        <div class="suffix suffix-onlyone">
          {{ tileInfo?.currentStatus?.statusInfo?.value?.unit }}
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { FIVE_DIMENSIONAL_IMAGES } from '@/hooks/useFiveDimensional/utils';
import { FUNCTION_CODE, STATE_CODE, HUMIDITY_ACTIVE_WORK_MODE_VALUES } from '@/constants/functionCode';
import { isFloorHeatWindSpeedBlocked } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { computed } from 'vue';
import { useStore } from '@/hooks/vueApi';
import { find as $LoFind } from 'lodash-es';
import useReadonlyFunction from '@/hooks/useFiveDimensional/useReadonlyFunction';
import { useGetFunctionViewDetail, isDehumidification } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { VENTILATIONWINDSWITCH_FAULT, SCENE_SETTING_TYPE } from '@/constants/constants';
import { CATEGORY_CODE } from '@/constants/commonConstants';
import { useWorkModeOperate } from '@/hooks/useWorkModeOperate';
import { hasAutoWetRegular } from '@/hooks/useFiveDimensional';
import { HUMIDITYSLIDER_LIST } from '@/hooks/deviceFunctionAndComponents/utils';
import useSetWindSpeed from '@/hooks/useFiveDimensional/useSetWindSpeed';

const props = defineProps({
  tileInfo: {
    type: Object,
  },
  selected: {
    type: Boolean,
    default: true,
  },
  isOnly: {
    type: Boolean,
    default: false,
  },
});
const { humidificationSwitchSupported } = useWorkModeOperate();

const emit = defineEmits(['clickEvent']);
const store = useStore();
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});
function clickCard(functionCode) {
  emit('clickEvent', functionCode);
}
const { status: workModeStatus } = useReadonlyFunction(FUNCTION_CODE.MODES, FUNCTION_CODE.MODES_READONLY);
const { status: humidificationStatus } = useGetFunctionViewDetail(
  STATE_CODE.HUMIDIFICATIONSWITCH,
  FUNCTION_CODE.HUMIDIFICATIONSWITCH,
);
// 新风故障
const { status: ventilationFaultStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFAULT,
  FUNCTION_CODE.VENTILATIONFAULT,
);

// 获取新风状态
const { status: ventilationWindSwitchStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONWINDSWITCH,
  FUNCTION_CODE.VentilationWindSwitch,
);
const modelFunction = props.tileInfo.actionInfo.modelFunction;

const RUNNING_VALUE = '1';
const WINDSPEED_LIST = [FUNCTION_CODE.WINDSPEED, FUNCTION_CODE.WINDSPEED_READONLY];
const isWindSpeed = WINDSPEED_LIST.includes(modelFunction);
const isVentilationWindSwitch = modelFunction === FUNCTION_CODE.VentilationWindSwitch;
// 是否超出范围
// 有极模式：值不在枚举选项中视为超范围
// 无极模式：值不是有效数字或不在 1-100 范围内视为超范围
const isMoreThanWindSpeedValue = computed(() => {
  const flag = props.tileInfo?.currentStatus?.flag;
  if (flag?.value === 'Stepless') {
    const val = Number(props.tileInfo?.currentStatus?.status?.value);
    return isNaN(val) || val < 1 || val > 100;
  }
  return !$LoFind(props.tileInfo?.currentStatus?.windSpeedOptions?.value, (ele) => {
    return ele?.value === props.tileInfo?.currentStatus?.status.value;
  });
});
/**
 * 1、风速模块
 * 2、新风开启
 * 3、关机状态
 * 4、风速可以获取值时展示风速值
 * 5、不超出范围
 */
const isWindSpeedTextShow = computed(() => {
  // 自动风异常
  const isWindSpeedAutoHasNoValue =
    props.tileInfo?.currentStatus?.hasAutoWind && props.tileInfo?.currentStatus?.autoWindValue?.value !== RUNNING_VALUE;

  const isWindSpeedShowText =
    isWindSpeed &&
    ventilationWindSwitchStatus?.value === RUNNING_VALUE &&
    !powerOnOff.value &&
    !isMoreThanWindSpeedValue.value;
  // 风速自动
  if (!isWindSpeedAutoHasNoValue) {
    return !isWindSpeedAutoHasNoValue && isWindSpeedShowText;
  }

  // 其余风速
  return isWindSpeedShowText;
});
const showImg = computed(() => {
  // 2.无法获取状态时,显示图标
  const statusAbnormalFlag =
    !props.tileInfo?.currentStatus?.status?.value || props.tileInfo?.currentStatus?.status?.value === '--';
  // 如果是新风,关机新风正常展示
  if (modelFunction === FUNCTION_CODE.VentilationWindSwitch) {
    return statusAbnormalFlag;
  }

  // 无极自动模式下，风速值可能为 '--'/undefined（自动由设备控制），
  // 此时应显示 'A' 而非保底图片
  if (
    isWindSpeed &&
    props.tileInfo?.currentStatus?.flag?.value === 'Stepless' &&
    props.tileInfo?.currentStatus?.autoWindValue?.value === '1'
  ) {
    return false;
  }

  if (isWindSpeedTextShow.value) {
    return statusAbnormalFlag;
  }

  // 1.关机状态下.显示图标
  if (!powerOnOff.value) {
    return true;
  }

  // 地暖模式下，显示图标
  if (isWindSpeed) {
    return isFloorHeatWindSpeedBlocked();
  }

  if (isWindSpeed) {
    // 自动：非'1'，且风速：'--'
    if (
      statusAbnormalFlag &&
      props.tileInfo?.currentStatus?.hasAutoWind &&
      props.tileInfo?.currentStatus?.autoWindValue?.value !== '1'
    ) {
      return true;
    }
  } else if (statusAbnormalFlag) {
    return true;
  }
  // 3.风速值不在枚举值范围时，显示图标
  if (isWindSpeed) {
    return isMoreThanWindSpeedValue.value;
  }

  return false;
});
const imgUrl = computed(() => {
  if (modelFunction === FUNCTION_CODE.HUMIDIFICATIONSWITCH) {
    return FIVE_DIMENSIONAL_IMAGES[props.tileInfo?.currentStatus?.stateCode];
  }
  const defaultPic =
    props.tileInfo?.showInfo?.defaultPicUrl || FIVE_DIMENSIONAL_IMAGES[props.tileInfo?.currentStatus?.stateCode];
  return defaultPic;
});

const getVentilationWindSwitchText = (value) => {
  if (ventilationFaultStatus?.value === VENTILATIONWINDSWITCH_FAULT) {
    return '故障';
  }

  return +value ? '开启' : '关闭';
};

// 文字展示：
const showText = computed(() => {
  // 如果是新风
  if (modelFunction === FUNCTION_CODE.VentilationWindSwitch) {
    return getVentilationWindSwitchText(props.tileInfo?.currentStatus?.status?.value);
  }

  if (modelFunction === FUNCTION_CODE.WINDSPEED || modelFunction === FUNCTION_CODE.WINDSPEED_READONLY) {
    const statusValue = props.tileInfo?.currentStatus?.status?.value;
    const flag = props.tileInfo?.currentStatus?.flag?.value;
    // 仅 aircondition_central + partnerId=10005 的设备显示 'A'，其余显示'自动'
    const deviceInfo = store.state?.deviceInfo;
    const autoLabel =
      deviceInfo?.categoryCode === CATEGORY_CODE.aircondition_central && String(deviceInfo?.partnerId) === '10005'
        ? 'A'
        : '自动';
    // isOnly 样式 class
    const sdCls = props.isOnly ? 'state-decimal state-decimal-onlyone' : 'state-decimal';
    const siCls = props.isOnly ? 'state-integer state-integer-onlyone' : 'state-integer';
    const si100Cls = props.isOnly
      ? 'state-integer state-integer-100 state-integer-onlyone'
      : 'state-integer state-integer-100';
    const sfCls = props.isOnly ? 'suffix suffix-onlyone' : 'suffix';
    // 状态值 '0' → 统一显示自动
    if (statusValue === '0') {
      return autoLabel === 'A' ? `<span class="${sdCls}">A</span>` : autoLabel;
    }
    if (flag === 'Stepless') {
      // 无极模式：autoWindValue === '1' → 显示自动，否则显示数字+后缀
      if (props.tileInfo?.currentStatus?.autoWindValue?.value === '1') {
        return autoLabel === 'A' ? `<span class="${sdCls}">A</span>` : autoLabel;
      }
      if (statusValue) {
        const unit = props.tileInfo?.currentStatus?.statusInfo?.value?.unit || '%';
        const cls = String(statusValue) === '100' ? si100Cls : siCls;
        return `<span class="${cls}">${statusValue}</span><span class="${sfCls}">${unit}</span>`;
      }
      return '';
    }
    // 有极（Polar）模式：解析 stateName，数字与文字分别设置样式
    const options = props.tileInfo?.currentStatus?.windSpeedOptions?.value;
    const stateName = $LoFind(options, (ele) => ele?.value === statusValue)?.stateName || '';
    if (stateName) {
      const match = stateName.match(/^(\d+)(.*)$/);
      if (match) {
        const [, num, text] = match;
        const numCls = props.isOnly
          ? 'state-integer-polar state-integer-polar state-integer-onlyone'
          : 'state-integer-polar state-integer-polar';
        return `<span class="${numCls}">${num}</span><span class="font-bold card-text2-polar">${text}</span>`;
      }
    }
    return stateName;
  }
  // 附加功能-加湿开关不需要显示“关闭”
  if (
    (modelFunction === FUNCTION_CODE.HUMIDIFICATIONSWITCH && humidificationSwitchSupported?.value) ||
    hasAutoWetRegular()
  ) {
    return '';
  }
  if (
    modelFunction === FUNCTION_CODE.HUMIDITY_CONTROL &&
    !HUMIDITY_ACTIVE_WORK_MODE_VALUES.includes(workModeStatus?.value)
  ) {
    return '关闭';
  } else if (modelFunction === FUNCTION_CODE.HUMIDIFICATIONSWITCH && humidificationStatus.value !== '1') {
    return '关闭';
  }
  return '';
});

// showText 是否包含后缀（数字+单位），用于切换容器样式
const hasSuffix = computed(() => {
  return !!showText.value && showText.value.includes('suffix');
});

// 是否为有极风（非 Stepless 即为有极）
const isPolarWind = computed(() => {
  if (!isWindSpeed) {
    return false;
  }
  return props.tileInfo?.currentStatus?.flag?.value !== 'Stepless';
});

// 无极风且含后缀（如 100%）→ baseline 对齐
const isSteplessWithSuffix = computed(() => {
  if (!isWindSpeed) {
    return false;
  }
  return props.tileInfo?.currentStatus?.flag?.value === 'Stepless' && hasSuffix.value;
});

const decimalNumber = props.tileInfo?.currentStatus?.statusInfo?.value?.step === 0.5 ? 1 : 0;
// 整数、小数
const integer = computed(() => {
  const min = props.tileInfo?.currentStatus?.statusInfo?.value?.min;
  const max = props.tileInfo?.currentStatus?.statusInfo?.value?.max;
  let value = props.tileInfo?.currentStatus?.status?.value;
  if (value < min) {
    value = min;
  } else if (value > max) {
    value = max;
  } else {
    value = props.tileInfo?.currentStatus?.status?.value;
  }
  const statusArr = Number(value)?.toFixed(decimalNumber)?.split('.');
  return statusArr[0];
});
const decimal = computed(() => {
  const min = props.tileInfo?.currentStatus?.statusInfo?.value?.min;
  const max = props.tileInfo?.currentStatus?.statusInfo?.value?.max;
  let value = props.tileInfo?.currentStatus?.status?.value;
  if (value < min) {
    value = min;
  } else if (value > max) {
    value = max;
  } else {
    value = props.tileInfo?.currentStatus?.status?.value;
  }
  const statusArr = Number(value)?.toFixed(decimalNumber)?.split('.');
  return statusArr[1] ? `.${statusArr[1]}` : '';
});
const { status: temperatureControlMode, supported: temperatureControlModeSupported } = useGetFunctionViewDetail(
  STATE_CODE.TEMPERATURECONTROLMODE,
  FUNCTION_CODE.TEMPERATURECONTROLMODE,
);
const title = computed(() => {
  // 温度模块，支持场景模式，有值
  if (modelFunction?.startsWith(FUNCTION_CODE.TEMPERATURECONTROL) && temperatureControlModeSupported?.value) {
    return SCENE_SETTING_TYPE?.[temperatureControlMode.value]?.cardText || '温度';
  }
  return props.tileInfo?.showInfo?.title;
});

const { supported: hasSetHumidity } = useGetFunctionViewDetail(STATE_CODE.HUMIDITY_CONTROL, modelFunction);

const isAiPopupSwitch = computed(() => {
  return [FUNCTION_CODE.VentilationWindSwitch].includes(modelFunction);
});
// AI空气管家弹窗是否显示顶部信息
const isNotShowTop = computed(() => {
  // 如果是新风，则不展示头部信息
  if (isAiPopupSwitch.value) {
    return true;
  }
  // 如果不是湿度组件，返回false;
  if (!HUMIDITYSLIDER_LIST.includes(props.tileInfo?.resultModelFunction)) {
    return false;
  }
  return !(hasSetHumidity?.value && powerOnOff.value && !!isDehumidification());
});

const { options } = useSetWindSpeed(STATE_CODE.WIND_SPEED, modelFunction);
const aiTopText = computed(() => {
  if (showText.value) {
    // showText 可能包含 HTML 标签，需去除后返回纯文本
    const div = document.createElement('div');
    div.innerHTML = showText.value;
    const plainText = div.textContent || div.innerText || '';
    if (plainText) {
      return plainText;
    }
  }

  if (isWindSpeed) {
    const list = options.value?.filter((ele) => ele?.code !== 'Auto');
    return (list[0] || {})?.name.slice(0, 2);
  }
  return '';
});
defineExpose({
  showText: aiTopText,
  decimal,
  integer,
  title,
  showImg,
  imgUrl,
  isNotShowTop,
  isAiPopupSwitch,
  isNotShowActionValue: isVentilationWindSwitch,
});
</script>
<style lang="less" scoped>
.five-dimensional-card-container {
  flex: 1;
  height: 65px;
  border-radius: 20px;
  color: rgba(255, 255, 255, 0.8);
  transition: background 0.3s;

  .card-state {
    height: 30px;
    margin-top: 3px;
    text-align: center;

    img {
      width: 30px;
      height: 30px;
    }

    .card-text {
      padding: 1px 0;
      display: flex;
      justify-content: center;
      align-items: flex-end;
      font-family: @Oswald-Regular;

      .state-integer {
        font-size: 21px;
        font-weight: 400;
        width: 26px;
        text-align: right;
        // height: 28px;
        // line-height: 28px;
      }

      .state-integer-100 {
        width: 36px;
      }

      .state-decimal {
        font-size: 21px;
        width: 17px;
        font-weight: 400;
        text-align: left;
      }

      .suffix {
        font-size: 12px;
        font-weight: 400;
        width: 10px;
        text-align: left;
        padding-bottom: 2px;
      }

      // 单个卡片样式
      .state-integer-onlyone {
        width: 32px;
        font-size: 30px;
      }

      .state-decimal-onlyone {
        width: 15px;
        font-size: 17px;
        padding-bottom: 0;
      }

      .suffix-onlyone {
        width: 19px;
        font-size: 17px;
        padding-bottom: 0;
      }
    }

    .card-text2 {
      height: 28px;
      line-height: 28px;
      padding: 1px 0;
      font-size: 16px;
      letter-spacing: 0;
      text-align: center;
    }

    .card-text-mixed {
      height: 28px;
      padding: 1px 0;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    // 有极风：内容靠底部对齐
    .card-text-mixed-polar {
      align-items: flex-end;
    }

    // 无极风 + 含后缀：基线对齐
    .card-text-mixed-baseline {
      align-items: baseline;
    }
  }

  // 单个卡片温度对齐方式
  .card-state-onlyone .card-text-onlyone {
    align-items: baseline;
  }

  .card-name {
    font-family: @PingFangSC-Regular;
    margin-top: 7px;
    height: 18.5px;
    line-height: 18.5px;
    font-size: 13px;
    text-align: center;
    font-weight: 400;
  }
}

.card-select {
  color: rgba(255, 255, 255, 1);
  background: linear-gradient(180deg, #454b57 0%, #32353c 100%);
  opacity: 1;
  backdrop-filter: blur(33.75px);
  // 65 + 3.5*2 = 72，配合 card-menu 的 align-items: center 与背景条垂直居中
  padding: 3.5px 0px;
  z-index: 10;
}
</style>
<style lang="less">
/* v-html 渲染内容样式（非 scoped，因 v-html 不带 data-v 属性） */
.card-text-mixed,
.card-state .card-text {
  .card-text2 {
    height: 28px;
    line-height: 28px;
    font-size: 16px;
    letter-spacing: 0;
  }
  .state-integer {
    font-family: @Oswald-Regular;
    font-size: 21px;
    font-weight: 400;
    width: 26px;
    text-align: right;
    // height: 28px;
    // line-height: 28px;
  }

  .state-integer-polar {
    font-family: @Oswald-Regular;
    font-size: 21px;
    font-weight: 400;
    text-align: right;
    height: 28px;
    line-height: 28px;
    width: 12px;
  }

  .card-text2-polar {
    padding: 1px 0;
    font-size: 20px;
    letter-spacing: 0;
    line-height: 20px;
    text-align: center;
  }

  .state-integer-100 {
    width: 36px;
  }
  .state-decimal {
    font-family: @Oswald-Regular;
    font-size: 21px;
    font-weight: 400;
    text-align: left;
  }
  .suffix {
    font-size: 12px;
    font-weight: 400;
    text-align: left;
    padding-bottom: 2px;
    margin-left: 3px;
  }
  .state-integer-onlyone {
    width: 32px;
    font-size: 30px;
  }
  .state-decimal-onlyone {
    width: 15px;
    font-size: 17px;
    padding-bottom: 0;
  }
  .suffix-onlyone {
    width: 19px;
    font-size: 17px;
    padding-bottom: 0;
  }
}
</style>
