<template>
  <div class="relative page">
    <BaseLayout :showOtherColorNavBar="{ background: '#222426' }" :showSafeBottom="false">
      <template #nav-bar-title>
        <span class="title">{{ title }}</span>
      </template>
      <template #default>
        <div :class="[isShowBtn ? 'show-reset' : '']">
          <div v-if="options.length > 1" class="filter-content">
            <div
              :class="[
                'filter-list',
                {
                  'filter-list-3': ![2, 4].includes(options.length),
                  'filter-list-2': [2, 4].includes(options.length),
                },
              ]"
            >
              <div class="filter-list-item font-bold ping-fang-sc" v-for="item in options" :key="item.code">
                <div
                  :class="[
                    'filter-list-item-state',
                    {
                      'filter-list-item-clean': item.stateText === '需清洁',
                      'filter-list-item-replace': item.stateText === '需更换',
                    },
                  ]"
                >
                  {{ item.stateText }}
                </div>
                <div class="filter-list-item-name">
                  <CardExTitle :item="item" @onClick="tipClick" />
                  <!-- {{ item.name }} -->
                </div>
              </div>
            </div>
            <div class="filter-tip">
              <div v-for="(item, index) in filtersTipOptions" :key="'tip' + index" class="filter-tip-item">
                {{ item }}
              </div>
            </div>
          </div>
          <div class="middle-list" v-else>
            <img :src="Filter" alt="" />
            <div class="text">{{ strainerText }}</div>
            <!-- <FilterCard /> -->
          </div>
          <!-- 滤网状态说明块 -->
          <div class="filter-status-tip">
            <div class="filter-status-title">空调滤网</div>
            <div class="filter-status-desc">
              {{ filterStatusDescription }}
            </div>
          </div>
        </div>
        <TipPopup :show="show" @onConfirm="onConfirm" :title="tipTitle" :list="options" />
        <div class="ios-safe-bottom-10" />
        <div class="reset" v-if="isShowBtn">
          <div class="reset-button">
            <JHKButton @click="callPhone" size="long-large" class="bottom-btn bottom-btn-phone" type="default">
              电话预约保养
            </JHKButton>
            <JHKButton @click="resetStatus" size="long-large" class="bottom-btn" type="primary">一键复位</JHKButton>
          </div>
          <div class="ios-safe-bottom-10" />
        </div>
      </template>
    </BaseLayout>
  </div>
</template>
<script setup>
import BaseLayout from '@/components/base/BaseLayout.vue';
import Filter from '@/assets/images/notify/filter.png';
import { JHKButton, JHKDialogCmd, JHKToast } from '@/components/jhkui';
import { computed, ref } from 'vue';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
import store from '@/store';
// import FilterCard from './FilterCard.vue';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE, CATEGORYCODE } from '@/constants/functionCode';
import {
  filtertext,
  FILTER_STATE_TEXT,
  FILTER_FUNCTION_LIST,
  COMMON_FILTER_LIST,
  COLOR_SCREEN_FILTER_LIST,
  isColorScreenWireController,
  normalizeFilterState,
} from './costants.js';
import _global from '@/utils/global';
import CardExTitle from './CardExTitle.vue';
import TipPopup from '@/components/base/TipPopup.vue';
import native from '@aiot-jhk/native';

const categoryCode = _global.data?.deviceInfo?.categoryCode;
const isFreshairsystemCentral = categoryCode === CATEGORYCODE.FRESHAIRSYSTEM;

const title = computed(() => {
  return isFreshairsystemCentral ? '新风机滤网' : '空调滤网';
});

const show = ref(false);
const onConfirm = () => {
  show.value = false;
};

const tipTitle = computed(() => {
  return `${title.value}说明`;
});
// const { clickEventLog } = getLoggerFunc();

// 重置滤网
const { supported: filterReset, changeStatusThro: changefilterThro } = useGetFunctionViewDetail(
  STATE_CODE.FILTER_RESET_SWITCH,
  FUNCTION_CODE.FILTER_RESET_SWITCH,
);

