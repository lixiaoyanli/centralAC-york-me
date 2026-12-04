// 五维相关功能视图获取
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import useMultiFunctionView from '@/hooks/useFiveDimensional/useMultiFunctionView';
import { ref } from 'vue';
import store from '@/store';
import { JHKToast } from '@/components/jhkui';
import { findFunctionView } from '@/hooks/useDeviceColumnsView/utils';
import { RUNNING_STATUS, CATEGORY_CODE } from '@/constants/commonConstants';
import { PRODUCTCODE, AUTO_DEHUMIDIFICATION_VALUE, MODEVALUES, FUNCTION_CODE } from '@/constants/functionCode';
import { OFF_LINE_TEXT } from '@/constants/constants';
import { controlPower } from '@/utils/Device/mutex/controlPower';

export function useGetFunctionViewDetail(stateCode, functionCode) {
  const supported = ref(false);
  const deviceFunctionView = useDeviceFunctionView(functionCode);
  const { [stateCode]: fv } = deviceFunctionView;
  if (fv && fv.support !== false) {
    const {
      state: { status, statusInfo, currentOption, options },
      actions: actions,
    } = fv;
    supported.value = true;

    if (actions && actions.support !== false) {
      const {
        changeStatus: changeStatus,
        changeStatusNoCheckMutex: changeStatusNoCheckMutex,
        changeStatusThro: changeStatusThro,
        changeStatusTemp,
        changeStatusDebounce,
      } = actions;
      return {
        supported,
        status,
        statusInfo,
        currentOption,
        options,
        changeStatus,
        changeStatusNoCheckMutex,
        changeStatusThro,
        changeStatusTemp,
        changeStatusDebounce,
        functionView: deviceFunctionView?.functionView,
        actionsSupported: true,
      };
    }
    return {
      supported,
      status,
      statusInfo,
      currentOption,
      options,
      functionView: deviceFunctionView?.functionView,
      actionsSupported: false,
    };
  }
  return {};
}

// 多功能视图获取
export function useGetMultiFunctionViewDetail(windSpeedFunctionCode, switchFunctionCode) {
  const supported = ref(false);
  const multiFv = useMultiFunctionView(windSpeedFunctionCode, switchFunctionCode);
  // console.log('useGetMultiFunctionViewDetail----multiFunctionView');
  // console.log(multiFv);
  if (multiFv && multiFv?.support !== false) {
    const {
      actions: actions,
      switchFunctionView: { hasSwitchValue, switchValue },
      windSpeedFunctionView: { hasAutoWind, autoWind, hasWindSpeed, windSpeed },
    } = multiFv;
    supported.value = true;
    if (actions && actions.support !== false) {
      const { changeStatusNoCheckMutex, changeStatusThro, changeStatusTemp } = actions;
      return {
        supported,
        hasSwitchValue,
        switchValue,
        hasAutoWind,
        autoWind,
        hasWindSpeed,
        windSpeed,
        changeStatusNoCheckMutex,
        changeStatusThro,
        changeStatusTemp,
        actionsSupported: true,
      };
    }
    return {
      supported,
      hasSwitchValue,
      switchValue,
      hasAutoWind,
      autoWind,
      hasWindSpeed,
      windSpeed,
      actionsSupported: false,
    };
  }
  return {};
}

// 判断是否离线
export function checkOnlineOff() {
  // console.log('设备状态', store.getters.onlineStatus);
  if (!store.getters.onlineStatus) {
    JHKToast({ brandTheme: 'york', message: OFF_LINE_TEXT });
    return true;
  } else {
    return false;
  }
}
// 判断是否故障
export function checkDefault() {
  // console.log('故障状态', store.getters.defaultStatus);
  if (store.getters.defaultStatus) {
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    return true;
  } else {
    return false;
  }
}
// 判断自清洁是否开启
export function checkClean(v = undefined) {
  if (store.getters.cleanStatus) {
    if (v) {
      JHKToast({ brandTheme: 'york', message: `自清洁功能已开启，无法设置${v}` });
      return true;
    }
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    return true;
  } else {
    return false;
  }
}
// 判断地板干燥是否开启
export function checkFloorDrying(v = undefined) {
  if (store.getters.floorDrying) {
    if (v) {
      JHKToast({ brandTheme: 'york', message: `地板干燥已开启，无法设置${v}` });
      return true;
    }
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    return true;
  } else {
    return false;
  }
}

// 判断地暖是否开启
export function checkUnderfloorHeating(v = undefined) {
  if (store.getters.underfloorHeating) {
    if (v) {
      JHKToast({ brandTheme: 'york', message: `地暖模式下，无法设置${v}` });
      return true;
    }
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    return true;
  } else {
    return false;
  }
}

