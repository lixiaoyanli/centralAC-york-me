<template>
  <div>
    <!-- 指示灯亮度（无极） -->
    <JHKBaseCard class="pilot-light-card" :baseCardInfo="pilotLampInfo" multiple>
      <template #bottom>
        <div class="bottom-box">
          <!-- 有自动开关：显示自动按钮 + 滑块 -->
          <div class="slider-wrapper" v-if="hasPilotAutoSwitch">
            <!-- 自动按钮 -->
            <div class="auto-button" @click="togglePilotAuto">
              <div class="auto-icon-wrapper" :class="{ active: isPilotAuto }">
                <img class="auto-icon" :src="pilotAutoIcon" />
              </div>
              <div class="auto-text">自动</div>
            </div>

            <!-- 滑块 -->
            <div class="slider-col" :class="{ 'is-auto': isPilotAuto }">
              <BaseSliderApolar
                :value="+pilotBrightnessStatus || 1"
                :min="+pilotBrightnessStatusInfo?.min || 1"
                :max="+pilotBrightnessStatusInfo?.max || 100"
                :step="+pilotBrightnessStatusInfo?.step || 1"
                @updateValue="pilotUpdateValue"
                @change="pilotBrightnessChange"
                :disabledSlider="isPilotAuto"
                class="slider-apolar"
              >
                <template #minValue>
                  {{ pilotLampInfo.sliderDesc[0] }}
                </template>
                <template #maxValue>
                  {{ pilotLampInfo.sliderDesc[1] }}
                </template>
              </BaseSliderApolar>
            </div>
          </div>

          <!-- 无自动开关：直接显示滑块 -->
          <BaseSliderApolar
            v-else
            :value="+pilotBrightnessStatus || 1"
            :min="+pilotBrightnessStatusInfo?.min || 1"
            :max="+pilotBrightnessStatusInfo?.max || 100"
            :step="+pilotBrightnessStatusInfo?.step || 1"
            @updateValue="pilotUpdateValue"
            @change="pilotBrightnessChange"
            class="slider-apolar"
          >
            <template #minValue>
              {{ pilotLampInfo.sliderDesc[0] }}
            </template>
            <template #maxValue>
              {{ pilotLampInfo.sliderDesc[1] }}
            </template>
          </BaseSliderApolar>
        </div>
      </template>
    </JHKBaseCard>

    <!-- 背光亮度（无极） -->
    <JHKBaseCard class="backlight-card" :baseCardInfo="backlightInfo" multiple>
      <template #bottom>
        <div class="bottom-box">
          <!-- 有自动开关：显示自动按钮 + 滑块 -->
          <div class="slider-wrapper" v-if="hasBacklightAutoSwitch">
            <!-- 自动按钮 -->
            <div class="auto-button" @click="toggleBacklightAuto">
              <div class="auto-icon-wrapper" :class="{ active: isBacklightAuto }">
                <img class="auto-icon" :src="backlightAutoIcon" />
              </div>
              <div class="auto-text">自动</div>
            </div>

            <!-- 滑块 -->
            <div class="slider-col" :class="{ 'is-auto': isBacklightAuto }">
              <BaseSliderApolar
                :value="+backlightStatus || 1"
                :min="+backlightStatusInfo?.min || 1"
                :max="+backlightStatusInfo?.max || 100"
                :step="+backlightStatusInfo?.step || 1"
                @updateValue="backlightUpdateValue"
                @change="backlightChange"
                :disabledSlider="isBacklightAuto"
                class="slider-apolar"
              >
                <template #minValue>
                  {{ backlightInfo.sliderDesc[0] }}
                </template>
                <template #maxValue>
                  {{ backlightInfo.sliderDesc[1] }}
                </template>
              </BaseSliderApolar>
            </div>
          </div>

          <!-- 无自动开关：直接显示滑块 -->
          <BaseSliderApolar
            v-else
            :value="+backlightStatus || 1"
            :min="+backlightStatusInfo?.min || 1"
            :max="+backlightStatusInfo?.max || 100"
            :step="+backlightStatusInfo?.step || 1"
            @updateValue="backlightUpdateValue"
            @change="backlightChange"
            class="slider-apolar"
          >
            <template #minValue>
              {{ backlightInfo.sliderDesc[0] }}
            </template>
            <template #maxValue>
              {{ backlightInfo.sliderDesc[1] }}
            </template>
          </BaseSliderApolar>
        </div>
      </template>
    </JHKBaseCard>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { JHKBaseCard } from '@/components/jhkui';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import BaseSliderApolar from '@/components/base/BaseSliderApolar';
import { unTrustStatus } from '@/utils/Device/make-trust-status';
import AUTO_IMG from '@/assets/images/common/auto.png';
import AUTO_POPUP_IMG from '@/assets/images/common/auto_select.png';

