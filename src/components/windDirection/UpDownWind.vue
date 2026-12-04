<template>
  <!-- 上下风 -->
  <div>
    <FunctionItem
      :name="props.showInfo?.title"
      :icon="cardIcon"
      :activeIcon="cardActiveIcon"
      :active="active"
      :currentLevel="currentLevelName"
      @click="handleFun"
    />
    <JHKPopup
      :showPopUp="showModal"
      :title="props.showInfo?.title || '上下风'"
      getContainer="body"
      :showConfirmBtn="true"
      :showCancelBtn="true"
      cancelBtnName="取消"
      confirmBtnName="执行"
      :closeable="false"
      brandTheme="york"
      className="dark-wind-direction-popup"
      :useHighPopup="hasIndependentControl"
      @onCancel="onCancel"
      @onConfirm="onConfirm"
    >
      <template #middle-content>
        <!-- 控制模式切换 -->
        <div class="control-mode-wrapper" v-if="hasIndependentControl">
          <div
            class="control-mode-btn"
            :class="{ active: controlMode === 'unified' }"
            @click="switchControlMode('unified')"
          >
            统一调整
          </div>
          <div
            class="control-mode-btn"
            :class="{ active: controlMode === 'separate' }"
            @click="switchControlMode('separate')"
          >
            单独调整
          </div>
        </div>

        <!-- 导风板列表（仅单独管控时显示） -->
        <div v-if="controlMode === 'separate'" class="deflector-wrapper">
          <div class="deflector-list">
            <FunctionItemSquare
              v-for="(deflector, index) in availableDeflectors"
              :key="index"
              :name="deflector.name"
              :icon="deflectorIcon"
              :activeIcon="deflectorActiveIcon"
              :active="selectedDeflector === index"
              @click="selectDeflector(index)"
            />
          </div>
        </div>

        <!-- 角度标题（仅单独调整时显示） -->
        <div class="section-title" v-if="controlMode === 'separate'">角度</div>
        <div class="mode-box">
          <FunctionItemSquare
            v-for="ele in currentModeInfo"
            :name="ele.name"
            :key="ele.code"
            :icon="ele.icon"
            :activeIcon="ele.activeIcon"
            :active="isActiveMode(ele)"
            @click="switchMode(ele)"
          />
        </div>
      </template>
    </JHKPopup>
  </div>
</template>

