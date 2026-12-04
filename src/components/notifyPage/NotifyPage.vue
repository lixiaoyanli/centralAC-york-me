<!-- 消息栏目组件（离线、滤网复位、设备故障） -->
<template>
  <div>
    <div
      class="notify-container-columns"
      v-if="(!isOnline || isShowFault || isExemptFault || isShowFilter || isVentilationStatusFault) && offTip"
    >
      <div class="notify-container">
        <!-- 滤网、3D风故障消息栏 -->
        <div class="filter" v-if="notifyInfo.show && isOnlineAndNoFault && !isExemptFault && offTip">
          <div class="filter-left" @click="notifyInfo.func">
            <img class="bin" :src="Bin" alt="" />
            <span class="stausText">{{ notifyInfo.text }}</span>
          </div>
          <div class="filter-right" @click="notifyInfo.func">
            <span class="view-text">去查看</span>
          </div>
          <img v-if="notifyInfo.showCancel" class="cancel" :src="Cancel" alt="" @click.stop="toOffTip" />
        </div>
        <!-- 故障消息栏 -->
        <div
          class="faultCentral"
          v-if="(isShowFault || isVentilationStatusFault) && isOnline"
          :key="isShowFault && isVentilationStatusFault"
        >
          <div class="fault-left" @click="toFaultCentralACDetail">
            <img class="bin" :src="Fault" alt="" />
            <span v-if="isShowFault">
              <span v-if="!isAfterSalele" class="stausText">设备故障（{{ faultCode }}）</span>
              <span v-else-if="isHomeAdmin" class="stausText">
                设备故障（{{ faultCode }}）已上报售后中心，稍后将有售后人员与您联系
              </span>
              <span v-else class="stausText">
                设备故障（{{ faultCode }}）已上报售后中心，稍后将有售后人员与家庭管理员联系
              </span>
            </span>
            <span class="stausText" v-else>新风模块故障，功能不可用</span>
          </div>
          <div v-if="isShowRight" class="fault-right" @click="toFaultCentralACDetail">
            <span class="view-text">点击查看解决方案</span>
          </div>
          <img v-if="isShowRight" class="toFault" :src="Run" alt="" />
        </div>
        <!-- 豁免故障消息栏（灰色） -->
        <JHKWarningCard
          v-if="isExemptFault && isOnlineAndNoFault && exemptFaultName"
          class="exempt-fault-card"
          type="info"
          :text="exemptFaultName"
          :showArrow="true"
          @click="toFaultCentralACDetail"
        />
        <!-- 离线消息栏 -->
        <div class="offLine" v-if="!isOnline" @click="toOnlineDetail">
          <div class="left">
            <img class="bin" :src="Fault" alt="" />
            <span class="stausText">{{ onlineText }}</span>
          </div>
          <img v-if="isReconnect" class="run" :src="Run" alt="" />
        </div>
      </div>
    </div>
    <!-- 定时提醒条（滤网待更换、故障等消息栏下方） -->
    <TimerReminderBanner />
  </div>
</template>

<script setup>
import Bin from '@/assets/images/notify/filter_bin.png';
import Run from '@/assets/images/notify/filter_run.png';
import Fault from '@/assets/images/notify/fault_bin.png';
import Cancel from '@/assets/images/notify/filter_cancel.png';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { computed, ref, watch } from 'vue';
import { useRouter } from '@/hooks/vueApi.js';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
import { getFaultDetail } from '@/api/central.js';
import { FAULT_DEVICE, FAULT_FUNCTIONSHIP } from '@/pages/fault/Utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { offlineGuidePage } from '@/utils/native/interface';
import _global from '@/utils/global';
import store from '@/store';
import { VENTILATIONWINDSWITCH_FAULT, VENTILATIONWINDSWITCH_FAULT_TEXT } from '@/constants/constants';
import { JHKWarningCard } from '@/components/jhkui';
import TimerReminderBanner from '@/components/powerStatus/TimerReminderBanner.vue';
import { normalizeFilterState } from '@/pages/filter/costants.js';

// const { clickEventLog } = getLoggerFunc();
const router = useRouter();
defineProps({
  columnInfo: {
    type: Object,
  },
});
// 是否去掉提示框
const offTip = ref(true);
const isOnline = computed(() => {
  return store.getters.onlineStatus;
});

