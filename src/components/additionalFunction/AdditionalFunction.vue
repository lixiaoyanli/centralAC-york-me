<template>
  <div class="common-functions-column" :style="opacityStyle" v-if="tiles?.length > 0">
    <FunctionDescription
      title="附加功能"
      sortText="排序"
      :titles="tiles"
      :show-sort-icon="showExpandBtn"
      @sort-click="handleSortClick"
    />
    <div class="work-modes-box">
      <div class="work-modes-ls" :class="{ expanded: isExpanded, 'has-expand-btn': showExpandBtn }">
        <ul class="function-grid">
          <template v-for="(item, index) in tiles">
            <FunctionCard
              v-if="isExpanded || index < 8"
              :item="item"
              @clickBtn="clickBtnAction"
              :key="item.id || item.actionInfo?.modelFunction || item.code"
            />
          </template>
        </ul>
      </div>
      <div v-if="showExpandBtn" class="expand-btn" @click="toggleExpand">
        {{ isExpanded ? '收起' : '展开' }}
        <img :src="ARROW_DOWN" class="arrow-icon" :class="{ rotated: isExpanded }" />
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  useGetFunctionViewDetail,
  checkDefault,
  checkOnlineOff,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { JHKDialogCmd } from '@/components/jhkui/utils/JHKDialogCmd';
import { ref, computed } from 'vue';
import { useRouter, useStore } from '@/hooks/vueApi';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import FunctionDescription from '@/components/FunctionDescription.vue';
import FunctionCard from '@/components/FunctionCard.vue';
import { STATE_CODE, CATEGORYCODE, PRODUCTCODE } from '@/constants/functionCode';
import { OFF_LINE_TEXT } from '@/constants/constants';
import { canIExecute } from '@/utils/Device/mutex/controlMutex';
import { JHKToast } from '@/components/jhkui';
// import { MODE_VALUE } from '@/hooks/useFiveDimensional/useSetTemperature';
import ARROW_DOWN from '@/assets/images/common/arrow_down.png';
import { BUSSINESS_DATA_TYPE, getFinalFunctionsBySortedList } from '@/api/sortFunctionList';

const isExpanded = ref(false);
const $router = useRouter();

const props = defineProps({
  columnInfo: {
    type: Object,
    default: () => {
      return {};
    },
  },
});
// const { clickEventLog } = getLoggerFunc();
const store = useStore();
const opacityStyle = computed(() => {
  return store.getters.opacityStyle;
});

const tiles = computed(() => {
  const resultTiles = props.columnInfo.tiles;
  const tilesMap = resultTiles.map((item) => {
    const functionItem = store.state.deviceFunctions.functions.find(
      (ele) => ele.code === item.actionInfo.modelFunction,
    );
    const { status, actionsSupported, changeStatus, changeStatusThro } = useGetFunctionViewDetail(
      functionItem?.states[0].code,
      functionItem.code,
    );
    return {
      ...item,
      actionsSupported,
      value: status?.value,
      active: status?.value === '1',
      // 强效烘干（干燥运转）关机时仍保持高亮
      forceActive: functionItem?.states[0]?.code === STATE_CODE.STRONGDRYING && status?.value === '1',
      name: functionItem.name,
      changeStatus,
      changeStatusThro,
      code: functionItem?.states[0]?.code,
    };
  });

  // 优先从云缓存读取排序
  const bussinessType = BUSSINESS_DATA_TYPE.additionalFunction;
  const cacheData = store.state?.allCloudCacheData?.[bussinessType];

  if (cacheData) {
    // 使用云缓存数据排序
    return getFinalFunctionsBySortedList(cacheData, tilesMap);
  }
  return tilesMap;
});
// 附加功能超过8个时，显示排序按钮和展开/收起按钮
const showExpandBtn = computed(() => tiles.value.length > 8);
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