<script setup>
// import { JHKPopup } from '@/components/jhkui';
import { JHKPopup } from '@/components/jhkui';
import FunctionItem from '@/components/windDirection/FunctionItem';
import { getModesFunctions, upDownWindIcon, upDownWindIconLevel5, WindDirectionTypeOfMap } from './windDirectionUtils';
import FunctionItemSquare from './FunctionItemSquare';
import { FUNCTION_CODE, FUNCTION_STATE_RELATIONSHIP, STATE_CODE } from '@/constants/functionCode';
import useReadonlyFunction from '@/hooks/useFiveDimensional/useReadonlyFunction';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { ref, watch, computed } from 'vue';
import {
  checkOnlineOff,
  checkDefault,
  checkPowerOff,
  checkClean,
  checkHotSterilize,
  isFloorHeatWindDirectionBlocked,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
// import stores from './store';
import store from '@/store';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { JHKToast } from '@/components/jhkui';
import { executeDeviceActions } from '@/utils/Device/control';
import upDownWindBlack from '@/assets/images/windDirection/upDownWindlevel7/icon_up_down_black.png';
import upDownWindWhite from '@/assets/images/windDirection/upDownWindlevel7/icon_up_down_white.png';
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import {
  parseControllerType,
  buildIndependentFunctionCode,
  getDeflectorAttributes,
  shouldShowIndependentControl,
  getAttributeByIndex,
  buildControlParams,
  generateDeflectorList,
  getCurrentValue,
} from './independentControlConfig';
// const { clickEventLog } = getLoggerFunc();
// import store from '@/store';
const showModal = ref(false);
const modeInfo = ref([]); // 上下风各段模式（统一控制）
const independentModeInfo = ref([]); // 独立控制的档位数据

// 控制模式：unified-统一管控，separate-单独管控
const controlMode = ref('unified');

// 当前选中的导风板索引
const selectedDeflector = ref(0);

// 导风板图标（使用上下风图标）
const deflectorIcon = ref(upDownWindWhite); // 默认图标（白色）
const deflectorActiveIcon = ref(upDownWindBlack); // 选中态图标（黑色）

// 独立控制时，每个导风板的临时选择状态（未确认前）
const tempDeflectorAngles = ref({});

// 统一控制时的临时选择状态
const tempUnifiedAngle = ref('');

const props = defineProps({
  // 展示首页/全部功能页组件
  showHomeComponentType: {
    type: Boolean,
    default: false,
  },
  showInfo: {
    type: Object,
    default() {
      return {};
    },
    // briefIntro:"上下风"
    // defaultPicUrl:""
    // disablePicUrl:""
    // highLightPicUrl:""
    // showState:""
    // title:"上下风"
  },
  actionInfo: {
    type: Object,
    default() {
      return {};
    },
    // categoryCode:"connector.device.type.aircondition.central"
    // jumpLinkUrl:""
    // modeFunction:""
    // modelCombFunction:""
    // modelFunction:"connector.device.function.UpDownWind.Direction.Hitachi1"
    // sceneCode:""tvFunction:""
  },
});

const handleFun = () => {
  const v = '风向';
  if (checkOnlineOff() || checkDefault() || checkPowerOff() || checkClean(v) || checkHotSterilize(v)) {
    return;
  }

  // 判断是否是地暖模式
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    JHKToast({ brandTheme: 'york', message: floorHeatBlockMsg });
    return;
  }

  // 打开弹窗前初始化控制模式
  initControlMode();
  showModal.value = true;
};

const is3DWindOn = computed(() => {
  return store.getters.is3DWindOn;
});
const isSuperRemoteWindOn = computed(() => {
  return store.getters.isSuperRemoteWindOn;
});

const functionInfo = useReadonlyFunction(FUNCTION_CODE.MODES, FUNCTION_CODE.MODES_READONLY);
const { status: workModeStatus, currentOption } = functionInfo;

// 统一控制的状态
const {
  status: upDownWinStatus,
  options,
  changeStatusThro: changeUpDownWinStatus,
} = useGetFunctionViewDetail(
  FUNCTION_STATE_RELATIONSHIP[props.actionInfo.modelFunction],
  props.actionInfo.modelFunction,
);

// 独立控制功能码
const independentFunctionCode = computed(() => {
  const currentCode = props.actionInfo.modelFunction;
  return buildIndependentFunctionCode(currentCode);
});

// 获取独立控制的功能视图（使用项目统一的 hook）
const independentFunctionView = computed(() => {
  const code = independentFunctionCode.value;
  if (!code) return null;

  const functionView = useDeviceFunctionView(code);
  return functionView?.functionView || null;
});

// 从功能视图中获取导风板属性列表
const deflectorAttributes = computed(() => {
  return getDeflectorAttributes(independentFunctionView.value);
});

// 通用方法：根据导风板索引获取对应的attribute
const getIndependentAttribute = (deflectorIndex) => {
  return getAttributeByIndex(deflectorIndex, deflectorAttributes.value);
};

// 通用方法：构建独立控制下发参数
const buildIndependentControlParams = (deflectorIndex, angleValue) => {
  const attribute = getIndependentAttribute(deflectorIndex);
  return buildControlParams(attribute, angleValue);
};

// 获取导风板数量
const deflectorCount = computed(() => {
  const functionCode = props.actionInfo.modelFunction;
  const { deflectorCount } = parseControllerType(functionCode);
  return deflectorCount;
});

// 可用的导风板列表
const availableDeflectors = computed(() => {
  return generateDeflectorList(deflectorCount.value);
});

// 检查是否支持独立控制
const hasIndependentControl = computed(() => {
  return shouldShowIndependentControl(deflectorCount.value, independentFunctionView.value);
});

// 获取独立控制的状态码（使用通用方法）
const getIndependentStateCode = (deflectorIndex) => {
  return getIndependentAttribute(deflectorIndex);
};

