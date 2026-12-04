<!--
 * @FileDescription: 地暖温度组件（滑条）
 -->
<template>
  <div class="temperature" v-if="hasSetTemperature && isNotHotWaterMode" v-offlineIntercept="store.getters.isNotEvent">
    <JHKBaseCard
      :baseCardInfo="{
        showBottom: true,
      }"
      :isHomePage="true"
      :multiple="true"
    >
      <template #title>
        <div class="temperature-header">
          <span class="temperature-label">{{ title }}</span>
          <span class="temperature-divider" />
          <span class="temperature-value font-bold ping-fang-sc">{{ displayTemperatureValue }}℃</span>
        </div>
      </template>
      <template #bottom>
        <TemperatureSlider
          activeColor="#13BDC0"
          :sliderBarImg="sliderBarImg"
          :minusBtnImage="MINUS_B"
          :plusBtnImage="PLUS_B"
          :powerOnOff="powerOnOff"
          :onlineStatus="onlineStatus"
          :modelFunction="modelFunction"
        />
      </template>
    </JHKBaseCard>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import store from '@/store';
import { JHKBaseCard } from '@/components/jhkui';
import vOfflineIntercept from '@/directives/offlineIntercept';
import BAR_GREY from '@/assets/images/common/slider_bar_grey.png';
import MINUS_B from '@/assets/images/common/minus-b.png';
import PLUS_B from '@/assets/images/common/plus-b.png';
import TemperatureSlider from '@/components/fiveDimensional/TemperatureSlider.vue';
import useSetTemperature from '@/hooks/useFiveDimensional/useSetTemperature';
import { MODECODES } from '@/constants/functionCode';
const props = defineProps({
  columnInfo: {
    type: Object,
    default: () => ({}),
  },
  modelFunction: {
    type: String,
    default: '',
  },
});

const workMode = computed(() => store.state.deviceStatus?.workMode);
const hotWaterModeValue = computed(() => store.getters?.workModeInfo?.workModeType?.[MODECODES.HOTWATER]?.value);

// 非生活热水
const isNotHotWaterMode = computed(() => {
  return +workMode.value !== +hotWaterModeValue.value;
});

const title = computed(() => {
  // 模式支持"地暖+生活热水"则展示"地暖温度"，否则为"温度"
  if (store.getters?.workModeInfo?.workModeType?.[MODECODES.FLOORHEATINGHOTWATER]) {
    return '地暖温度';
  }
  return '温度';
});
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});

const onlineStatus = computed(() => {
  return store.getters.onlineStatus;
});
const {
  supported: hasSetTemperature,
  status: setTemperatureValue,
  statusInfo: setTemperatureInfo,
} = useSetTemperature('setTemperature', props.modelFunction);
console.log('setTemperatureValue', setTemperatureValue);

// 展示温度值："--"显示最小值
const displayTemperatureValue = computed(() => {
  if (!setTemperatureValue.value || setTemperatureValue.value === '--') {
    return setTemperatureInfo.value?.min || '';
  }
  return setTemperatureValue.value;
});
// 关机或离线时使用灰色滑块
const sliderBarImg = computed(() => {
  return !store.getters.powerOnOff || !store.getters.onlineStatus ? BAR_GREY : '';
});
</script>

<style lang="less" scoped>
.temperature {
  margin: 0 16px 12px;
  // 卡片背景覆盖
  /deep/ .jhk-base-card.home-page {
    background: rgba(82, 89, 104, 0.2);
  }
  // 卡片圆角覆盖
  /deep/ .jhk-base-card {
    padding-left: 14px;
    padding-right: 14px;
    border-top: none !important;
  }
}
.temperature-header {
  display: flex;
  align-items: center;
  line-height: normal;
}
.temperature-label {
  font-size: 15px;
  color: #1a1a1a;
}
.temperature-divider {
  width: 1px;
  height: 12px;
  background: rgba(151, 151, 151, 1);
  margin: 0 7px;
  transform: scaleX(0.5);
}
.temperature-value {
  font-size: 14px;
  color: #13bdc0;
}

/deep/.slider-container {
  padding-top: 8px;

  .content-info {
    padding: 0;
  }

  .value-info {
    color: rgba(26, 26, 26, 0.7);
  }

  .footer-info {
    width: 218px;
  }

  .btn-bg,
  .slider-value {
    background: rgba(0, 0, 0, 0.06) !important;
  }
}
</style>