const handleSortClick = () => {
  $router.push({
    path: '/AdditionalFunctionSort',
    query: {
      templateId: props.columnInfo.templateId,
    },
  });
};
const dialogfunc = (value, message, changeStatusThro) => {
  JHKDialogCmd.confirm({
    message,
    brandTheme: 'york',
  })
    .then(() => {
      changeStatusThro(value === '0' ? '1' : '0');
    })
    .catch(() => {
      // on cancel
      console.log('取消');
    });
};
const cleartime15 = [
  // 彩屏线控器
  {
    categoryCode: CATEGORYCODE.MULTIACWIRECONTROLLER,
    productCode: PRODUCTCODE.YCWA17NCWQ,
  },
  // WIFI线控器
  {
    categoryCode: CATEGORYCODE.VRVWIFIWIRECONTROLLER,
    productCode: PRODUCTCODE.YCWA15NCWQ_BQ,
  },
];
const getClearTime = () => {
  const categoryCode = store.state?.deviceInfo?.categoryCode;
  const productCode = store.state?.deviceInfo?.productCode;
  return cleartime15.some((i) => {
    return i.categoryCode === categoryCode && i.productCode === productCode;
  });
};
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});

const getFloorHeatMessage = (value) => {
  return value === '1' ? '确定终止高温除菌？' : '高温除菌过程大约需要30-60分钟，确定开始高温除菌？';
};
const actionList = [
  {
    code: STATE_CODE.CLEARSWITCH,
    action(value, changeStatusThro) {
      if (!store.getters.onlineStatus) {
        JHKToast({ brandTheme: 'york', message: OFF_LINE_TEXT });
        return;
      }

      const deviceAction = {
        command: 'connector.device.command.ClearSwitch',
        params: {
          clearSwitch: {
            value: value === '0' ? '1' : '0',
          },
        },
      };
      // 互斥校验统一走relations接口
      if (!canIExecute(deviceAction)) {
        return;
      }

      // NB cat1 璀璨 舒润 15-40
      const clearTime = getClearTime() ? '15-40' : '30-35';
      const message = value === '1' ? '确定终止自清洁？' : `自清洁过程大约需要${clearTime}分钟，确定开始自清洁？`;
      dialogfunc(value, message, changeStatusThro);
    },
  },
  {
    code: STATE_CODE.HOTSTERILIZESWITCH,
    action(value, changeStatusThro) {
      if (!store.getters.onlineStatus) {
        JHKToast({ brandTheme: 'york', message: OFF_LINE_TEXT });
        return;
      }
      const deviceAction = {
        command: 'connector.device.command.SetHotSterilizeSwitch',
        params: {
          hotSterilizeSwitch: {
            value: value === '0' ? '1' : '0',
          },
        },
      };

      // 互斥校验统一走relations接口
      if (!canIExecute(deviceAction)) {
        return;
      }
      const message = getFloorHeatMessage(value);
      dialogfunc(value, message, changeStatusThro);
    },
  },
  {
    code: STATE_CODE.FLOORDRYINGSWITCH,
    action(value, changeStatusThro) {
      if (value === '0' || !powerOnOff.value) {
        // 开启，直接调用
        changeStatusThro('1');
        return;
      }
      const message = '地板干燥运行中，确定要退出地板干燥运行吗？';
      //  关闭，弹框确认
      dialogfunc(value, message, changeStatusThro);
    },
  },
  {
    code: STATE_CODE.STRONGDRYING,
    action(value, changeStatusThro) {
      if (value === '0') {
        // 强效烘干未运行，正常开启
        changeStatusThro('1');
        return;
      }
      // 干燥运转运行中，弹出确认终止弹窗
      const message = '干燥运转正在运行中，确定要提前终止吗？';
      dialogfunc(value, message, changeStatusThro);
    },
  },
];
const clickBtnAction = (value, item) => {
  if (checkOnlineOff() || checkDefault()) {
    return;
  }
  const toastObj = actionList.find((i) => i.code === item.code);
  if (toastObj) {
    if (checkDefault()) {
      return;
    }
    toastObj.action(value, item.changeStatusThro);
  } else {
    item.changeStatusThro(value === '1' ? '0' : '1');
  }
  //  key && clickEventLog(REPORT_LOG_CLICK_EVENT[key?.value]);
};
</script>

<style lang="less" scoped>
.common-functions-column {
  margin: 0 16px;
  padding: 0px 0 9px;
  .work-modes-box {
    border: 0.5px solid;
    background: rgba(82, 89, 104, 0.18);
    border-radius: 20px;
  }
  .work-modes-ls {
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

    .function-grid {
      display: flex;
      flex-wrap: wrap;
      padding: 12px;
      justify-content: flex-start;

      // 使用 margin 实现间距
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
      margin-left: 6px;
      transition: transform 0.3s ease;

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