// 判断高温除菌是否开启
export function checkHotSterilize(v) {
  if (store.getters.hotSterilize) {
    //节能功能已开启，无法设置${v}
    JHKToast({ brandTheme: 'york', message: `高温除菌功能已开启，无法设置${v}` });
    return true;
  } else {
    return false;
  }
}

// 判断自然风是否开启（仅在烘房除醛中使用）
export function checkNatureWind(v) {
  if (store.getters.natureWind) {
    JHKToast({ brandTheme: 'york', message: `自然风功能已开启，无法设置${v}` });
    return true;
  } else {
    return false;
  }
}

// 判断开关机，不下发指令
export function checkPower() {
  if (!store.getters.powerOnOff) {
    JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    return true;
  } else {
    return false;
  }
}
export function checkPowerOff() {
  if (!store.getters.powerOnOff) {
    controlPower();

    return true;
  }
  return false;
}

// 判断线控器模式/温度/风量锁定
export function isFunctionFixed(functionCode) {
  if (functionCode) {
    const supported = findFunctionView(store.state.deviceFunctions, functionCode);
    if (supported) {
      return true;
    }
  }
  return false;
}
// 判断是否OTA锁定
export function controlLockStatus() {
  if (store.getters.controlLockStatus) {
    JHKToast({ brandTheme: 'york', message: '固件版本更新期间，此功能不可使用' });
    return true;
  } else {
    return false;
  }
}

// 户水wifi线控器,判断是否是防冻状态,并且不可使用其他功能
export function isWaterAntiFreezeAndUncontrollablel() {
  if (store.state?.deviceStatus?.antifreezingControlLockStatus === RUNNING_STATUS) {
    JHKToast({ brandTheme: 'york', message: '防冻模式下，无法执行该操作' });
    return true;
  }
  return false;
}
// 判断是否是璀璨线控器
export function isCentralACHitachi() {
  if (store.state?.deviceInfo?.categoryCode === CATEGORY_CODE.centralAC_hitachi) return true;
  return false;
}
// 判断是否是舒润水温线控器
export function isShuRun() {
  if (
    store.state?.deviceInfo?.categoryCode === CATEGORY_CODE.wifi_line_controller &&
    store.state?.deviceInfo?.productCode === PRODUCTCODE.WATERMODELTEMPCONTROLLER
  )
    return true;
  return false;
}
// 地暖模式下风速操作限制检查
// 当前非地暖模式 → 可操作；地暖模式+健康开 → 可操作；地暖模式+健康关 → 不可操作
export function isFloorHeatWindSpeedBlocked() {
  const deviceFunctions = store.state.deviceFunctions;
  const deviceStatus = store.state?.deviceStatus;
  const workMode = deviceStatus?.workMode;
  const FLOOR_HEAT_MODE_VALUES = [MODEVALUES.FloorHeating];
  // 当前不在地暖模式 → 可操作
  if (!FLOOR_HEAT_MODE_VALUES.includes(workMode)) {
    return '';
  }
  // 地暖模式下，检查健康功能是否开启
  const hasHealth = findFunctionView(deviceFunctions, FUNCTION_CODE.HEALTH_MODE_SWITCH);
  if (hasHealth && deviceStatus?.healthModeSwitch === '1') {
    return '';
  }
  return '地暖模式运行中，不支持调节风速';
}

// 地暖模式下风向操作限制检查
export function isFloorHeatWindDirectionBlocked() {
  const deviceStatus = store.state?.deviceStatus;
  const workMode = deviceStatus?.workMode;
  const FLOOR_HEAT_MODE_VALUES = [MODEVALUES.FloorHeating];
  if (!FLOOR_HEAT_MODE_VALUES.includes(workMode)) {
    return '';
  }
  return '地暖模式下，无法设置风向';
}

// 是否是自动除湿+地暖除湿
export function isDehumidification() {
  const workMode = store.state?.deviceStatus?.workMode;
  if (workMode === AUTO_DEHUMIDIFICATION_VALUE) {
    return '当前处于自动除湿模式，请先切换工作模式，再调节温度';
  }
  if (workMode === MODEVALUES.FloorHeatingAndDehumidification) {
    return '当前处于除湿+地暖模式，请先切换工作模式，再调节温度';
  }
  if (workMode === MODEVALUES.AllTimeDehumidification) {
    return '当前处于四季除湿模式，请先切换工作模式，再调节温度';
  }
  return '';
}