// 获取独立控制的当前值
const getIndependentCurrentValue = (index) => {
  const stateCode = getIndependentStateCode(index);
  const deviceState = store.state.deviceStatus || {};
  return getCurrentValue(deviceState, stateCode, '0');
};

// 初始化控制模式（根据设备状态判断）
const initControlMode = () => {
  // 如果不支持独立控制，固定为统一控制
  if (!hasIndependentControl.value) {
    controlMode.value = 'unified';
    // 初始化统一控制的临时状态
    tempUnifiedAngle.value = upDownWinStatus.value || '';
    return;
  }

  // 检查 directionIndependentStatus 状态
  // 0: 独立控制, 1: 统一控制
  const ctrlStatus = store.state.deviceStatus?.[STATE_CODE.DIRECTION_INDEPENDENT_STATUS];
  controlMode.value = ctrlStatus === '0' ? 'separate' : 'unified';

  // 初始化临时选择状态
  tempDeflectorAngles.value = {};
  for (let i = 0; i < deflectorCount.value; i++) {
    tempDeflectorAngles.value[i] = getIndependentCurrentValue(i);
  }

  // 初始化统一控制的临时状态
  tempUnifiedAngle.value = upDownWinStatus.value || '';
};

// 切换控制模式
const switchControlMode = (mode) => {
  controlMode.value = mode;
  if (mode === 'separate') {
    selectedDeflector.value = 0;
    // 重置临时选择状态
    for (let i = 0; i < deflectorCount.value; i++) {
      tempDeflectorAngles.value[i] = getIndependentCurrentValue(i);
    }
  } else {
    // 切换到统一控制，重置临时状态
    tempUnifiedAngle.value = upDownWinStatus.value || '';
  }
};

// 选择导风板
const selectDeflector = (index) => {
  selectedDeflector.value = index;
};

// 当前显示的档位列表（统一控制用modeInfo，独立控制用independentModeInfo）
const currentModeInfo = computed(() => {
  if (controlMode.value === 'unified') {
    return modeInfo.value;
  } else {
    return independentModeInfo.value;
  }
});

// 判断档位是否激活
const isActiveMode = (ele) => {
  if (controlMode.value === 'unified') {
    // 统一控制时，检查临时状态
    return tempUnifiedAngle.value === ele.value;
  } else {
    // 独立控制时，检查当前选中导风板的临时状态
    const currentAngle = tempDeflectorAngles.value[selectedDeflector.value];
    return currentAngle === ele.value;
  }
};

const initModeData = () => {
  const imgs = modeInfo.value.length > 6 ? upDownWindIcon : upDownWindIconLevel5;
  // 制冷/自动/除湿/自动除湿模式下，1~5段+自动
  // 制热/送风模式下，1~7段+自动
  modeInfo.value.forEach((model) => {
    const [icon, activeIcon, activeIconWhite] = imgs[model.code] || [];
    model.icon = icon;
    model.activeIcon = activeIcon;
    model.activeIconWhite = activeIconWhite;
  });
};

// 初始化独立控制的档位数据
const initIndependentModeData = () => {
  // 独立控制的档位只和物模型返回的最大档位有关系，使用 options
  independentModeInfo.value = [...(options.value || [])];
  // 为独立控制的档位设置图标
  const imgs = independentModeInfo.value.length > 6 ? upDownWindIcon : upDownWindIconLevel5;
  independentModeInfo.value.forEach((model) => {
    const [icon, activeIcon, activeIconWhite] = imgs[model.code] || [];
    model.icon = icon;
    model.activeIcon = activeIcon;
    model.activeIconWhite = activeIconWhite;
  });
};

