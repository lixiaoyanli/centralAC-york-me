<template>
  <div class="line-controller">
    <NavBar>控制器设置</NavBar>
    <div class="line-controller-content">
      <!-- 根据设备功能动态显示设置项 -->

      <!-- 童锁 -->
      <div class="line-card" v-if="hasKeyLock">
        <KeyLock />
      </div>

      <!-- 无极调速模式：指示灯和背光灯使用无极调节 -->
      <template v-if="isSteplessMode">
        <div class="line-card">
          <BackAndPilotStepless />
        </div>
      </template>

      <!-- 分档模式：使用传统的分档调节 -->
      <template v-else>
        <!-- 指示灯亮度（分档）- 当有指示灯或背光灯功能时显示，标题为合并后的名称 -->
        <div class="line-card" v-if="hasPilotLightBrightness || hasBackLightBrightness">
          <PilotLightBrightness :use-merged-title="hasBackLightBrightness" />
        </div>
      </template>

      <!-- 触控音 -->
      <div class="line-card" v-if="hasTouchSound">
        <TouchSoundSwitch />
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { useStore } from '@/hooks/vueApi.js';
import NavBar from '@/components/base/NavBar.vue';
import TouchSoundSwitch from '@/pages/lineController/TouchSoundSwitch';
import KeyLock from './KeyLock.vue';
import PilotLightBrightness from './PilotLightBrightness.vue';
import BackAndPilotStepless from './BackAndPilotStepless.vue';
import { FUNCTION_CODE } from '@/constants/functionCode';

const store = useStore();

// 从设备功能列表中检查是否支持某个功能
const checkFunctionSupport = (functionCode) => {
  // deviceFunctions.functions 是功能数组
  const functions = store.state.deviceFunctions?.functions;

  if (!functions || !Array.isArray(functions)) {
    return false;
  }

  const result = functions.some((func) => func && func.code === functionCode);
  return result;
};

// 检查是否支持无极调速模式
// 如果设备支持无极指示灯亮度，则优先使用无极模式
const isSteplessMode = computed(() => {
  return checkFunctionSupport(FUNCTION_CODE.PILOTLIGHTBRIGHTNESS_STEPLESS);
});

// 童锁
const hasKeyLock = computed(() => {
  return checkFunctionSupport(FUNCTION_CODE.KEYLOCK);
});

// 指示灯亮度（分档）
const hasPilotLightBrightness = computed(() => {
  return checkFunctionSupport(FUNCTION_CODE.PILOTLIGHTBRIGHTNESS);
});

// 背光灯亮度（分档）
const hasBackLightBrightness = computed(() => {
  return checkFunctionSupport(FUNCTION_CODE.BACKLIGHTBRIGHTNESS);
});

// 触控音
const hasTouchSound = computed(() => {
  return checkFunctionSupport(FUNCTION_CODE.TOUCHSOUNDSWITCH);
});
</script>
<style lang="less">
.line-controller {
  height: 100%;
  background: #222426;
  --component-base-card-background: #2b2e32;
  --component-base-card-hairline: transparent;
  --component-base-card-top-txt-color: #ffffff;
  --component-base-card-right-txt-color: #8e8e93;
  --component-base-card-card-bottom-txt-color: #8e8e93;
  --component-switch-active-background: #d4a373;
  --component-switch-unactive-background: rgba(255, 255, 255, 0.2);

  .nav-bar-container {
    width: 100% !important;
    background: #222426 !important;
  }

  .line-controller-content {
    width: 347px;
    margin: 12px auto 0;
    display: flex;
    flex-direction: column;
  }

  .line-card {
    border-radius: 20px;
    overflow: hidden;
    margin-top: 12px;
  }

  .line-card:first-child {
    margin-top: 0;
  }

  .jhk-base-card {
    background: rgba(82, 89, 104, 0.18) !important;
    backdrop-filter: blur(30.68px);
    border-radius: 20px !important;
    padding: 15px 20px !important;
  }

  .jhk-base-card.multiple-card::after {
    display: none !important;
  }

  .card-top-title {
    color: rgba(255, 255, 255, 0.92) !important;
    font-size: 16px !important;
  }

  .card-bottom {
    color: rgba(255, 255, 255, 0.6) !important;
  }

  .van-switch--on {
    background-color: #d4a373 !important;
  }

  .van-switch {
    background-color: rgba(255, 255, 255, 0.2);
  }
}
</style>