// 滤网状态全集：统一读取各滤网的支持情况和状态值
const filterStatusMap = FILTER_FUNCTION_LIST.reduce((result, item) => {
  result[item.stateCode] = useGetFunctionViewDetail(item.stateCode, item.functionCode);
  return result;
}, {});

const DEFAULT = '0';
// 彩屏线控器使用特有方案，其余设备使用通用方案
const filterSchemeList = isColorScreenWireController ? COLOR_SCREEN_FILTER_LIST : COMMON_FILTER_LIST;

// 滤网选项：按当前方案展示设备实际支持的滤网
const options = computed(() => {
  return filterSchemeList
    .filter((item) => filterStatusMap[item.code]?.supported?.value)
    .map((item) => {
      const state = normalizeFilterState(filterStatusMap[item.code]?.status?.value) || DEFAULT;
      return {
        ...item,
        state,
        stateText: FILTER_STATE_TEXT[state],
      };
    });
});

// 滤网是否需要处理：1=需清洁，2=需更换
const isFilterAbnormal = (item) => {
  return +item.state === 1 || +item.state === 2;
};

// 滤网处理提示：如“芯体需更换，请更换后点击复位。”
const getFilterTipText = (name, item) => {
  const action = item.stateText === '需更换' ? '更换' : '清洁';
  return `${name}${item.stateText}，请${action}后点击复位。`;
};

/**
 * 提示信息弹窗
 * @param {object} item 滤网项
 */
const tipClick = (item) => {
  JHKDialogCmd.confirm({
    title: item?.name,
    message: item?.desc,
    showCancelButton: false,
    confirmButtonText: '我知道了',
  });
};
// 需要处理（清洁/更换）的滤网
const tipList = computed(() => {
  return options.value.filter(isFilterAbnormal);
});
const isShowBtn = computed(() => {
  return tipList.value.length;
});
const filtersTipOptions = computed(() => {
  // 如果没错误
  if (!tipList.value.length) {
    return [filtertext[0]];
  }
  return tipList.value.map((item) => getFilterTipText(item.name, item));
});
// 单滤网时按多联机样式展示，不展示滤网名称
const strainerText = computed(() => {
  const item = options.value[0];
  if (!item || !isFilterAbnormal(item)) {
    return filtertext[0];
  }
  return getFilterTipText(title.value, item);
});
// 滤网状态描述
const filterStatusDescription = computed(() => {
  // 判断是否需要清洁或更换
  const needAction = tipList.value?.length > 0;

  if (needAction) {
    return '当前滤网状态待清洁，请清洁后点击复位。定期清洗滤网有利于保持室内空气清洁、延长空调使用寿命。建议每三个月清洗一次。';
  }

  return '当前空调滤网状态健康，无需更换、清洗。定期清洗滤网有利于保持室内空气清洁、延长空调使用寿命。建议每三个月清洗一次。';
});

// 提示toast信息
const tipToastInfo = computed(() => {
  const tipOptions = options.value.filter(isFilterAbnormal).map((item) => item.name);
  return {
    isAll: tipOptions.length === options.value.length,
    tipOptions,
  };
});
const getMessage = () => {
  if (tipToastInfo.value.isAll) {
    return '空调滤网状态已复位';
  }
  const tip = tipToastInfo.value.tipOptions?.join('、');
  return `${tip}状态已复位`;
};