watch(
  () => workModeStatus.value,
  (value) => {
    // 如果模式值为空，直接使用物模型返回的档位
    if (!value || value === '--' || !currentOption.value || !currentOption.value.code) {
      modeInfo.value = options.value || [];
      initModeData();
      initIndependentModeData();
      return;
    }
    getModesFunctions(currentOption.value.code, props.actionInfo.modelFunction)
      .then((resp) => {
        if (resp && resp.length) {
          modeInfo.value = resp;
          initModeData();
        } else {
          // 接口没有返回，使用物模型返回的档位作为兜底
          modeInfo.value = options.value || [];
          initModeData();
        }
        initIndependentModeData();
      })
      .catch((error) => {
        console.log('getModesFunctions error:', error);
        // 接口失败，使用物模型返回的档位作为兜底
        modeInfo.value = options.value || [];
        initModeData();
        initIndependentModeData();
      });
  },
  { immediate: true },
);

watch([() => store.getters.onlineStatus, () => store.getters.defaultStatus], ([newOnline, newFailt]) => {
  if (!newOnline || newFailt) {
    showModal.value = false;
  }
});

// 当前激活的方向模式（统一控制）
const activeModel = computed(() => {
  // 如果统一控制有档位值
  if (upDownWinStatus.value && modeInfo.value && modeInfo.value.length > 0) {
    // 尝试查找精确匹配的档位
    const exactMatch = modeInfo.value.find((mode) => mode.value === upDownWinStatus.value);
    if (exactMatch) {
      return exactMatch;
    }

    // 如果没有精确匹配，返回一个通用的激活状态
    return {
      name: '',
      value: upDownWinStatus.value,
      activeIcon: WindDirectionTypeOfMap.upDownWindBlack,
    };
  }

  // 如果统一控制没有档位值，检查是否处于单独控制模式
  // 且至少有一个导风板设置了档位
  if (hasIndependentControl.value) {
    const ctrlStatus = store.state.deviceStatus?.[STATE_CODE.DIRECTION_INDEPENDENT_STATUS];
    if (ctrlStatus === '0') {
      // 单独控制模式，检查是否有任意导风板设置了档位
      for (let i = 0; i < deflectorCount.value; i++) {
        const currentValue = getIndependentCurrentValue(i);
        if (currentValue && currentValue !== '0') {
          // 有导风板设置了档位，返回通用激活状态
          return {
            name: '',
            value: 'independent',
            activeIcon: WindDirectionTypeOfMap.upDownWindBlack,
          };
        }
      }
    }
  }

  return null;
}); // 上下风各段模式

// 是否高亮
const active = computed(() => {
  // 地暖模式下不高亮
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    return false;
  }
  return !!activeModel.value && !(is3DWindOn.value || isSuperRemoteWindOn.value);
});

// 当前档位名称（用于显示在卡片上，如"上下风 | 自动"）
const currentLevelName = computed(() => {
  if (!activeModel.value) {
    return '';
  }
  return activeModel.value?.name || '';
});

/**
 * 关机或未选中档位时使用通用上下风图标
 */
const cardIcon = WindDirectionTypeOfMap.upDownWindWhite;

/**
 * 开机且弹框已选中某一档时，卡片图标与弹框选中项一致
 * @returns {string}
 */
const cardActiveIcon = computed(() => {
  // 地暖模式下使用默认图标
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    return WindDirectionTypeOfMap.upDownWindBlack;
  }
  if (activeModel.value?.activeIcon) {
    return activeModel.value.activeIcon;
  }
  return WindDirectionTypeOfMap.upDownWindBlack;
});

const switchMode = (model) => {
  if (controlMode.value === 'unified') {
    // 统一控制：更新临时状态，等待确认
    tempUnifiedAngle.value = model.value;
  } else {
    // 独立控制：更新临时状态，等待确认
    tempDeflectorAngles.value = {
      ...tempDeflectorAngles.value,
      [selectedDeflector.value]: model.value,
    };
  }
};

// 取消按钮 - 关闭弹窗，丢弃未确认的更改
const onCancel = () => {
  showModal.value = false;
  // 重置临时状态
  tempDeflectorAngles.value = {};
  tempUnifiedAngle.value = '';
};

