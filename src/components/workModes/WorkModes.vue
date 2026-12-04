<template>
  <div
    class="common-functions-column"
    :style="opacityStyle"
    v-if="shouldShowModeList && columnInfoArr?.length > 0 && !(isReadOnly && modeOptions?.length === 1)"
  >
    <FunctionDescription title="模式" :titles="columnInfoArr" />
    <div class="work-modes-box">
      <div class="work-modes-ls" :class="{ expanded: isExpanded, 'has-expand-btn': columnInfoArr.length > 8 }">
        <div :style="getBgWidth" :class="getClass" class="work-modes-ls-ul">
          <template v-for="(item, index) in columnInfoArr">
            <FunctionCard
              v-if="isExpanded || index < 8"
              :item="item"
              :active="item.active"
              @clickBtn="clickBtnAction"
              :key="item.name"
            />
          </template>
        </div>
      </div>
      <div v-if="columnInfoArr.length > 8" class="expand-btn" @click="toggleExpand">
        {{ isExpanded ? '收起' : '展开' }}
        <img :src="ARROW_DOWN" class="arrow-icon" :class="{ rotated: isExpanded }" />
      </div>
    </div>
    <RemindDialog
      :showPopup="showPopup"
      :workMode="status"
      :localStorageKey="localStorageKey"
      @confirm="showPopup = false"
      :message="remindDialogDesc"
      :title="remindDialogTitle"
    />
  </div>
</template>

<script setup>
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import FunctionCard from '@/components/FunctionCard.vue';
import { JHKToast } from '@/components/jhkui';
import { computed, ref } from 'vue';
import { useStore } from '@/hooks/vueApi';
import { checkOnlineOff, checkDefault } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, MODEVALUES, COMMAND } from '@/constants/functionCode';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
import FunctionDescription from '@/components/FunctionDescription.vue';
import RemindDialog from './RemindDialog.vue';
import { getStorage } from '@/utils/handleStorage.js';
import { executeCallbackOperate } from '@/constants/executeCallback';
import ARROW_DOWN from '@/assets/images/common/arrow_down.png';

const props = defineProps({
  columnInfo: {
    type: Object,
    default: () => {
      return {};
    },
  },
});
const localStorageKey = 'work_mode_tip';
// const { clickEventLog } = getLoggerFunc();
const store = useStore();
const opacityStyle = computed(() => {
  return store.getters.opacityStyle;
});

const isExpanded = ref(false);
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

// true: 只读模式；false：可控模式
const isReadOnly = !findFunctionView(store.state.deviceFunctions, FUNCTION_CODE.MODES);
const modeFunctionCode = isReadOnly ? FUNCTION_CODE.MODES_READONLY : FUNCTION_CODE.MODES;
const {
  options: modeOptions,
  actionsSupported: modeActionsSupported,
  changeStatusThro,
  status,
} = useGetFunctionViewDetail('workMode', modeFunctionCode);
const columnInfoTtles = props.columnInfo.tiles;
const columnInfoArr = computed(() => {
  return columnInfoTtles
    ?.map((ele) => {
      const matchedOption = modeOptions.value?.find(
        (item) => item.code == ele.actionInfo.modelCombFunction[0].subFunction,
      );
      return {
        ...matchedOption,
        ...ele,
        changeStatusThro,
        show: matchedOption,
      };
    })
    .filter((_) => _?.showInfo?.title && _?.show);
});

const remindDialogDesc = ref('');
const remindDialogTitle = ref('');
const WORK_MODE_DESC = {
  [MODEVALUES.CoolFreshAir]: {
    message: '开启后，将引入室外新风并降低室内温度，带来更清新的凉爽感。如环境温度较高，建议同时配合空调使用。',
    title: '凉爽新风',
  },
  [MODEVALUES.WarmFreshAir]: {
    message: '开启后，将引入室外新风并提升室内温度，带来舒适的暖意。如环境温度较低，建议同时配合空调使用。',
    title: '温暖新风',
  },
};
// 是否是凉爽新风、温暖新风点击
const isClickMode = ref(false);
const SHOW_DIALOG_VALUES = [+MODEVALUES.CoolFreshAir, +MODEVALUES.WarmFreshAir];
const callback = ({ result, currenInfo, tag, actions }) => {
  const { isSameValue, mode } = currenInfo || {};
  showPopup.value = false;
  const workModeAction = actions?.find((_) => _.command === tag);
  console.log('callback---', workModeAction, currenInfo, tag, actions);

  /**
   * 0：执行成功
   * 1、未记录localStorageKey 记录，凉爽新风/温暖新风
   * 2、不是重复点击: isSameValue在设置tag已做处理
   * 3、凉爽新风/温暖新风 开启
   * 4、执行成功
   * 5、提示文案存在
   * 6、是当前点击值
   */
  const desc = WORK_MODE_DESC?.[mode]?.message;
  const title = WORK_MODE_DESC?.[mode]?.title;

  if (
    tag === COMMAND.MODES &&
    result &&
    !getStorage(`${localStorageKey}${mode}`) &&
    !isSameValue &&
    SHOW_DIALOG_VALUES.includes(+mode) &&
    desc &&
    isClickMode.value &&
    +workModeAction?.params?.modes?.value === +mode
  ) {
    remindDialogDesc.value = desc;
    remindDialogTitle.value = title;
    showPopup.value = true;
  }
  isClickMode.value = false;
};

