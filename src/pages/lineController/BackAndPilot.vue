<!-- 非无极 -->
<template>
  <JHKBaseCard class="back-and-pilot-card" :baseCardInfo="textInfo" multiple>
    <template #right>
      <van-switch
        v-if="supportedSwitch"
        :value="!!+switchStatusLocal"
        size="24px"
        active-color="#d4a373"
        inactive-color="rgba(255,255,255,0.2)"
        @input="switchClick"
      />
    </template>
    <template #bottom v-if="isSliderShow">
      <div class="bottom-box" :class="{ iswater: !showAuto }">
        <!-- 自动列：图标占位，文案在下方对齐 -->
        <div v-if="showAuto" class="auto-col">
          <div class="auto-icon" :class="{ active: isAutoLocal }" @click="switchAutoClick">
            <span class="auto-icon-text">A</span>
          </div>
          <div class="auto-label">自动</div>
        </div>

        <!-- 滑条列：进度条 + 档位文案 -->
        <div class="slider-col">
          <LineControlslder
            @updateValue="updateValue"
            @change="onChange"
            :item-info="textInfo"
            :slider-value="sliderVal"
            :slider-length="mockBrightnessOptions.length"
            :is-auto="isAutoLocal"
          />
          <div class="desc-list">
            <div
              v-for="(tip, index) in sliderTips"
              :key="`${tip}-${index}`"
              class="desc-item"
              :class="{ 'desc-item-active': !isAutoLocal && index === sliderVal }"
            >
              {{ tip }}
            </div>
          </div>
        </div>
      </div>
    </template>
  </JHKBaseCard>
</template>
<script setup>
import store from '@/store';
import { computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { unTrustStatus } from '@/utils/Device/make-trust-status';
import LineControlslder from '@/pages/lineController/LineControlslider.vue';
import { JHKBaseCard } from '@/components/jhkui';

const textInfo = {
  title: '背光和指示灯亮度',
  sliderDesc: ['低', '中低', '中高', '高'],
  showBottom: true,
};

// 开关
const {
  supported: supportedSwitch,
  status: switchStatus,
  changeStatusThro: switchChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.PILOTLIGHTSWITCH, FUNCTION_CODE.PILOTLIGHTSWITCH);
// 运行指示灯滑条
const {
  status: brightnessStatus,
  options: brightnessOptions,
  changeStatusTemp: brightnessChangeStatusTemp,
  changeStatusThro: brightnessChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.PILOTLIGHTBRIGHTNESS, FUNCTION_CODE.PILOTLIGHTBRIGHTNESS);
// 自动亮度
const {
  supported: supportedAuto,
  status: pilotStatus,
  changeStatusThro: autoChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.PILOTLIGHTAUTOSWITCH, FUNCTION_CODE.PILOTLIGHTAUTOSWITCH);

const showAuto = computed(() => !!supportedAuto?.value);
const isAutoLocal = computed(() => pilotStatus?.value === '1');
const switchStatusLocal = computed(() => switchStatus?.value);
const sliderTips = computed(() => {
  const opts = brightnessOptions?.value;
  if (opts?.length) {
    const names = opts.map((item) => item.name || item.title || item.label || item.text || '').filter(Boolean);
    if (names.length) {
      return names;
    }
  }
  return textInfo.sliderDesc;
});
const sliderVal = computed(() => {
  if (isAutoLocal.value) {
    return 0;
  }
  const index = brightnessOptions?.value?.findIndex((item) => {
    return item.value === brightnessStatus?.value;
  });
  return index === -1 ? 0 : index;
});
const isSliderShow = computed(() => {
  if (!supportedSwitch?.value) {
    return true;
  } else if (switchStatus?.value === '1') {
    return true;
  } else {
    return false;
  }
});

const switchClick = (checked) => {
  const value = checked ? '1' : '0';
  switchChangeStatusThro(value);
  store.commit('setDeviceStatusItem', {
    code: STATE_CODE.PILOTLIGHTBRIGHTNESS,
    value: '2',
  });
};

const switchAutoClick = () => {
  autoChangeStatusThro('1');
  unTrustStatus(STATE_CODE.PILOTLIGHTBRIGHTNESS);
};

const updateValue = (val) => {
  const value = brightnessOptions?.value[val].value;
  brightnessChangeStatusTemp(value);
};

const onChange = async (val) => {
  const value = brightnessOptions?.value[val].value;
  const result = await brightnessChangeStatusThro(value);
  unTrustStatus(STATE_CODE.PILOTLIGHTAUTOSWITCH);
  if (result && supportedAuto?.value) {
    store.commit('setDeviceStatusItem', {
      code: STATE_CODE.PILOTLIGHTAUTOSWITCH,
      value: '0',
    });
  }
};
</script>
<style scoped lang="less">
.back-and-pilot-card {
  border-radius: 20px !important;
  overflow: hidden;
}

.bottom-box {
  display: flex;
  align-items: flex-start;
  margin-top: 14px;
}

.auto-col {
  width: 44px;
  margin-right: 12px;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.auto-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  &.active {
    border-color: #d4a373;
    background: rgba(212, 163, 115, 0.18);
  }

  .auto-icon-text {
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
    line-height: 1;
  }
}

.auto-label {
  margin-top: 8px;
  font-size: 12px;
  line-height: 16px;
  color: #8e8e93;
  text-align: center;
}

.slider-col {
  flex: 1;
  min-width: 0;
  padding-top: 4px;
}

.desc-list {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-top: 10px;
  box-sizing: border-box;
}

.desc-item {
  flex: 0 0 auto;
  font-size: 12px;
  line-height: 16px;
  color: rgba(255, 255, 255, 0.6);
  white-space: nowrap;

  &:first-child {
    text-align: left;
  }

  &:last-child {
    text-align: right;
  }

  &.desc-item-active {
    color: rgba(255, 255, 255, 0.92);
  }
}

.iswater {
  .slider-col {
    width: 100%;
  }
}
</style>