// 滤网和芯体和湿膜
const { status: filterValue } = useGetFunctionViewDetail(
  STATE_CODE.FILTER_STATUS,
  FUNCTION_CODE.FILTER_STATUS,
);
const { status: coreBodyValue } = useGetFunctionViewDetail(
  STATE_CODE.COREBODYSTATUS,
  FUNCTION_CODE.COREBODYSTATUS,
);
const { status: wetFilmValue } = useGetFunctionViewDetail(
  STATE_CODE.WETFILMSTATUS,
  FUNCTION_CODE.WETFILMSTATUS,
);

// 新风故障
const { status: ventilationFaultStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFAULT,
  FUNCTION_CODE.VENTILATIONFAULT,
);

// 故障
const { supported: support, status: faultCentralValue } = useGetFunctionViewDetail(
  STATE_CODE.FAULT_STATUS,
  FUNCTION_CODE.FAULT_STATUS,
);

// 初效滤网
const { status: ventilationFilterStatus } = useGetFunctionViewDetail(
  STATE_CODE.VENTILATIONFILTERSTATUS,
  FUNCTION_CODE.VentilationFilterStatus,
);
// 高效滤网
const { status: efficientVentilationFilterStatus } =
  useGetFunctionViewDetail(STATE_CODE.EFFICIENTVENTILATIONFILTERSTATUS, FUNCTION_CODE.EfficientVentilationFilterStatus);
// 回风粗效滤网
const { status: returnAirFilterValue } = useGetFunctionViewDetail(
  STATE_CODE.RETURN_AIR,
  FUNCTION_CODE.RETURN_AIR,
);

// 滤网状态值：新接入设备的 10/11/12 归一为 0/1/2
const filterStates = computed(() => {
  return [
    filterValue,
    ventilationFilterStatus,
    efficientVentilationFilterStatus,
    returnAirFilterValue,
    coreBodyValue,
    wetFilmValue,
  ].map((status) => normalizeFilterState(status?.value));
});

// 判断滤网状态是否显示滤网提示
const isShowFilter = computed(() => {
  // 所有滤网均为三状态：状态 >= 1 时需要清洁或更换
  return filterStates.value.some((state) => state && +state >= 1);
});

const filterTip = computed(() => {
  const actions = [];

  // 所有滤网均为三状态（0=正常, 1=需清洁, 2=需更换）
  filterStates.value.forEach((state) => {
    if (state === '1') {
      actions.push('待清洁');
    } else if (state === '2') {
      actions.push('待更换');
    }
  });

  // 去重
  const uniqueActions = [...new Set(actions)];

  // 单个滤网时与详情页一样按实际状态展示待清洁或待更换
  return `滤网${uniqueActions.join('、')}`;
});
// 判断故障状态状态是否显示故障提示（排除豁免情况）
const isShowFault = computed(() => {
  return (
    support?.value &&
    faultCentralValue?.value &&
    faultCentralValue?.value === '1' &&
    store.state.deviceStatus?.[STATE_CODE.FAULT_EXEMPT_STATUS] !== '1'
  );
});
// 判断是否为豁免故障状态
const isExemptFault = computed(() => {
  return (
    support?.value &&
    faultCentralValue?.value &&
    faultCentralValue?.value === '1' &&
    store.state.deviceStatus?.[STATE_CODE.FAULT_EXEMPT_STATUS] === '1'
  );
});
// 豁免故障名称
const exemptFaultName = computed(() => {
  return store.state.faultInfo?.defectName || '';
});
// 在线且无非豁免故障且无新风故障（公共条件）
const isOnlineAndNoFault = computed(() => {
  return isOnline.value && !isShowFault.value && !isVentilationStatusFault.value;
});
// 支持新风，是否是新风故障
const isVentilationStatusFault = computed(() => {
  return ventilationFaultStatus?.value === VENTILATIONWINDSWITCH_FAULT;
});
const toFilterDetail = () => {
  // clickEventLog(REPORT_LOG_CLICK_EVENT.FILTER_TOCLEANED);
  router.push('FilterDetailPage');
};
const toOffTip = () => {
  offTip.value = false;
};
const isAfterSalele = computed(() => {
  return store.getters.isAfterSale && store.getters.isAfterSaleShow;
});
const isHomeAdmin = computed(() => {
  return store.getters.isHomeAdmin;
});
const isShowRight = computed(() => {
  return !isAfterSalele.value || (!isShowFault.value && isVentilationStatusFault.value);
});
const toFaultCentralACDetail = () => {
  // clickEventLog(REPORT_LOG_CLICK_EVENT.DEVICE_FAULT);
  if (isShowRight.value) {
    router.push('FaultDetailPage');
  }
  // if (isAfterSalele.value) return;
};
const reconnectDevices = [
  // York 多联机彩屏线控器
  ['connector.device.type.MultiACWireController', 'YCWA17NCWQ'],
  // York VRV WiFi 线控器
  ['connector.device.type.VRVWifiWireController', 'YCWA15NCWQ/BQ'],
  // 约克小方空气盒子
  ['connector.device.type.detector.airQuality', 'YADA115CCQ'],
];
const categoryCode = _global.data.deviceInfo?.detail?.categoryCode;
const productCode = _global.data.deviceInfo?.detail?.product?.code;
const isReconnect = computed(() => {
  return reconnectDevices.find((i) => i[0] === categoryCode && i[1] === productCode);
});
const onlineText = computed(() => {
  return isReconnect?.value ? '设备已离线，请查看联网帮助' : '设备已离线，App不可控制';
});
// 查看详情
const toOnlineDetail = async () => {
  if (!isReconnect?.value) {
    return;
  }
  const result = await offlineGuidePage();
  if (result?.needUpdate) {
    router.push({ path: '/OfflinePage' });
  }
};