// const { clickEventLog } = getLoggerFunc();

// 指示灯亮度信息
const pilotLampInfo = {
  title: '指示灯亮度',
  sliderDesc: ['暗', '亮'],
  showBottom: true,
};

// 指示灯亮度（无极）
const {
  status: pilotBrightnessStatus,
  statusInfo: pilotBrightnessStatusInfo,
  changeStatusTemp: pilotBrightnessChangeStatusTemp,
  changeStatusThro: pilotBrightnessChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.PILOTLIGHTBRIGHTNESS_STEPLESS, FUNCTION_CODE.PILOTLIGHTBRIGHTNESS_STEPLESS);

// 指示灯自动开关
const {
  supported: hasPilotAutoSwitch,
  status: pilotAutoStatus,
  changeStatusThro: pilotAutoChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.PILOTLIGHTAUTOSWITCH, FUNCTION_CODE.PILOTLIGHTAUTOSWITCH);

// 指示灯是否自动模式
const isPilotAuto = computed(() => {
  return pilotAutoStatus?.value === '1';
});

// 指示灯自动图标
const pilotAutoIcon = computed(() => {
  if (isPilotAuto.value) {
    return AUTO_POPUP_IMG;
  }
  return AUTO_IMG;
});

// 切换指示灯自动模式
const togglePilotAuto = async () => {
  const newValue = isPilotAuto.value ? '0' : '1';

  await pilotAutoChangeStatusThro(newValue);
  unTrustStatus(STATE_CODE.PILOTLIGHTAUTOSWITCH);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.ZSD);
};

const pilotUpdateValue = (val) => {
  pilotBrightnessChangeStatusTemp(`${val}`);
};

const pilotBrightnessChange = (value) => {
  pilotBrightnessChangeStatusThro(`${value}`);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.ZSD);
};

// 背光亮度信息
const backlightInfo = {
  title: '背光亮度',
  sliderDesc: ['暗', '亮'],
  showBottom: true,
};

// 背光亮度（无极）
const {
  status: backlightStatus,
  statusInfo: backlightStatusInfo,
  changeStatusTemp: backlightChangeStatusTemp,
  changeStatusThro: backlightChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.BACKLIGHT_STEPLESS, FUNCTION_CODE.BACKLIGHT_STEPLESS);

// 背光自动开关
const {
  supported: hasBacklightAutoSwitch,
  status: backlightAutoStatus,
  changeStatusThro: backlightAutoChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.BACKLIGHTAUTOSWITCH, FUNCTION_CODE.BACKLIGHTAUTOSWITCH);

// 背光是否自动模式
const isBacklightAuto = computed(() => {
  return backlightAutoStatus?.value === '1';
});

// 背光自动图标
const backlightAutoIcon = computed(() => {
  if (isBacklightAuto.value) {
    return AUTO_POPUP_IMG;
  }
  return AUTO_IMG;
});

// 切换背光自动模式
const toggleBacklightAuto = async () => {
  const newValue = isBacklightAuto.value ? '0' : '1';

  // 在发送命令之前标记状态不可信
  unTrustStatus(STATE_CODE.BACKLIGHTAUTOSWITCH);

  await backlightAutoChangeStatusThro(newValue);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.BGLD);
};

const backlightUpdateValue = (val) => {
  backlightChangeStatusTemp(`${val}`);
};

const backlightChange = (value) => {
  backlightChangeStatusThro(`${value}`);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.BGLD);
};
</script>

<style scoped lang="less">
.pilot-light-card,
.backlight-card {
  border-radius: 20px !important;
  overflow: hidden;
}
.backlight-card {
  margin-top: 12px;
}

.bottom-box {
  margin-top: 14px;
}

.slider-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  margin-left: -3px;
}

.auto-button {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  margin-right: 8px;
  cursor: pointer;

  .auto-icon-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 39px;
    height: 39px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.14);
    box-shadow: inset 0px -2px 3px 0px rgba(255, 255, 255, 0.04);
    transition: all 0.3s;

    .auto-icon {
      width: 30px;
      height: 30px;
    }

    &.active {
      background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
      box-shadow: none;
    }
  }

  .auto-text {
    height: 18.5px;
    line-height: 18.5px;
    margin-top: 4px;
    font-size: 13px;
    color: #ffffff;
    text-align: center;
    font-weight: 400;
  }
}

.slider-col {
  flex: 1;
  min-width: 0;

  &.is-auto {
    opacity: 0.55;
  }
}

.slider-apolar {
  padding: 0 !important;

  /deep/.content-info {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .min-value,
    .max-value {
      width: auto;
      font-size: 12px;
      line-height: 16px;
      color: #8e8e93;
    }

    .slider-value {
      flex: 1;
      margin: 0 12px;
    }
  }
}
</style>