// 重置滤网状态
const resetStatus = async () => {
  try {
    if (filterReset?.value) {
      const message = getMessage();
      const canExecute = await changefilterThro('1');
      // 开启后才可开启
      if (canExecute) {
        // 仅清除当前方案中展示的滤网状态
        options.value.forEach((item) => {
          store.commit('setDeviceStatusItem', {
            code: item.code,
            value: DEFAULT,
          });
        });
        JHKToast({ brandTheme: 'york', message });
      }
    } else {
      JHKToast({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
    }
  } catch {
    JHKToast({ brandTheme: 'york', message: '系统繁忙,请重试' });
  }
  // clickEventLog(REPORT_LOG_CLICK_EVENT.RESET);
};

const callPhone = () => {
  native.jhkLegcayAPi.call('4006206607');
};
</script>
<style scoped lang="less">
.page {
  height: 100vh;
  overflow: hidden;
  background-color: #222426;
}

.middle-list {
  width: 343px;
  margin: 12px auto 0px;
  display: flex;
  flex-direction: column;
  align-items: center;

  img {
    width: 100%;
    height: 100%;
    display: block;
    margin-bottom: 15px;
  }

  .text {
    height: 21px;
    line-height: 21px;
    margin-bottom: 25px;
    font-family: @PingFangSC-Regular;
    font-size: 15px;
    color: rgba(255, 255, 255, 0.92);
    letter-spacing: 0;
    font-weight: 400;
  }
}

.filter-content {
  margin: 16px 14px 0;
}

.filter-list {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 22.5px 8px 0px;
}

.filter-list {
  display: flex;
  flex-wrap: wrap;

  &-item {
    color: rgba(255, 255, 255, 0.92);
    letter-spacing: 0;
    text-align: center;
    position: relative;
    width: 33%;
    padding-bottom: 25px;

    &-state {
      font-family: @PingFangSC-Medium;
      font-size: 21px;
      height: 28.5px;
      line-height: 28.5px;
    }

    &-clean {
      color: #dba251; // 需清洁：黄色
    }

    &-replace {
      color: #ff3141; // 需更换：红色
    }
  }

  // &-item::after {
  //    content: '';
  //   position: absolute;
  //   border-left: 1px solid rgba(255, 255, 255, 0.1);
  //   height: 30px;
  //   right: 0.5px;
  //   top: 12px;
  // }

  &-item:last-of-type:after {
    display: none;
  }
}
// 每行3个
.filter-list-3 {
  .filter-list-item:nth-child(3):after {
    display: none;
  }
}
// 每行2个
.filter-list-2 {
  .filter-list-item:nth-child(2):after {
    display: none;
  }

  .filter-list-item {
    width: 50%;
  }
}
.filter-list-item-name {
  color: rgba(255, 255, 255, 0.6);
}

.filter-tip {
  margin-left: 6px;
  margin-bottom: 20px;

  .filter-tip-item {
    margin-top: 12px;
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    letter-spacing: 0;
    font-weight: 400;
  }
}

// 滤网状态说明块
.filter-status-tip {
  width: 347px;
  margin: 14px auto 0;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  background: rgba(82, 89, 104, 0.2);
  border-radius: 20px;
  backdrop-filter: blur(30.68px);
  box-sizing: border-box;
  position: relative;

  // 使用伪元素实现渐变边框
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 20px;
    padding: 0.5px;
    background: linear-gradient(127deg, rgba(201, 232, 255, 0.15) 31%, rgba(201, 232, 255, 0) 78%);
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  .filter-status-title {
    font-family: @PingFangSC-Regular;
    font-size: 15px;
    font-weight: normal;
    line-height: normal;
    letter-spacing: 0;
    color: #ffffff;
    margin-bottom: 14px;
  }

  .filter-status-desc {
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    font-weight: normal;
    line-height: 18px;
    letter-spacing: 0;
    color: rgba(255, 255, 255, 0.6);
  }
}

.reset {
  min-height: 50px;
  position: absolute;
  width: 100%;
  bottom: 0;
  padding: 12px 20px 20px;
  box-sizing: border-box;
  background-color: #222426;

  .reset-button {
    display: flex;
    justify-content: space-between;
  }

  .bottom-btn {
    width: 161.5px;
  }
}

.show-reset {
  padding-bottom: 82px;
}

.nav-icon {
  width: 24px;
  height: 24px;
  filter: brightness(0) invert(1);
}

.bottom-btn-phone.jhk-button {
  background: transparent !important;
  background-image: none !important;
  color: #ffffff !important;
  border: none !important;
  box-shadow: none !important;
}

.bottom-btn-phone.jhk-button::after {
  border: 0.5px solid rgba(255, 255, 255, 0.4) !important;
}

.reset-button .bottom-btn.jhk-button--primary {
  background: none !important;
  background-image: linear-gradient(180deg, #f2c585 0%, #d19744 100%) !important;
  color: #1c1c1e !important;
  border: none !important;
  box-shadow: none !important;
}
</style>
