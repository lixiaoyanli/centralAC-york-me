import {
  filterStatus,
  filterStatusByValue,
  isValidStateValue,
  replaceValidStateValue,
} from '@/utils/Device/make-trust-status';
import { FAULT_DEVICE, FAULT_FUNCTIONSHIP } from '@/pages/fault/Utils';
import { reduce as $LoReduce } from 'lodash-es';
import { FREEZE_REMINDER_BUSINESSCODE, FREEZEPROOFING_STATUS } from '@/constants/commonConstants';
import { initFunctionMapAndStateMap } from '@/utils/Device/analysis/init';

const mutations = {
  setAppStatus(state, appStatus) {
    state.appStatus = {
      ...state.appStatus,
      ...appStatus,
    };
  },
  setDateTime(state, dateTime) {
    state.dateTime = {
      ...state.dateTime,
      ...dateTime,
    };
  },
  setNetwork(state, network) {
    state.network = network;
  },
  setWebViewInfo(state, webViewInfo) {
    state.webViewInfo = webViewInfo;
  },
  setDeviceInfo(state, deviceInfo) {
    state.deviceInfo = deviceInfo;
  },
  setDeviceColumns(state, value) {
    state.deviceColumns = value;
  },
  setDeviceFunctions(state, value) {
    state.deviceFunctions = value;
    // 初始化功能视图解析
    const { functionMap, stateMap } = initFunctionMapAndStateMap(value);
    state.functionMap = functionMap;
    state.stateMap = stateMap;
  },
  setDeviceControl(state, value) {
    state.deviceControl = value;
  },
  setDeviceStatus(state, value) {
    state.deviceStatus = filterStatusByValue(value);
  },
  setDeviceStatusItem(state, payload) {
    const _deviceStatus = state.deviceStatus;
    const value = payload.value.toString();
    if (!isValidStateValue(value)) {
      return;
    }
    _deviceStatus[payload.code] = value;
    state.deviceStatus = { ..._deviceStatus };
  },
  aldehydeASppendDeviceStatus(state, value) {
    state.deviceStatus = { ...state.deviceStatus, ...filterStatus(value) };
  },
  appendDeviceStatus(state, value) {
    // 警告和故障正常情时，不该发的字段
    const alarmCodeList = [FAULT_FUNCTIONSHIP[FAULT_DEVICE[state.deviceInfo?.categoryCode]], 'fault'];
    const stateInit = $LoReduce(
      state.deviceStatus,
      (result, value, key) => {
        return alarmCodeList.includes(key) ? result : { ...result, [key]: value };
      },
      {},
    );
    state.deviceStatus = replaceValidStateValue({
      ...stateInit,
      ...filterStatus(value),
    });
  },
  appendTrustedDeviceStatus(state, value) {
    state.deviceStatus = {
      ...state.deviceStatus,
      ...filterStatusByValue(value),
    };
  },
  // 四季养生睡眠，后期需要优化
  setRefreshRestorativeSleepCurve(state, value) {
    state.refreshRestorativeSleepCurve = value;
  },
  setWindDirectionTile(state, value) {
    state.windDirectionTile = value;
  },
  setShowNameDialog(state, value) {
    state.showNameDialog = value;
  },
  // 云定时列表更新信息
  setTimedInfo(state, value) {
    state.timedInfo = value;
  },
  // 云定时全量列表缓存
  setCloudTimerList(state, value) {
    state.cloudTimerList = Array.isArray(value) ? value : [];
  },
  // 24小时云定时更新信息,taskType等于-1时，表示当前无定时(取消定时后赋值)，等于1获取开机云定时,等于2获取关机云定时
  setTimedContent(state, payload) {
    if (payload?.taskType === -1) {
      state.timedContent.onTimed = {};
      state.timedContent.offTimed = {};
    } else if (payload?.taskType === 1) {
      state.timedContent.onTimed = { ...payload.timedContent };
    } else if (payload?.taskType === 2) {
      state.timedContent.offTimed = { ...payload.timedContent };
    }
  },
  // 全部常用功能tiles存储,提供全部页面使用
  setAllCommonFuntionTiles(state, value) {
    state.allCommonFuntionTiles = value;
  },
  setResourceFileList(state, value) {
    state.resourceFileList = value;
  },
  setWindSpeedFlag(state, value) {
    state.windSpeedFlag = {
      ...state.windSpeedFlag,
      ...value,
    };
  },
  setExtInfo(state, value) {
    state.extInfo = value;
  },
  setFilterArray(state, value) {
    state.filterArray = value;
  },
  setReportBase(state, value) {
    state.report = value;
  },
  setInfo(state, value) {
    state.info = value;
  },
  setRemoveDeviceId(state, value) {
    state.removeDeviceId = value;
  },
  setPreTimerInfo(state, value) {
    state.preTimerInfo = value;
  },
  setHomeDetail(state, value) {
    state.homeDetail = value;
  },
  setFaultInfo(state, value) {
    state.faultInfo = value;
  },
  setPdfInstructionCode(state, value) {
    state.pdfInstructionCode = value;
  },
  setAfterSale(state, value) {
    state.afterSale = value;
  },
  setAddressServe(state, value) {
    state.addressServe = value;
  },
  setCurrentHome(state, currentHome = {}) {
    state.currentHome = {
      ...state.currentHome,
      ...currentHome,
    };
  },
  setCanShortAddShortcut(state, value) {
    state.canShortAddShortcut = value;
  },
  setCenterDeviceInfo(state, value) {
    state.centerDeviceInfo = value;
  },
  setFreezeProofingInfo(state, value) {
    const freezeProofingItem =
      value?.find((item) => {
        return (
          item?.businessCode === FREEZE_REMINDER_BUSINESSCODE && FREEZEPROOFING_STATUS.includes(item?.receiveNotify)
        );
      }) || {};
    state.freezeProofingInfo = {
      ...freezeProofingItem,
      // 如果存在businessCode，认为有数据
      isShow: !!freezeProofingItem?.businessCode,
      status: freezeProofingItem?.receiveNotify,
    };
  },
  setFreezeProofingInfoItem(state, payload) {
    state.freezeProofingInfo = {
      ...state.freezeProofingInfo,
      ...payload,
    };
  },

  setIsFirstChartHistoryRequest(state, value) {
    state.isFirstChartHistoryRequest = value;
  },
  setChartLogId(state, value) {
    state.chartLogId = value;
  },
  setChartContent(state, value) {
    state.chartContent = value;
  },
  setAiPopupInfo(state, value) {
    state.aiPopupInfo = value;
  },
  setAirQualityList(state, value) {
    state.airQualityList = value;
  },
  setWarmAreaSetting(state, newWarmAreaSetting = {}) {
    console.log('温区相关信息：\n', newWarmAreaSetting);
    state.warmAreaSetting = {
      ...state.warmAreaSetting,
      ...newWarmAreaSetting,
      isDefault: false,
    };
  },
  setSetting(state, newSetting = {}) {
    state.setting = {
      ...state.setting,
      ...newSetting,
    };
  },
  setPreHistoryRoute(state, value) {
    state.preHistoryRoute = value;
  },
  setIsPowerOnFirstChartHistoryRequest(state, value) {
    state.isPowerOnFirstChartHistoryRequest = value;
  },
  setAiGoodAirPowerOn(state, value) {
    state.isAiGoodAirPowerOn = value;
  },
  setPreSceneTimerInfo(state, value) {
    state.preSceneTimerInfo = value;
  },
  setPreFloorHeatTimerList(state, value) {
    state.preFloorHeatTimerList = value;
  },
  // 设置云缓存数据
  setCloudCacheData(state, value) {
    state.allCloudCacheData = value;
  },
};
export default mutations;