// 执行按钮 - 确认并提交
const onConfirm = async () => {
  if (controlMode.value === 'separate') {
    // 独立控制：下发所有导风板的角度值
    try {
      // 获取独立控制功能视图的command
      const independentCommand = independentFunctionView.value?.action?.command;

      if (!independentCommand) {
        return;
      }

      // 构建所有导风板的参数
      let params = {};

      for (let i = 0; i < deflectorCount.value; i++) {
        // 获取每个导风板的角度值
        const angleValue =
          tempDeflectorAngles.value[i] !== undefined ? tempDeflectorAngles.value[i] : getIndependentCurrentValue(i);

        // 构建每个导风板的参数并合并
        const deflectorParams = buildIndependentControlParams(i, angleValue);
        params = { ...params, ...deflectorParams };
      }

      // 使用executeDeviceActions函数下发独立控制命令
      const actions = [
        {
          command: independentCommand,
          params,
        },
      ];

      await executeDeviceActions(actions, true);

      // 执行成功后，立即更新 store 中的设备状态，避免设备状态同步延迟导致显示不一致
      const updatedStates = {};
      for (let i = 0; i < deflectorCount.value; i++) {
        const angleValue =
          tempDeflectorAngles.value[i] !== undefined ? tempDeflectorAngles.value[i] : getIndependentCurrentValue(i);
        const stateCode = getIndependentStateCode(i);
        updatedStates[stateCode] = angleValue;
      }
      // 同步独立/统一控制状态（0:独立控制），设备上报后会被真实值覆盖
      updatedStates[STATE_CODE.DIRECTION_INDEPENDENT_STATUS] = '0';
      store.commit('appendDeviceStatus', updatedStates);

      // clickEventLog(REPORT_LOG_CLICK_EVENT.UPWIND_AND_DOWNWIND);
      showModal.value = false;
    } catch (error) {
      console.error('独立控制失败:', error);
      JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
    }
  } else {
    // 统一控制：提交临时选择的档位
    if (tempUnifiedAngle.value) {
      const success = await changeUpDownWinStatus(tempUnifiedAngle.value);
      // 统一控制下发成功后，同步独立/统一控制状态（1:统一控制），
      // 避免设备未刷新时再次进入仍显示单独控制；设备上报后会被真实值覆盖
      if (success && hasIndependentControl.value) {
        store.commit('appendDeviceStatus', {
          [STATE_CODE.DIRECTION_INDEPENDENT_STATUS]: '1',
        });
      }
      // clickEventLog(REPORT_LOG_CLICK_EVENT.UPWIND_AND_DOWNWIND);
    }
    showModal.value = false;
  }
};
</script>

<style lang="less" scoped>
.mode-title {
  padding-top: 19px;
  padding-left: 28px;
  font-size: 15px;
  color: #1a1a1a;
  font-weight: 500;
}

.mode-box {
  display: flex;
  flex-wrap: wrap;
  margin: 0 6px;
  ::v-deep .content {
    margin-bottom: 20px;
  }
}

// 控制模式切换按钮
.control-mode-wrapper {
  display: flex;
  padding: 6px 0px 16px;

  .control-mode-btn {
    flex: 1;
    height: 44px;
    line-height: 44px;
    text-align: center;
    font-size: 15px;
    color: rgba(255, 255, 255, 0.6);
    background: rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    margin-right: 12px;
    cursor: pointer;
    transition: all 0.3s;

    &:last-child {
      margin-right: 0;
    }

    &.active {
      color: #dba251;
      background: rgba(219, 162, 81, 0.09);
      border: 0.75px solid #dba251;
      font-weight: 500;
    }
  }
}

// 导风板列表容器
.deflector-wrapper {
  padding: 0 0 8px;
}

// 导风板列表（使用和档位相同的样式）
.deflector-list {
  display: flex;
  flex-wrap: wrap;
  margin: 0 6px;
  ::v-deep .content {
    margin-bottom: 0px;
  }
}

// 档位标题样式
.section-title {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.92);
  padding: 16px 0 12px 9px;
  font-weight: 500;
}

// 弹窗内容容器
::v-deep .dark-wind-direction-popup {
  .jhk-popup-content {
    max-height: none !important;
    overflow: visible !important;
  }

  .jhk-popup-middle {
    max-height: none !important;
    overflow: visible !important;
  }
}
</style>
