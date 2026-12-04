<template>
  <JHKBaseCard class="back-light-card" :baseCardInfo="textInfo" multiple>
    <template #bottom>
      <div class="bottom-box">
        <!-- 有独立自动按钮：自动按钮 + 滑条容器 -->
        <div class="slider-wrapper" v-if="showAutoButton">
          <!-- 自动按钮 -->
          <div class="auto-button" @click="toggleAuto">
            <div class="auto-icon-wrapper" :class="{ active: isAuto }">
              <img class="auto-icon" :src="autoIcon" />
            </div>
            <div class="auto-text" :class="{ 'auto-text-active': isAuto }">自动</div>
          </div>

          <!-- 滑条列：进度条 + 档位文案 -->
          <div class="slider-col">
            <LineControlslder
              @updateValue="updateValue"
              @change="onChange"
              :item-info="textInfo"
              :slider-value="sliderVal"
              :slider-length="manualOptionsLength"
              :is-auto="isAuto"
            />
            <div class="desc-list">
              <div
                v-for="(tip, index) in sliderTips"
                :key="`${tip}-${index}`"
                class="desc-item"
                :class="{ 'desc-item-active': !isAuto && index === sliderVal }"
              >
                {{ tip }}
              </div>
            </div>
          </div>
        </div>

        <!-- 无独立自动按钮：直接显示滑条（档位中包含自动或没有自动功能） -->
        <div class="slider-col" v-else>
          <LineControlslder
            @updateValue="updateValue"
            @change="onChange"
            :item-info="textInfo"
            :slider-value="sliderVal"
            :slider-length="manualOptionsLength"
            :is-auto="isAuto"
          />
          <div class="desc-list">
            <div
              v-for="(tip, index) in sliderTips"
              :key="`${tip}-${index}`"
              class="desc-item"
              :class="{ 'desc-item-active': !isAuto && index === sliderVal }"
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
import { computed } from 'vue';
import { JHKBaseCard } from '@/components/jhkui';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import LineControlslder from '@/pages/lineController/LineControlslider.vue';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { unTrustStatus } from '@/utils/Device/make-trust-status';
import AUTO_IMG from '@/assets/images/common/auto.png';
import AUTO_POPUP_IMG from '@/assets/images/common/auto_select.png';

// const { clickEventLog } = getLoggerFunc();

const textInfo = {
  title: '背光灯亮度',
  showBottom: true,
};

// 背光灯亮度
const {
  status: brightnessStatus,
  options: brightnessOptions,
  changeStatusTemp: brightnessChangeStatusTemp,
  changeStatusThro: brightnessChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.BACKLIGHTBRIGHTNESS, FUNCTION_CODE.BACKLIGHTBRIGHTNESS);

// 背光灯自动开关
const {
  supported: hasAutoSwitch,
  status: autoStatus,
  changeStatusThro: autoChangeStatusThro,
} = useGetFunctionViewDetail(STATE_CODE.BACKLIGHTAUTOSWITCH, FUNCTION_CODE.BACKLIGHTAUTOSWITCH);

// 检查选项中是否有"自动"档位（value为"0"）
const hasAutoInOptions = computed(() => {
  return brightnessOptions?.value?.some(
    (item) => item.value === '0' && (item.name?.includes('自动') || item.code === 'Auto'),
  );
});

// 是否显示自动按钮：有自动开关功能就显示
const showAutoButton = computed(() => {
  return hasAutoSwitch?.value;
});

// 自动模式：BackLightAutoSwitch=1 且 BackLightBrightness=6（实际值）
const isAuto = computed(() => {
  return autoStatus?.value === '1' && brightnessStatus?.value === '6';
});

// 自动图标切换
const autoIcon = computed(() => {
  if (isAuto.value) {
    return AUTO_POPUP_IMG;
  }
  return AUTO_IMG;
});

// 获取手动档位选项（过滤掉"自动"）
const manualOptions = computed(() => {
  const opts = brightnessOptions?.value;
  if (!opts?.length) {
    return [];
  }

  return opts.filter((item) => !(item.value === '0' && (item.name?.includes('自动') || item.code === 'Auto')));
});