executeCallbackOperate.addCallback(COMMAND.MODES, callback);

const showPopup = ref(false);
const clickBtnAction = async (value, item) => {
  if (checkOnlineOff() || checkDefault()) {
    return;
  }
  isClickMode.value = SHOW_DIALOG_VALUES.includes(+value) && +status?.value !== +value;
  // clickEventLog(REPORT_LOG_CLICK_EVENT.MODE);
  if (!modeActionsSupported) {
    JHKToast({ brandTheme: 'york', message: '当前模式已设置为不可控状态，请联系服务安装或售后人员' });
    return;
  }
  // 关机状态下，不触弹窗
  const isSameValue = value === status.value || !store.getters.powerOnOff;
  // 设置触发信息
  executeCallbackOperate.setTagCurrenInfo({
    isSameValue: isSameValue,
    tag: COMMAND.MODES,
    mode: value,
  });
  item.changeStatusThro(value);
};

// 不再需要动态计算宽度，使用响应式布局
const getBgWidth = computed(() => {
  return {};
});
const getClass = computed(() => {
  return '';
});

// 判断是否有风向功能（有风向功能时，模式列表不显示，改为显示在风向列表左侧）
const hasWindDirection = computed(() => {
  const deviceFunctions = store.state.deviceFunctions?.functions || [];
  // 确保 deviceFunctions 是数组
  if (!Array.isArray(deviceFunctions)) {
    return false;
  }

  // 检查是否有上下风功能（多个型号）
  const hasUpDownWind = deviceFunctions.some((func) => func.code?.includes('UpDownWind'));

  // 检查是否有左右风功能（多个型号）
  const hasLeftRightWind = deviceFunctions.some((func) => func.code?.includes('LeftRightWindAngle'));

  return hasUpDownWind || hasLeftRightWind;
});

// 是否显示模式列表（没有风向功能时才显示）
const shouldShowModeList = computed(() => {
  return !hasWindDirection.value;
});
</script>

<style lang="less" scoped>
.common-functions-column {
  margin: 0 16px;
  padding: 0 0 10px;
  .work-modes-box {
    border: 0.5px solid;
    background: rgba(82, 89, 104, 0.18);
    border-radius: 20px;
  }
  .work-modes-ls {
    width: 347px;
    min-height: 92px;
    color: #535f77;
    overflow: hidden;
    transition: height 0.3s ease;

    // 默认四个角都有圆角（当没有展开按钮时）
    border-radius: 20px;

    &.expanded {
      height: auto;
    }

    // 当有展开按钮时（超过8个），只保留上方圆角
    &.has-expand-btn {
      border-radius: 20px 20px 0 0;
    }

    .work-modes-ls-ul {
      display: flex;
      flex-wrap: wrap;
      padding: 12px;
      justify-content: flex-start;

      // 使用 margin 实现间距（替代 gap）
      ::v-deep .work-modes-ls-item {
        width: calc((100% - 36px) / 4); // (总宽度 - 3个间距) / 4列
        margin-right: 12px;
        margin-bottom: 12px;

        // 每行第4个不需要右边距
        &:nth-child(4n) {
          margin-right: 0;
        }
      }
    }
  }

  .expand-btn {
    // width: 347px;
    height: 38.5px;
    opacity: 1;
    background: url('@/assets/images/common/bg_expand.png') center / 100% 100% no-repeat;
    backdrop-filter: blur(30.68px);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.92);
    cursor: pointer;
    transition: color 0.3s ease;
    border-radius: 0 0 20px 20px;

    .arrow-icon {
      width: 10px;
      height: 6px;
      transition: transform 0.3s ease;
      margin-left: 6px;

      &.rotated {
        transform: rotate(180deg);
      }
    }

    &:hover {
      color: rgba(255, 255, 255, 0.9);
    }
  }
}
</style>
