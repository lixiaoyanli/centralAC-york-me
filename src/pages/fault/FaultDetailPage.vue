<template>
  <div class="filter-container">
    <div class="top-content">
      <NavBar :close="false">故障排除</NavBar>
      <div class="middleList">
        <div class="faultContent">
          <div class="name" :class="{ 'no-code-name': !(isShowFault || defectCode) }">故障名称：{{ defectName }}</div>
          <div class="code" v-if="isShowFault || defectCode">故障码：{{ defectCode }}</div>
        </div>
        <div class="reason" v-if="reason" v-html="`${reason}`" />
      </div>
    </div>
    <div class="reset">
      <div class="rest-bottom">
        <JHKButton @click="reportFix" size="large" class="bottom-btn bottom-btn-outline">一键报修</JHKButton>
        <JHKButton @click="callPhone" size="large" class="bottom-btn bottom-btn-primary" type="primary">
          电话客服
        </JHKButton>
      </div>
      <div class="ios-safe-bottom-10" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeUnmount, computed } from 'vue';
import { JHKToast } from '@/components/jhkui';
import { callFault, openServices } from '@/utils/native/interface';
import NavBar from '@/components/base/NavBar.vue';
import _global from '@/utils/global';
import { FAULT_DEVICE, FAULT_FUNCTIONSHIP } from '@/pages/fault/Utils.js';
import { getFaultDetail } from '@/api/central.js';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { VENTILATIONWINDSWITCH_FAULT, VENTILATIONWINDSWITCH_FAULT_TEXT } from '@/constants/constants';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { JHKButton } from '@/components/jhkui';

// const { clickEventLog } = getLoggerFunc();
// 判断categoryCode区分中央空调和新风机
const categoryCode = _global.data?.query?.categoryCode;
const { currentOption: currentfault } = useGetFunctionViewDetail(
  FAULT_FUNCTIONSHIP[FAULT_DEVICE[categoryCode]],
  FAULT_DEVICE[categoryCode],
);
// 故障码
const defectCode = ref('');
const defectName = ref('');
const reason = ref('');

const timer = null;
const showErrorMessage = (faultCode) => {
  clearTimeout(timer);
  if (+faultCode) {
    JHKToast({ brandTheme: 'york', message: '查询失败' });
    // 如果返回是 '',0,--等则认为是非故障，2s后返回智控页
  } else {
    JHKToast({ brandTheme: 'york', message: '故障已解除' });
    // 暂时屏蔽 返回
    // timer = setTimeout(() => {
    //   window.history.back();
    // }, 2000);
  }
};
onBeforeUnmount(() => clearTimeout(timer));
// 故障
const { supported: support, status: faultCentralValue } = useGetFunctionViewDetail(
  STATE_CODE.FAULT_STATUS,
  FUNCTION_CODE.FAULT_STATUS,
);

// 判断故障状态状态是否显示故障提示
const isShowFault = computed(() => {
  return support?.value && faultCentralValue?.value && faultCentralValue?.value === '1';
});

// 新风故障
const { status: ventilationFaultStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFAULT,
  FUNCTION_CODE.VENTILATIONFAULT,
);

// // 是否是新风故障
const isVentilationStatusFault = computed(() => {
  return ventilationFaultStatus?.value === VENTILATIONWINDSWITCH_FAULT;
});