// 手动档位数量
const manualOptionsLength = computed(() => {
  return manualOptions.value.length || 6;
});

// 生成档位提示文字（永远只显示手动档位，不显示"自动"）
const sliderTips = computed(() => {
  if (!manualOptions.value.length) {
    return ['低', '中', '高'];
  }

  return manualOptions.value.map((item) => item.name || item.title || '');
});

// 计算滑块位置（滑块永远只对应手动档位，不包括自动）
const sliderVal = computed(() => {
  if (!manualOptions.value.length) {
    return 0;
  }

  const currentValue = brightnessStatus?.value;

  // 自动模式时（实际值为6或自动开关为1），滑块位置为0
  if (isAuto.value || currentValue === '6') {
    return 0;
  }

  // 在手动档位中查找当前值
  // 如果 options 中包含自动，需要转换：实际值0→一档，1→二档...
  // 如果 options 中不包含自动，直接用实际值
  let targetValue = currentValue;
  if (hasAutoInOptions.value) {
    // options中有自动(0)，手动档位是1-6
    targetValue = currentValue;
  } else {
    // options中没有自动，手动档位的value是1-6，需要转换：
    // 实际值0→显示一档(value=1)，实际值1→显示二档(value=2)...
    targetValue = String(Number(currentValue) + 1);
  }

  const index = manualOptions.value.findIndex((item) => item.value === targetValue);

  return index === -1 ? 0 : index;
});

// 切换自动模式（仅在显示独立自动按钮时使用）
const toggleAuto = async () => {
  // 开启自动：设置 AutoSwitch=1 和 Brightness=6
  await autoChangeStatusThro('1');
  await brightnessChangeStatusThro('6');
  unTrustStatus([STATE_CODE.BACKLIGHTAUTOSWITCH, STATE_CODE.BACKLIGHTBRIGHTNESS]);

  // clickEventLog(REPORT_LOG_CLICK_EVENT.BGLD);
};

const updateValue = (val) => {
  if (!manualOptions.value.length) {
    return;
  }
  if (!manualOptions.value[val]) {
    return;
  }

  let actualValue;

  if (hasAutoInOptions.value) {
    // 档位中包含自动，手动档位的value直接是1-6
    actualValue = manualOptions.value[val].value;
  } else {
    // 档位中不包含自动，手动档位的value是1-6，需要转换为实际值0-5
    const displayValue = manualOptions.value[val].value;
    actualValue = String(Number(displayValue) - 1);
  }

  brightnessChangeStatusTemp(actualValue);
};

const onChange = async (val) => {
  if (!manualOptions.value.length) {
    return;
  }
  if (!manualOptions.value[val]) {
    return;
  }

  let actualValue;

  if (hasAutoInOptions.value) {
    // 档位中包含自动，手动档位的value直接是1-6
    actualValue = manualOptions.value[val].value;
  } else {
    // 档位中不包含自动，手动档位的value是1-6，需要转换为实际值0-5
    const displayValue = manualOptions.value[val].value;
    actualValue = String(Number(displayValue) - 1);
  }

  // 手动档位：先关闭自动开关，再设置档位
  if (hasAutoSwitch?.value && autoStatus?.value === '1') {
    await autoChangeStatusThro('0');
    unTrustStatus(STATE_CODE.BACKLIGHTAUTOSWITCH);
  }
  await brightnessChangeStatusThro(actualValue);
  unTrustStatus(STATE_CODE.BACKLIGHTBRIGHTNESS);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.BGLD);
};
</script>
<style scoped lang="less">
.back-light-card {
  border-radius: 20px !important;
  overflow: hidden;
}

.bottom-box {
  display: flex;
  align-items: flex-start;
  margin-top: 14px;
}

.slider-wrapper {
  display: flex;
  align-items: flex-start;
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
    color: rgba(255, 255, 255, 0.6);
    text-align: center;
    font-weight: 400;

    &.auto-text-active {
      color: rgba(255, 255, 255, 0.92);
    }
  }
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
</style>
