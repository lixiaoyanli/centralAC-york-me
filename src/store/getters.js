import { find as $LoFind, keyBy as $LoKeyBy } from 'lodash-es';
import { AC_TYPE, PIPE_THICK_LABEL, STORE_MODELE_NAMESPACES, ACTIVE_AFTER_SALE } from '@/store/types';
import { getRealPixil } from '@/utils/style-tools';
import { ON_POWEROF_LIST, RUNNING_STATUS } from '@/constants/commonConstants';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { getAttributes } from '@/utils/modelUtils';
import { CATEGORY_CODE } from '@/constants/commonConstants';
import { WIDGETS_TEMPLATE_ID } from '@/constants/constants';
import { WATER_MODE_VALUE, FLOORHEATING_LIST, MODE_VALUE } from '@/hooks/useFiveDimensional/useSetTemperature';

/**
 * 判断当前设备是否为空气盒子。
 * 使用 CATEGORY_CODE.AIR_BOX 判断设备类型。
 * @param {Object} state vuex state
 * @returns {boolean}
 */
function checkAirBoxDevice(state) {
  return state.deviceInfo?.detail?.categoryCode === CATEGORY_CODE.AIR_BOX;
}

const getters = {
  isNetConnected(state) {
    return state.network?.connected ?? false;
  },
  isNetDisconnected(state, getters) {
    return !getters.isNetConnected;
  },
  statusBarHeight(state) {
    // 如果原生端添加了safepadding,H5就不需要使用statusBar的高度了。
    if (state.webViewInfo?.addTopSafePadding) {
      return 0;
    }
    return state.webViewInfo?.statusBar?.height ?? 0;
  },
  navBarHeight(_state, getters) {
    return getters.statusBarHeight + getRealPixil(44);
  },
  statusBarStyle(_state, getters) {
    const height = getters.statusBarHeight;
    return {
      paddingTop: height + 'px',
    };
  },
  controlPageStlye(state, getters) {
    const pageInfo = state.deviceColumns;
    // console.log(pageInfo);
    const backgroundImage = pageInfo?.backgroundImage;
    const backgroundColor = pageInfo?.backgroundColor;

    const status = getters['_devic_attributes_/powerStatus/status'] || state.deviceStatus?.powerStatus;
    const onlineStatus = getters['_devic_attributes_/onlineStatus/status'] || state.deviceStatus?.onlineStatus;
    const isNoPowerStatus = ON_POWEROF_LIST.includes(state?.deviceInfo?.categoryCode);
    if (onlineStatus === '1') {
      if (status === '1' || isNoPowerStatus) {
        return {
          backgroundImage: `url(${backgroundImage?.devicePowerOnPicUrl})`,
          backgroundColor: backgroundColor?.devicePowerOnColor,
        };
      } else {
        return {
          backgroundImage: `url(${backgroundImage?.devicePowerOffPicUrl})`,
          backgroundColor: backgroundColor?.devicePowerOffColor,
        };
      }
    } else {
      return {
        backgroundImage: `url(${backgroundImage?.deviceOffLinePicUrl})`,
        backgroundColor: backgroundColor?.deviceOffLineColor,
      };
    }
  },
  // 是否是柜机
  isCabinet(state) {
    return (
      state.deviceInfo?.detail?.labels?.find((item) => {
        return item.key === 'acType';
      })?.value === AC_TYPE.CABINET
    );
  },
  // 开关机
  powerOnOff(state, getters) {
    if (getters['_devic_attributes_/powerStatus/status']) {
      return getters['_devic_attributes_/powerStatus/truthy'];
    }
    return state.deviceStatus?.powerStatus === '1';
  },
  // 在离线
  onlineStatus(state, getters) {
    if (getters['_devic_attributes_/onlineStatus/status']) {
      return getters['_devic_attributes_/onlineStatus/truthy'];
    }
    return state.deviceStatus?.onlineStatus === '1';
  },
  // 3D送风是否开启
  is3DWindOn(state, getters) {
    if (getters[`${STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES}/3DWindSwitch/status`]) {
      return getters[`${STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES}/3DWindSwitch/truthy`];
    }
    return state.deviceStatus?.['3DWindSwitch'] === '1';
  },
  // 超远风是否开启
  isSuperRemoteWindOn(state, getters) {
    if (getters[`${STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES}/superRemoteWindSwitch/status`]) {
      return getters[`${STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES}/superRemoteWindSwitch/truthy`];
    }
    return state.deviceStatus?.['superRemoteWindSwitch'] === '1';
  },
  // 是否故障（排除豁免状态）
  defaultStatus(state) {
    // 豁免状态下不视为故障
    if (state.deviceStatus?.[STATE_CODE.FAULT_EXEMPT_STATUS] === '1') {
      return false;
    }
    if (getters['_devic_attributes_/fault/status']) {
      return getters['_devic_attributes_/fault/truthy'];
    }
    return state.deviceStatus?.fault === '1';
  },
  // 自清洁是否开启
  cleanStatus(state) {
    if (getters['_devic_attributes_/clearSwitch/status']) {
      return getters['_devic_attributes_/clearSwitch/truthy'];
    }
    return state.deviceStatus?.clearSwitch === '1';
  },
  // 节能是否开启
  powerSaving(state) {
    if (getters['_devic_attributes_/powerSavingSwitch/status']) {
      return getters['_devic_attributes_/powerSavingSwitch/truthy'];
    }
    return state.deviceStatus?.powerSavingSwitch === '1';
  },
  // 高温除菌是否开启
  hotSterilize(state) {
    if (getters['_devic_attributes_/hotSterilizeSwitch/status']) {
      return getters['_devic_attributes_/hotSterilizeSwitch/truthy'];
    }
    return state.deviceStatus?.hotSterilizeSwitch === '1';
  },
  // 静音是否开启
  setMute(state) {
    if (getters['_devic_attributes_/mute/status']) {
      return getters['_devic_attributes_/mute/truthy'];
    }
    return state.deviceStatus?.mute === '1';
  },
  // 自然风是否开启
  natureWind(state) {
    if (getters['_devic_attributes_/natrueWind/status']) {
      return getters['_devic_attributes_/natrueWind/truthy'];
    }
    return state.deviceStatus?.natrueWind === '1';
  },
  // 地板干燥是否开启
  floorDrying(state) {
    if (getters['_devic_attributes_/floorDryingSwitch/status']) {
      return getters['_devic_attributes_/floorDryingSwitch/truthy'];
    }
    return state.deviceStatus?.floorDryingSwitch === '1';
  },
  // 地暖是否开启
  underfloorHeating(state) {
    if (getters['_devic_attributes_/workMode/status']) {
      return getters['_devic_attributes_/workMode/truthy'];
    }
    const attributes = getAttributes(FUNCTION_CODE.MODES);
    // 解决模式功能视图不存在报错
    if (attributes === undefined || state.deviceStatus?.workMode === undefined) {
      return false;
    }
    const att = attributes?.find((i) => i.code === 'UnderfloorHeating');
    return state.deviceStatus?.workMode === att?.value;
  },
  // 自动水温是否开启
  AutoWaterTemp(state) {
    if (getters['_devic_attributes_/autoWaterTempSwitch/status']) {
      return getters['_devic_attributes_/autoWaterTempSwitch/truthy'];
    }
    return state.deviceStatus?.autoWaterTempSwitch === '1';
  },
  // OAT是否锁定
  controlLockStatus(state) {
    return state.deviceStatus?.controlLockStatus === '1';
  },
  // 离线状态40%置灰样式展示
  opacityStyle(state, getters) {
    // 有故障且不豁免时才置灰
    const isFaultDisabled =
      state.deviceStatus['fault'] === '1' && state.deviceStatus[STATE_CODE.FAULT_EXEMPT_STATUS] !== '1';
    return {
      opacity: !getters.onlineStatus || isFaultDisabled ? 0.4 : 1,
    };
  },
  isNotEvent(state, getters) {
    // 有故障且不豁免时才阻止操作
    const isFaultDisabled =
      state.deviceStatus['fault'] === '1' && state.deviceStatus[STATE_CODE.FAULT_EXEMPT_STATUS] !== '1';
    return !getters.onlineStatus || isFaultDisabled;
  },
  // 关机状态40%置灰样式展示
  opacityStylePowerOff(state, getters) {
    return {
      opacity: getters.powerOnOff ? 1 : 0.4,
    };
  },
  /**
   * 底部栏目容器样式
   * @returns {{ backgroundColor: string }}
   */
  bottomColumnsStyle() {
    return {
      // 开关机均保持深色底，与氛围图一致
      backgroundColor: '#222426',
    };
  },

  // 是否支持粗管细管,value:'1'时支持
  isVentilatorPipeThick(state) {
    return (
      $LoFind(state.deviceInfo?.detail?.labels, {
        key: PIPE_THICK_LABEL.IS_VENTILATOR_PIPE_THICK,
      })?.value === '1'
    );
  },
  // 是否是粗管,value:'0'时粗管
  isVentilatorThickTube(state) {
    return (
      $LoFind(state.deviceInfo?.detail?.labels, {
        key: PIPE_THICK_LABEL.VENTILATOR_PIPE_TYPE,
      })?.value === '0'
    );
  },
  // 粗管系数
  ventilatorPipeline(state) {
    return (
      $LoFind(state.deviceInfo?.detail?.labels, {
        key: PIPE_THICK_LABEL.VENTILATOR_PIPE_LINE,
      })?.value || 1
    );
  },
  // 是否展示主动售后
  isAfterSaleShow(state) {
    return $LoFind(state.deviceInfo?.detail?.labels, {
      key: ACTIVE_AFTER_SALE,
    })?.value;
  },
  // 获取additional
  additional(state) {
    if (state.deviceInfo?.detail?.additional) {
      return JSON.parse(state.deviceInfo?.detail?.additional);
    }
    return {};
  },
  // 获取设置定时信息
  timerInfo(state) {
    return state.preTimerInfo ? state.preTimerInfo : state.deviceStatus;
  },
  // 是否是虚拟设备
  isVirtualDevice(state) {
    return state?.deviceInfo?.detail?.virtualDeviceFlag === RUNNING_STATUS;
  },
  // 是否开启主动售后
  isAfterSale(state) {
    return state.afterSale?.flag === 1;
  },
  //是否家庭管理员
  isHomeAdmin(state) {
    return !!(state?.currentHome?.role ?? 0);
  },
  // 是否是新风机
  isFreshairsystemCentral(state) {
    return state?.deviceInfo?.categoryCode === CATEGORY_CODE.FRESHAIRSYSTEM;
  },
  // 是否是水模块（含水温控制器）
  isWaterModule(state) {
    const categoryCode = state?.deviceInfo?.categoryCode;
    return (
      categoryCode === CATEGORY_CODE.WATERHEATCENTER || categoryCode === CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER
    );
  },
  //  @Mark 判断哈利是否显示的总开关
  isShowHali(state) {
    return state?.deviceColumns?.columns?.some((x) => x.templateId === WIDGETS_TEMPLATE_ID.HALI) ?? false;
  },
  functionMap(state) {
    return state.functionMap;
  },
  stateMap(state) {
    return state.stateMap;
  },
  stateMapByCommand(state) {
    const list = Object.values(state.stateMap || {});
    return $LoKeyBy(list, 'command');
  },
  // 模式options
  workModeInfo(state) {
    const workModeList =
      state.deviceFunctions?.functions
        ?.find((item) => [FUNCTION_CODE.MODES_READONLY, FUNCTION_CODE.MODES].includes(item.code))
        ?.attributes?.find((item) => item.code === 'modes')?.value || [];
    return {
      list: workModeList,
      workModeType: $LoKeyBy(workModeList, 'code'),
    };
  },
  // 空气盒子（使用 CATEGORY_CODE.AIR_BOX 判断）
  isAirBoxDevice(state) {
    return checkAirBoxDevice(state);
  },
  // 地暖模式的value
  modeUnderHotWaterValue(state, getters) {
    const workModeList = getters?.workModeInfo?.list || [];
    const modeUnderHotWaterValue =
      workModeList.find((item) => FLOORHEATING_LIST.includes(item.code))?.value ||
      `${WATER_MODE_VALUE.UnderfloorHeating}`;
    return modeUnderHotWaterValue;
  },
  // 是否是地暖开: (地暖模式 / 地暖+生活热水模式) 且开机  地暖定时关机
  isModeUnderHotWaterOpenText(state, getters) {
    const workMode = +state.deviceStatus?.workMode;
    return (
      (workMode === +getters.modeUnderHotWaterValue || workMode === +MODE_VALUE.FloorHeatingHotWater) &&
      getters.powerOnOff
    );
  },
};
export default getters;