const notifyInfo = computed(() => {
  const filterFaultInfo = {
    text: filterTip.value,
    func: toFilterDetail,
  };
  if (isShowFilter.value) {
    return {
      ...filterFaultInfo,
      show: true,
      showCancel: true,
    };
  }
  return {
    show: false,
    showCancel: false,
    text: '',
    func: () => {},
  };
});

// 故障信息请求
const getFault = async (faultCode, isVentilationFault) => {
  try {
    if (isShowFault.value || isExemptFault.value) {
      const faultInfo = {};
      const res = await getFaultDetail(faultCode);
      faultInfo.defectName = res.data?.payload?.commonFault?.faultName;
      faultInfo.reason = res.data?.payload?.commonFault?.faultDesc;
      faultInfo.defectCode = faultCode;
      store.commit('setFaultInfo', faultInfo);
      return;
    } else if (isVentilationFault) {
      store.commit('setFaultInfo', {
        defectName: VENTILATIONWINDSWITCH_FAULT_TEXT.defectName,
        reason: VENTILATIONWINDSWITCH_FAULT_TEXT.reason,
      });
    }
  } catch (error) {
    console.log(error, 'error');
  }
};
const { currentOption: currentfault } = useGetFunctionViewDetail(
  FAULT_FUNCTIONSHIP[FAULT_DEVICE[categoryCode]],
  FAULT_DEVICE[categoryCode],
);
const faultCode = computed(() => {
  return currentfault?.value?.code;
});

watch(
  [() => faultCode.value, () => isVentilationStatusFault?.value],
  ([newVal, isVentilationFault]) => {
    getFault(newVal, isVentilationFault);
  },
  { immediate: true },
);
</script>

<style lang="less" scoped>
.notify-container-columns {
  .notify-container {
    display: flex;
    .faultCentral,
    .offLine,
    .filter {
      width: 319px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 16px;
      padding: 11px 12px 10.5px;
    }
    .exempt-fault-card {
      width: 319px;
      margin: 0 auto;
    }
    .left,
    .fault-left,
    .filter-left {
      flex: 1;
      height: 100%;
      display: flex;
      align-items: center;
      .bin {
        display: inline-block;
        width: 16px;
        height: 16px;
        margin-right: 6px;
      }
      .stausText {
        font-size: 13px;
        color: #ffffff;
        font-weight: 400;
        line-height: 18.5px;
      }
    }
    .filter-right {
      display: flex;
      align-items: center;
      margin-left: 12px;
      margin-right: 8px;
      .view-text {
        font-size: 13px;
        color: #ffffff;
        font-weight: 400;
        line-height: 18.5px;
      }
    }
    .cancel {
      display: inline-block;
      width: 16px;
      height: 16px;
    }
    .filter {
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(5px);
    }
    .faultCentral {
      background: rgba(255, 49, 65, 0.4);
      backdrop-filter: blur(5px);
      .fault-right {
        display: flex;
        align-items: center;
        margin-left: 12px;
        margin-right: 8px;
        .view-text {
          font-size: 13px;
          color: #ffffff;
          font-weight: 400;
          line-height: 18.5px;
        }
      }
      .toFault {
        display: inline-block;
        width: 10px;
        height: 16px;
      }
    }
    .offLine {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(214, 37, 51, 0.4);
      .run {
        display: inline-block;
        width: 10px;
        height: 16px;
      }
    }
  }
}
</style>
