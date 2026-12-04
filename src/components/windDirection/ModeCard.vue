<template>
  <div>
    <div v-if="shouldShow" class="mode-card" :class="{ active: isActive }" @click="handleClick">
      <div class="mode-card-icon-wrapper">
        <img class="mode-card-icon" :src="currentModeIcon" alt="" />
      </div>
      <span class="mode-card-text">{{ modeCardText }}</span>
    </div>

    <!-- 模式选择弹窗 -->
    <JHKPopup
      :showPopUp="showModePopup"
      title="模式"
      :showConfirmBtn="false"
      :showCancelBtn="false"
      :closeable="true"
      brandTheme="york"
      className="dark-wind-direction-popup"
      @onCancel="showModePopup = false"
    >
      <template #middle-content>
        <div class="mode-grid">
          <FunctionItemSquare
            v-for="item in modeList"
            :key="item.value"
            :name="item.showInfo.title"
            :icon="item.showInfo.defaultPicUrl"
            :activeIcon="item.showInfo.highLightPicUrl"
            :active="item.active"
            :ignoreOnlineStatus="true"
            @click="handleSelectMode(item)"
          />
        </div>
      </template>
    </JHKPopup>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useStore } from '@/hooks/vueApi';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE } from '@/constants/functionCode';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
// import { JHKPopup } from '@/components/jhkui';
import { JHKPopup, JHKToast } from '@/components/jhkui';
import FunctionItemSquare from './FunctionItemSquare';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// const { clickEventLog } = getLoggerFunc();

const store = useStore();

// 模式弹窗显示状态
const showModePopup = ref(false);

// 模式列表
const modeList = ref([]);

// 判断是否有模式功能
const hasModeFunction = computed(() => {
  const deviceFunctions = store.state.deviceFunctions?.functions || [];
  if (!Array.isArray(deviceFunctions)) {
    return false;
  }
  return deviceFunctions.some(
    (func) => func.code === FUNCTION_CODE.MODES || func.code === FUNCTION_CODE.MODES_READONLY,
  );
});

const isReadOnly = !findFunctionView(store.state.deviceFunctions, FUNCTION_CODE.MODES);
const modeFunctionCode = isReadOnly ? FUNCTION_CODE.MODES_READONLY : FUNCTION_CODE.MODES;

// 获取模式相关数据
const {
  options: modeOptions,
  changeStatusThro: changeStatusThroValue,
  status: currentMode,
  actionsSupported: modeActionsSupported,
} = useGetFunctionViewDetail('workMode', modeFunctionCode);

// 从 control 接口（deviceColumns）中获取模式网络图片
// 模式 tile 的 typeCode 为 FUNCTION_ENUM，通过 modelCombFunction 的 subFunction 与模式 code 关联
const modeTileShowInfoMap = computed(() => {
  const map = {};
  const columns = store.state.deviceColumns?.columns || [];
  columns.forEach((column) => {
    (column.tiles || []).forEach((tile) => {
      let comb = tile?.actionInfo?.modelCombFunction;
      if (typeof comb === 'string') {
        try {
          comb = JSON.parse(comb);
        } catch (e) {
          comb = [];
        }
      }
      if (!Array.isArray(comb)) {
        return;
      }
      comb.forEach((entry) => {
        if ([FUNCTION_CODE.MODES, FUNCTION_CODE.MODES_READONLY].includes(entry.function) && tile.showInfo?.title) {
          map[entry.subFunction] = tile.showInfo;
        }
      });
    });
  });
  return map;
});

// 模式列表 - 只显示 control 接口中返回的模式
const computedModeList = computed(() => {
  if (!modeOptions.value) {
    return [];
  }

  const list = modeOptions.value
    .map((mode) => {
      const showInfo = modeTileShowInfoMap.value[mode.code];
      // 只保留 control 接口中存在的模式
      if (!showInfo) {
        return null;
      }

      const item = {
        ...mode,
        active: mode.value === currentMode.value,
        changeStatusThro: changeStatusThroValue,
        showInfo,
      };
      return item;
    })
    .filter((item) => item !== null && item.showInfo?.title);
  return list;
});

// 同步到导出的 modeList
watch(
  computedModeList,
  (newList) => {
    modeList.value = newList;
  },
  { immediate: true },
);

// 是否显示模式卡片
const shouldShow = computed(() => {
  return hasModeFunction.value && modeList.value.length > 0;
});

// 当前模式信息
const currentModeInfo = computed(() => {
  const current = modeList.value.find((item) => item.active) || modeList.value[0];
  return current;
});

// 是否激活状态
const isActive = computed(() => {
  return currentModeInfo.value && store.getters.powerOnOff && store.getters.onlineStatus;
});

// 当前模式图标
const currentModeIcon = computed(() => {
  const info = currentModeInfo.value;
  if (!info) {
    return '';
  }

  // 开机在线时显示高亮图标（黄色），关机或离线时显示默认图标（白色）
  if (isActive.value) {
    return info?.showInfo?.highLightPicUrl || info?.showInfo?.defaultPicUrl || '';
  } else {
    return info?.showInfo?.defaultPicUrl || info?.showInfo?.highLightPicUrl || '';
  }
});

// 模式卡片文字
const modeCardText = computed(() => {
  const info = currentModeInfo.value;
  if (!info) {
    return '模式';
  }
  const text = `模式 | ${info.showInfo.title}`;
  return text;
});

// 点击事件
const handleClick = () => {
  showModePopup.value = true;
};

// 选择模式
const handleSelectMode = (item) => {
  // 检查模式是否可控
  if (!modeActionsSupported) {
    JHKToast({ brandTheme: 'york', message: '当前模式已设置为不可控状态，请联系服务安装或售后人员' });
    return;
  }

  changeStatusThroValue?.(item.value);
  showModePopup.value = false;
  // clickEventLog(REPORT_LOG_CLICK_EVENT.WORK_MODE);
};
</script>

<style lang="less" scoped>
.mode-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;
  padding: 0 14px;

  .mode-card-icon-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 56px;
    height: 56px;
    background: linear-gradient(180deg, #525968cc 0%, #52596833 100%);
    border-radius: 50%;
    margin: 0 0 6px;
    transition: all 0.3s;

    .mode-card-icon {
      width: 26px;
      height: 26px;
    }
  }

  .mode-card-text {
    display: inline-block;
    height: 16.5px;
    line-height: 16px;
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    font-weight: 400;
    white-space: nowrap;
    transition: all 0.3s;
  }

  // 选中态样式
  &.active {
    .mode-card-icon-wrapper {
      opacity: 0.9;
      background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
    }

    .mode-card-text {
      color: #ffffff;
    }
  }
}

.mode-grid {
  display: flex;
  flex-wrap: wrap;
  margin: 0 16px;
  margin-top: 3px;
}
</style>
