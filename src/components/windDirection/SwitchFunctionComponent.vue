<template>
  <!-- 开关功能组件 -->
  <div>
    <FunctionCardColumnComponent
      :active="isFunctionOpen"
      :name="functionInfo.title"
      :icon="props.showInfo?.highLightPicUrl || photoInfo[`${functionInfo.code}Off`]"
      :activeIcon="props.showInfo?.defaultPicUrl || photoInfo[`${functionInfo.code}On`]"
      @click="clickBtnAction(functionInfo?.value, functionInfo?.showIsActionsSupported, functionInfo?.code)"
    />
  </div>
</template>
<script setup>
import FunctionCardColumnComponent from '@/components/windDirection/FunctionItem.vue';
import { useStore } from '@/hooks/vueApi.js';
import { computed } from 'vue';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_STATE_RELATIONSHIP } from '@/constants/functionCode';
import {
  checkOnlineOff,
  checkDefault,
  isFloorHeatWindDirectionBlocked,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// const { clickEventLog } = getLoggerFunc();
import { JHKToast } from '@/components/jhkui';

const store = useStore();

const props = defineProps({
  // 展示首页/全部功能页组件
  showHomeComponentType: {
    type: Boolean,
    default: false,
  },
  showInfo: {
    type: Object,
    default: null,
  },
  actionInfo: {
    type: Object,
    default: null,
  },
  tileInfo: {
    type: Object,
    default: null,
  },
  columnInfo: {
    type: Object,
    default: null,
  },
  // 高亮置灰图片列表
  photoInfo: {
    type: Object,
    default: null,
  },
});
// 获取功能编排信息
const deviceFunctions = store.state.deviceFunctions;
const functionView = findFunctionView(deviceFunctions, props.actionInfo?.modelFunction);
const modelFunction = props.actionInfo?.modelFunction;
// 判断接收到的是只读还是可控制
const isReadOnlyFunction = () => {
  if (modelFunction.indexOf('Readonly') !== -1 || !functionView?.action || Object.keys(functionView)?.length === 0) {
    return true;
  }
  return false;
};
const isReadOnly = isReadOnlyFunction();
// 处理功能视图,拿到可控和只读功能视图，仅限功能视图为2个。后期可优化
const modelFunctionList = props.columnInfo?.actionInfo?.modelFunction?.split(',');
const functionCodeInfo = () => {
  let readOnlyFunction = null;
  let controlFunction = null;
  if (isReadOnly) {
    readOnlyFunction = modelFunction;
    controlFunction = modelFunctionList.find((ele) => {
      return ele !== readOnlyFunction;
    });
  } else {
    controlFunction = modelFunction;
    readOnlyFunction = modelFunctionList.find((ele) => {
      return ele !== controlFunction;
    });
  }
  return {
    readOnlyFunction,
    controlFunction,
  };
};
// 只读或可控时，获取另一个功能视图
const controlFunction = functionCodeInfo().controlFunction;
const readOnlyFunction = functionCodeInfo().readOnlyFunction;
const stateCode = FUNCTION_STATE_RELATIONSHIP[controlFunction];
const {
  supported: functionSupported,
  status: functionStatus,
  changeStatusThro,
  actionsSupported: functionActionsSupported,
} = useGetFunctionViewDetail(stateCode, controlFunction);
const {
  supported: functionReadOnlySupported,
  status: functionReadOnlyStatus,
  actionsSupported: functionReadOnlyActionsSupported,
} = useGetFunctionViewDetail(stateCode, readOnlyFunction);
// 名称
const title = props.showInfo?.title;
// 功能是否开启
const isFunctionOpen = computed(() => {
  // 地暖模式下不高亮
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    return false;
  }
  if (functionReadOnlyStatus?.value && functionReadOnlyStatus?.value !== '--') {
    return functionReadOnlyStatus?.value !== '0';
  } else if (functionStatus?.value && functionStatus?.value !== '--') {
    return functionStatus?.value !== '0';
  }
  return false;
});

const functionInfo = computed(() => {
  if (!isReadOnly) {
    if (functionSupported) {
      return {
        active: isFunctionOpen.value,
        code: stateCode,
        title: title,
        // value为点击开关后下次下发指令值，判断功能是否已开启，已开启点击后下发关闭指令即为0，反之，为1
        value: isFunctionOpen.value ? '0' : '1',
        showIsActionsSupported: functionActionsSupported,
        statusValue: functionStatus.value,
      };
    }
  } else {
    if (functionReadOnlySupported) {
      return {
        active: isFunctionOpen.value,
        code: stateCode,
        title: title,
        value: null,
        showIsActionsSupported: functionReadOnlyActionsSupported,
        statusValue: functionReadOnlyStatus.value,
      };
    }
  }
  return {};
});
// const dictionaryLog = {
//   'superRemoteWindSwitch': 'CYF',
//   '3DWindSwitch':'D3_AIR_SUPPLY',
// };
const clickBtnAction = (value, isAction, code) => {
  if (checkOnlineOff() || checkDefault()) {
    return;
  }

  // 判断是否是地暖模式
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    JHKToast({ brandTheme: 'york', message: floorHeatBlockMsg });
    return;
  }

  if (isAction) {
    changeStatusThro(value);
    console.log(code);
    // clickEventLog(REPORT_LOG_CLICK_EVENT[dictionaryLog[code]]);
  } else {
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
  }
};
</script>
<style lang="less" scoped></style>
