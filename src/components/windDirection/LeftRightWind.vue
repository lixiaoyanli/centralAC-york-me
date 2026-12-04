<style lang="less" scoped>
.titleName {
  padding-top: 19px;
  padding-left: 28px;
  font-size: 15px;
  color: #222426;
  font-weight: 500;
}

.windDirectionType {
  display: flex;
  flex-wrap: wrap;
  margin: 0 5px;
}
.bottomBlock {
  width: 100%;
  height: 34px;
}
</style>

<template>
  <div>
    <FunctionItem
      :name="props.showInfo?.title || '左右风'"
      :icon="cardIcon"
      :activeIcon="cardActiveIcon"
      :active="active"
      :currentLevel="currentLevelName"
      @click="popupIsShow"
    />

    <JHKPopup
      :showPopUp="showBottom"
      title="左右风"
      getContainer="body"
      :showConfirmBtn="true"
      :showCancelBtn="true"
      cancelBtnName="取消"
      confirmBtnName="执行"
      :closeable="false"
      brandTheme="york"
      className="dark-wind-direction-popup"
      @onCancel="onCancel"
      @onConfirm="onConfirm"
    >
      <template #middle-content>
        <main class="windDirectionType">
          <FunctionItemSquare
            v-for="ele in functionList"
            :name="ele.name"
            :key="ele.code"
            :icon="ele.icon1"
            :activeIcon="ele.icon2"
            :active="tempSelectedValue === ele.value"
            @click="tabWindDirection(ele)"
          />
        </main>
      </template>
    </JHKPopup>
  </div>
</template>
<script setup>
// import { JHKPopup } from '@/components/jhkui';
import { JHKPopup, JHKToast } from '@/components/jhkui';
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import FunctionItemSquare from './FunctionItemSquare';
import FunctionItem from '@/components/windDirection/FunctionItem';
import { ref, defineProps, computed, watch } from 'vue';
import { imageList } from './leftRightWindImages.js';
import { WindDirectionTypeOfMap } from './windDirectionUtils.js';
// import stores from './store';
import store from '@/store';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// const { clickEventLog } = getLoggerFunc();
import {
  checkOnlineOff,
  checkDefault,
  checkPowerOff,
  checkClean,
  checkHotSterilize,
  isFloorHeatWindDirectionBlocked,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
const showBottom = ref(false);

// 临时选择的档位（点击档位时暂存，点击执行时提交）
const tempSelectedValue = ref('');

const popupIsShow = () => {
  // 判断是否是地暖模式
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    JHKToast({ brandTheme: 'york', message: floorHeatBlockMsg });
    return;
  }

  const v = '风向';
  if (checkOnlineOff() || checkDefault() || checkPowerOff() || checkClean(v) || checkHotSterilize(v)) {
    return;
  }

  // 打开弹窗时，初始化临时状态为当前值
  tempSelectedValue.value = currentValue.value || '';
  showBottom.value = !showBottom.value;
};
watch([() => store.getters.onlineStatus, () => store.getters.defaultStatus], ([newOnline, newFailt]) => {
  if (!newOnline || newFailt) {
    showBottom.value = false;
  }
});

//3d送风的状态
const is3DWindOn = computed(() => {
  return store.getters.is3DWindOn;
});
const isSuperRemoteWindOn = computed(() => {
  return store.getters.isSuperRemoteWindOn;
});

const props = defineProps({
  // 展示首页/全部功能页组件
  showHomeComponentType: {
    type: Boolean,
    default: false,
  },
  // 显示信息
  showInfo: {
    type: Object,
    default: null,
  },
  actionInfo: {
    type: Object,
    default: null,
  },
});
const { leftRightWindAngle, independentWindAngle2 } = useDeviceFunctionView(props.actionInfo.modelFunction);

// 兼容统一控制和独立控制的状态码
// 统一控制使用 leftRightWindAngle，独立控制使用 independentWindAngle2
const windAngleState = computed(() => {
  return leftRightWindAngle || independentWindAngle2;
});

const currentValue = computed(() => {
  return windAngleState.value?.state?.status?.value;
});
//风向档位和图标
const functionList = computed(() => {
  const list = windAngleState.value?.attributeInfo?.value;
  return (
    list?.map((ele) => {
      const icon = imageList.filter((item) => item.code == ele.code)[0];
      ele.icon1 = icon?.black;
      ele.icon2 = icon?.green;
      ele.icon3 = icon?.white;
      return ele;
    }) || []
  );
});

const titleName = computed(() => {
  return functionList.value.filter((ele) => ele.value === windAngleState.value?.state?.status?.value)[0];
});

const tabWindDirection = (val) => {
  // 点击档位时，只更新临时状态，不立即下发
  tempSelectedValue.value = val.value;
};

// 取消按钮 - 关闭弹窗，丢弃未确认的更改
const onCancel = () => {
  showBottom.value = false;
  tempSelectedValue.value = '';
};

// 执行按钮 - 确认并提交
const onConfirm = () => {
  if (tempSelectedValue.value && windAngleState.value) {
    windAngleState.value.actions?.changeStatusThro(tempSelectedValue.value);
    // clickEventLog(REPORT_LOG_CLICK_EVENT.LEFT_AND_RIGHT_WINDS);
  }
  showBottom.value = false;
  tempSelectedValue.value = '';
};

// 是否高亮
const active = computed(() => {
  // 地暖模式下不高亮
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    return false;
  }
  return !(is3DWindOn.value || isSuperRemoteWindOn.value);
});

// 当前档位名称（用于显示在卡片上，如"左右风 | 中间"）
const currentLevelName = computed(() => {
  if (!titleName.value) {
    return '';
  }
  return titleName.value?.name || '';
});

/**
 * 关机或未选中档位时使用通用左右风图标
 * @returns {string}
 */
const cardIcon = computed(() => {
  return WindDirectionTypeOfMap.leftRightWindWhite;
});

/**
 * 开机且弹框已选中某一档时，卡片图标与弹框选中项一致
 * @returns {string}
 */
const cardActiveIcon = computed(() => {
  // 地暖模式下使用默认图标
  const floorHeatBlockMsg = isFloorHeatWindDirectionBlocked();
  if (floorHeatBlockMsg) {
    return WindDirectionTypeOfMap.leftRightWindBlack;
  }
  if (titleName.value?.icon2) {
    return titleName.value.icon2;
  }
  return WindDirectionTypeOfMap.leftRightWindBlack;
});
</script>
