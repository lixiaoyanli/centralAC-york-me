<template>
  <div :class="['ventilation-wind-switch', isPopupCard ? 'popup-card' : '']">
    <template v-if="!isFault">
      <JHKBoxSwitch
        class="switch-div"
        :wind-list="ventilationWindSwitchOptions"
        @selectWind="clickCleanAirSwitch"
        :isPopupCard="isPopupCard"
      />
    </template>
    <div v-else :class="['fault-content', { 'font-bold ping-fang-sc': isPopupCard }]" @click="faultClick">
      <div class="ventilation-wind-fault-icon">
        <img alt="" :src="imgSrc" />
      </div>
      <div class="fault-text font-bold ping-fang-sc">新风模块故障</div>
    </div>
  </div>
</template>
<script setup>
import JHKBoxSwitch from '@/components/base/JHKBoxSwitch.vue';
import {
  useGetFunctionViewDetail,
  checkOnlineOff,
  checkDefault,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import ventilationWindFaultImg from '@/assets/images/fiveDimensional/ventilationWindFault.png';
import ventilationWindFaultPopupImg from '@/assets/images/popup/ventilationWindFault.png';
import { JHKToast } from '@/components/jhkui';
import { VENTILATIONWINDSWITCH_FAULT } from '@/constants/constants';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';

// const { clickEventLog } = getLoggerFunc();

const props = defineProps({
  powerOnOff: {
    type: Boolean,
    default: true,
  },
  onlineStatus: {
    type: Boolean,
    default: true,
  },
  currentTiles: {
    type: Object,
    default() {
      return {};
    },
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
});
const imgSrc = computed(() => {
  return props.isPopupCard ? ventilationWindFaultPopupImg : ventilationWindFaultImg;
});
const { status: ventilationWindSwitchValue, changeStatusThro: ventilationWindSwitchChange } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONWINDSWITCH,
  FUNCTION_CODE.VentilationWindSwitch,
);

// 新风故障
const { status: ventilationFaultStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFAULT,
  FUNCTION_CODE.VENTILATIONFAULT,
);
const isFault = computed(() => {
  return ventilationFaultStatus?.value === VENTILATIONWINDSWITCH_FAULT;
});
const faultClick = () => {
  if (checkOnlineOff() || checkDefault()) {
    return;
  }
  JHKToast({ brandTheme: 'york', message: '新风模块故障，新风功能不可用' });
};

const clickCleanAirSwitch = async (code, value) => {
  ventilationWindSwitchChange(value);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.VENTILATIONWINDSWITCH);
};
// 开启时关闭按钮高亮，关闭时开启按钮高亮
const ventilationWindSwitchOptions = computed(() => {
  return [
    {
      value: '1',
      code: 'ventilationWindSwitch',
      name: '开启',
      stateName: '开启',
      commandName: '开启',
      active: ventilationWindSwitchValue?.value === '1',
    },
    {
      value: '0',
      code: 'closeVentilation',
      name: '关闭',
      stateName: '关闭',
      commandName: '关闭',
      active: ventilationWindSwitchValue?.value !== '1',
    },
  ];
});
</script>
<style lang="less" scoped>
.ventilation-wind-switch {
  position: relative;
}

.fault-content {
  display: flex;
  justify-content: center;
  font-size: 18px;
  color: #ffffff;
  letter-spacing: 0;
  align-items: center;
  height: 26.5px;
  margin-top: 45px;
}
.ventilation-wind-fault-icon {
  width: 26.5px;
  height: 26.5px;
  margin-right: 8px;

  img {
    display: block;
    width: 100%;
  }
}

// AI好空气
.popup-card {
  .fault-content {
    font-size: 16px;
    color: #1a1a1a;
    margin-top: 89px;
  }
}
</style>