// 问题原因云端接口
const getFault = async (faultCode, isVentilationFault) => {
  if (isShowFault.value) {
    try {
      const res = await getFaultDetail(faultCode);
      if (res.data?.payload?.status === 'SUCCESS') {
        defectName.value = res.data?.payload?.commonFault?.faultName;
        reason.value = res.data?.payload?.commonFault?.faultDesc;
        defectCode.value = faultCode;
        return;
      }
      // 接口查询失败时，使用物模型数据
      defectCode.value = currentfault?.value?.code || faultCode;
      defectName.value = currentfault?.value?.name || '';
      reason.value = '';
      // showErrorMessage(faultCode);
      return false;
    } catch (error) {
      // 接口异常时，使用物模型数据
      defectCode.value = currentfault?.value?.code || faultCode;
      defectName.value = currentfault?.value?.name || '';
      reason.value = '';
      // showErrorMessage(faultCode);
      return false;
    }
  }
  if (isVentilationFault) {
    defectName.value = VENTILATIONWINDSWITCH_FAULT_TEXT.defectName;
    reason.value = VENTILATIONWINDSWITCH_FAULT_TEXT.reason;
    defectCode.value = '';
    return false;
  }
  showErrorMessage();
};

watch(
  [() => currentfault?.value?.code, () => isVentilationStatusFault?.value],
  ([newVal, isVentilationFault]) => {
    getFault(newVal, isVentilationFault);
  },
  {
    immediate: true,
  },
);

const callPhone = () => {
  // clickEventLog({
  //   ...REPORT_LOG_CLICK_EVENT.REMOVE_FAULT,
  //   objectname: '400-6206-607',
  // });
  callFault('4006206607');
};
const reportFix = () => {
  // clickEventLog(REPORT_LOG_CLICK_EVENT.REPAIR);
  const serviceRemark =
    defectCode?.value && defectName?.value ? `【故障代码${defectCode?.value}】${defectName?.value}` : '';
  openServices({ categoryCode, serviceRemark });
};
</script>
<style lang="less" scoped>
.filter-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #222426;
  color: #ffffff;
  box-sizing: border-box;

  /deep/ .nav-bar-container {
    width: 100%;
    background: #222426;
  }

  .top-content {
    flex: auto;
    overflow: auto;
  }

  .middleList {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 10px 20px 0;
    box-sizing: border-box;

    .faultContent {
      position: relative;
      border-radius: 20px;
      width: 347px;
      height: 144.5px;
      padding: 20px 88px 0 20px;
      overflow: hidden;
      margin: 0 auto 20px;
      box-sizing: border-box;
      background: url('@/assets/images/common/falut.png') no-repeat right center;
      background-size: auto 100%;
      display: flex;
      flex-direction: column;

      .name {
        position: relative;
        z-index: 1;
        flex: 1;
        line-height: 24px;
        font-family: @PingFangSC-Medium;
        font-size: 16px;
        color: #ffffff;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .code {
        position: absolute;
        bottom: 24px;
        left: 20px;
        right: 88px;
        z-index: 1;
        line-height: 22px;
        letter-spacing: 0;
        font-family: @PingFangSC-Regular;
        font-size: 15px;
        color: #ffffff;
        font-weight: 400;
      }
    }

    .reason {
      padding: 0 4px;
      line-height: 1.6;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.55);
      font-family: @PingFangSC-Regular;
      font-weight: 400;
    }
  }

  .reset {
    flex: 0;
    width: 100%;
    padding: 12px 20px 20px;
    box-sizing: border-box;
    background: #222426;

    .rest-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }
}

.bottom-btn {
  width: 161.5px !important;
  border-radius: 62px !important;
}

.bottom-btn:nth-child(1) {
  margin-right: 12px !important;
}

.bottom-btn:active::before {
  opacity: 0 !important;
}

.bottom-btn-outline.jhk-button {
  background: transparent !important;
  background-image: none !important;
  color: #ffffff !important;
  // border: 0.5px solid rgba(255, 255, 255, 0.4) !important;
  box-shadow: none !important;
}

.bottom-btn-primary.jhk-button--primary {
  background: none !important;
  background-image: linear-gradient(180deg, #f2c585 0%, #d19744 100%) !important;
  color: #1c1c1e !important;
  border: none !important;
  box-shadow: none !important;
}

.no-code-name {
  min-height: 56px !important;
  margin-bottom: 0 !important;
  display: flex !important;
  align-items: center !important;
}
</style>
