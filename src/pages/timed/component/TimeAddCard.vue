<template>
  <div>
    <!-- 定时优化 -->
    <!-- 开启操作 -->
    <div class="setting-title">开关设置</div>
    <div class="open-button">
      <BaseText :rightType="2" leftValue="定时开启" :isAllCornerRadius="!state.isOpen" :isTop="state.isOpen">
        <div slot="brand">
          <switch-green :value="state.isOpen" @input="openOperate(1)" />
        </div>
      </BaseText>
    </div>
    <!-- 开启时间 -->
    <div v-show="state.isOpen" class="on-off-time-card">
      <BaseText
        :rightType="2"
        leftValue="开启时间"
        :isAllCornerRadius="!state.isOpen"
        :isBottom="state.isOpen"
        @addTo="state.showOnTimeSelect = !state.showOnTimeSelect"
      >
        <div slot="brand">
          <div class="on-time" :class="state.showOnTimeSelect ? 'on-time-expand' : ''">
            {{ state.onTime }}
          </div>
        </div>
      </BaseText>
      <div v-if="state.showOnTimeSelect" class="on-off-time">
        <hr />
        <van-datetime-picker
          v-model="state.onTime"
          type="time"
          :min-hour="0"
          :max-hour="23"
          :visible-item-count="5"
          :item-height="35"
          :show-toolbar="false"
        />
      </div>
    </div>
    <!-- 执行 -->
    <ExecuteType
      ref="executeTypeTop"
      v-if="state.commands.length && state.isOpen"
      @executeModel="executeModel"
      :isAdd="props.isAdd"
      :type="0"
      :commands="state.commands"
    />
    <!-- 关闭操作 -->
    <div :class="state.isOpen ? 'close-button' : 'open-button'">
      <BaseText :rightType="2" leftValue="定时关闭" :isAllCornerRadius="!state.isClose" :isTop="state.isClose">
        <div slot="brand">
          <switch-green :value="state.isClose" @input="openOperate(0)" />
        </div>
      </BaseText>
    </div>
    <!-- 关闭时间 -->
    <div v-show="state.isClose" class="on-off-time-card">
      <BaseText
        :rightType="2"
        leftValue="关闭时间"
        :isAllCornerRadius="!state.isClose"
        :isBottom="state.isClose"
        @addTo="state.showOffTimeSelect = !state.showOffTimeSelect"
      >
        <div slot="brand">
          <div class="on-time" :class="state.showOffTimeSelect ? 'on-time-expand' : ''">
            {{ state.offTime }}
          </div>
        </div>
      </BaseText>
      <div v-if="state.showOffTimeSelect" class="on-off-time">
        <hr />
        <van-datetime-picker
          v-model="state.offTime"
          type="time"
          :min-hour="0"
          :max-hour="23"
          :visible-item-count="5"
          :item-height="35"
          :show-toolbar="false"
        />
      </div>
    </div>
    <ExecuteType
      ref="executeTypeBottom"
      v-if="state.commandBottom.length && state.isClose"
      @executeModel="executeModel"
      :isAdd="props.isAdd"
      :type="1"
      :commands="state.commandBottom"
    />
    <div class="warp-content" v-show="state.isOpen || state.isClose">
      <div class="setting-title">重复</div>
      <div class="on-off-radio-card">
        <div v-for="(item, index) in REPEATCHOISE" :key="'base-text' + index">
          <BaseText
            :rightType="item.rightType"
            :leftValue="item.leftValue"
            :isTop="item.isTop"
            :isBottom="state.repeatType === REPEATTYPE.CUSTOM ? false : item.isBottom"
            @addTo="settingRepeat(item.status)"
          >
            <div slot="brand" v-if="state.repeatType === item.status">
              <img :src="SELECTED_IMG" class="img" />
            </div>
            <div />
          </BaseText>
        </div>
        <div />
        <div class="week-list" v-if="state.repeatType === REPEATTYPE.CUSTOM">
          <div
            v-for="(item, index) in state.WEEKINFO"
            :key="'week-list' + index"
            :class="item.isSelect ? 'select-week' : 'week-title'"
            @click="item.isSelect = !item.isSelect"
          >
            <div class="week-current">{{ item.name }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 二级弹框 -->
    <PopUpSheet
      class="time-add-card"
      :show-pop-up="state.showTimeDetail"
      @onClickClose="onClickCloseDetail(1)"
      :showBottom="false"
      :isDefinedTop="true"
      getContainer="#timed_list_page"
    >
      <div slot="is-defined-top">
        <div class="title">
          <span class="title-left" @click="onClickCloseDetail(1)">返回</span>
          <span class="title-center">{{ state.detailTitle }}</span>
          <span class="title-right" />
        </div>
      </div>
      <div slot="middle-content" class="time-add-card-content">
        <div v-for="(item, index) in state.executeList" :key="'base-text' + index">
          <BaseText
            :rightType="item.rightType"
            :leftValue="item.leftValue"
            :isTop="item.isTop"
            :isBottom="state.repeatType === REPEATTYPE.CUSTOM ? false : item.isBottom"
            @addTo="settingDetail(item, 1)"
          >
            <div slot="brand" v-if="state.currentDetail == item.status">
              <img :src="SELECTED_IMG" class="img" />
            </div>
            <div />
          </BaseText>
        </div>
      </div>
    </PopUpSheet>
    <PopUpSheet
      class="time-add-card"
      :show-pop-up="state.showTimeDetailBottom"
      @onClickClose="onClickCloseDetail(0)"
      :showBottom="false"
      :isDefinedTop="true"
      getContainer="#timed_list_page"
    >
      <div slot="is-defined-top">
        <div class="title">
          <span class="title-left" @click="onClickCloseDetail(0)">返回</span>
          <span class="title-center">{{ state.detailTitle }}</span>
          <span class="title-right" />
        </div>
      </div>
      <div slot="middle-content" class="time-add-card-content">
        <div v-for="(item, index) in state.executeListBottom" :key="'base-text' + index">
          <BaseText
            :rightType="item.rightType"
            :leftValue="item.leftValue"
            :isTop="item.isTop"
            :isBottom="state.repeatType === REPEATTYPE.CUSTOM ? false : item.isBottom"
            @addTo="settingDetail(item, 0)"
          >
            <div slot="brand" v-if="state.currentDetailBottom == item.status">
              <img :src="SELECTED_IMG" class="img" />
            </div>
            <div />
          </BaseText>
        </div>
      </div>
    </PopUpSheet>
  </div>
</template>

<script setup>
import _global from '@/utils/global';
import { reactive, ref } from 'vue';
import PopUpSheet from '@/components/base/PopUpSheet.vue';
import SELECTED_IMG from '@/assets/images/timed/selected.png';
import BaseText from './BaseText';
import ExecuteType from './ExecuteType';
import SwitchGreen from '@/components/SwitchGreen';
import {
  WEEKINFO,
  REPEATCHOISE,
  parseRange,
  DAILYTYPE,
  REPEATTYPE,
  POWERSTATUS,
  getCurrentTime,
  FUNCTIONCPDE,
} from './commonData.js';
import { getCloudTimersConfig } from '@/api/timed.js';
const props = defineProps({
  timedObj: {
    type: Object,
    default: () => ({}),
  },
  showTimeAdd: {
    type: Boolean,
    default: false,
  },
  editInfo: {
    type: Object,
    default: () => ({}),
  },
  isAdd: {
    type: Boolean,
    default: true,
  },
});
const executeTypeTop = ref(null);
const executeTypeBottom = ref(null);
const state = reactive({
  //开关机状态
  powerStatus: POWERSTATUS.MIX, //默认开机
  // 开机时间
  onTime: getCurrentTime(),
  // 关机时间
  offTime: getCurrentTime(),
  showOnTimeSelect: false,
  showOffTimeSelect: false,
  // 重复频率
  repeatType: REPEATTYPE.ONLYONE, //仅1次、每天、工作日、周末、自定义 1,2,3,4,5
  showTimeDetail: false, //详情弹框
  showTimeDetailBottom: false, //详情弹框
  executeList: [], //详情数据
  executeListBottom: [], //详情数据
  currentDetail: '', //二级弹框的信息
  currentDetailBottom: '', //二级弹框的信息
  detailTitle: '', //详情标题
  WEEKINFO,
  commands: [],
  conflictCommands: [],
  tempPowerInfo: {}, //开关机信息
  isClose: false,
  isOpen: false,
  commandBottom: [], //关闭执行的指令
});
const openOperate = (val) => {
  if (!val) {
    state.isClose = !state.isClose;
  } else {
    state.isOpen = !state.isOpen;
  }
};
const setEditInfo = () => {
  if (props.editInfo.timerCycle === 1) {
    state.repeatType = REPEATTYPE.ONLYONE;
  } else {
    if (props.editInfo.timerCycleDays === DAILYTYPE.ALLWEEK) {
      state.repeatType = REPEATTYPE.EVERYDAY;
    } else if (props.editInfo.timerCycleDays === DAILYTYPE.RESTDAY) {
      state.repeatType = REPEATTYPE.RESTDAT;
    } else if (props.editInfo.timerCycleDays === DAILYTYPE.WORKDAY) {
      state.repeatType = REPEATTYPE.WORKDAY;
    } else {
      state.repeatType = REPEATTYPE.CUSTOM;
      const val = props.editInfo.timerCycleDays.split(',');
      state.WEEKINFO.forEach((ele, index) => {
        ele.isSelect = val.includes(index + 1 + '');
      });
    }
  }
  //开关机
  state.powerStatus = props.editInfo.powerStatus;
  if (props.editInfo.timerCycleDetail?.length > 1) {
    state.powerStatus = POWERSTATUS.MIX;
    state.onTime = props.editInfo.timerCycleDetail[0].timePoint;
    state.offTime = props.editInfo.timerCycleDetail[1].timePoint;
  } else {
    const value = props.editInfo.timerCycleDetail[0]?.seqNumber;
    if (!value) {
      state.onTime = props.editInfo.timerCycleDetail[0].timePoint;
    } else {
      state.offTime = props.editInfo.timerCycleDetail[0].timePoint;
    }
    if (props.editInfo?.timerCycleDetail[0]?.actions[0]?.params?.onAndOff?.value === '0') {
      //兼容老数据，关机操作
      state.offTime = props.editInfo.timerCycleDetail[0].timePoint;
      state.onTime = getCurrentTime();
    }
  }
  const actionCopy = props.editInfo?.actionCopy;
  if (actionCopy.length === 1 && actionCopy[0].params?.onAndOff?.value === '0') {
    //兼容老数据，关机操作
    actionCopy[0].seqNumber = 1;
  }
  state.commands.forEach((ele) => {
    ele.rightValue = actionCopy
      ?.filter((eles) => eles?.seqNumber === 0)
      ?.find((ls) => ls.command === ele.code)?.actValue;
    ele.params = actionCopy?.filter((eles) => eles?.seqNumber === 0)?.find((ls) => ls.command === ele.code)?.params;
    const keys = ele.params;
    keys &&
      Object.keys(keys).map((ls) => {
        ele.currentStatus = keys[ls].value;
        ele.status = ele.currentStatus;
      });
  });
  state.commandBottom.forEach((ele) => {
    ele.rightValue = actionCopy
      ?.filter((eles) => eles?.seqNumber === 1)
      ?.find((ls) => ls.command === ele.code)?.actValue;
    ele.params = actionCopy?.filter((eles) => eles?.seqNumber === 1)?.find((ls) => ls.command === ele.code)?.params;
    const keys = ele.params;
    keys &&
      Object.keys(keys).map((ls) => {
        ele.currentStatus = keys[ls].value;
        ele.status = ele.currentStatus;
      });
  });
  actionCopy?.filter((eles) => eles?.seqNumber === 0).length && (state.isOpen = true);
  actionCopy?.filter((eles) => eles?.seqNumber === 1).length && (state.isClose = true);
};
const getCloudTimeData = () => {
  if (state.isOpen) {
    state.topInfo = executeTypeTop.value.getData();
  }
  if (state.isClose) {
    state.bottomInfo = executeTypeBottom.value.getData();
  }
  return state;
};
defineExpose({
  //暴漏方法给父组件
  getCloudTimeData,
});
/**
 * 设置重复类型
 * @param {string|number} value 重复类型枚举值
 * @returns {void}
 */
const settingRepeat = (value) => {
  state.repeatType = value;
};
/**
 * 设置执行详情选项
 * @param {Object} value 选中的详情项
 * @param {number} type 1 为开启侧，0 为关闭侧
 * @returns {void}
 */
const settingDetail = (value, type) => {
  if (type) {
    executeTypeTop.value.handlers();
    state.currentDetail = value.status;
    state.commands.forEach((ele) => {
      if (ele.code === value.code) {
        ele.rightValue = value.leftValue;
        ele.currentStatus = value.status; //记住当前选择的状态
        ele.params = {
          [value.codeInner]: {
            value: value.status,
          },
        };
      }
    });
  } else {
    executeTypeBottom.value.handlers();
    state.currentDetailBottom = value.status;
    state.commandBottom.forEach((ele) => {
      if (ele.code === value.code) {
        ele.rightValue = value.leftValue;
        ele.currentStatus = value.status; //记住当前选择的状态
        ele.params = {
          [value.codeInner]: {
            value: value.status,
          },
        };
      }
    });
  }
  onClickCloseDetail(type);
};
const onClickCloseDetail = (value) => {
  if (value) {
    state.showTimeDetail = false;
  } else {
    state.showTimeDetailBottom = false;
  }
};
const replaceText = (attributes, i) => {
  const replaceModel = ['${name}', '${value}', '${suffix}', '${formula}', '${value.name}'];
  const replaceMValue = ['name', 'value', 'suffix', 'formula', 'detail'];
  let copyValue = JSON.parse(JSON.stringify(attributes.displayTemplate));
  replaceModel.forEach((ele, index) => {
    const tempAttribute =
      replaceMValue[index] === 'suffix' ? ' ' + attributes[replaceMValue[index]] : attributes[replaceMValue[index]];
    copyValue = copyValue.replace(ele, replaceMValue[index] !== 'detail' ? tempAttribute : attributes.value[i].name);
  });
  return copyValue;
};
const computedStep = (start = 0, end = 0, step = 0) => {
  const val = [];
  for (let i = start; i <= end; i += step) {
    val.push({
      value: i,
      name: i,
    });
  }
  return val;
};
const init = () => {
  state.WEEKINFO.forEach((ele) => {
    ele.isSelect = false;
  });
  state.isOpen = false;
  state.isClose = false;
};
const executeModel = (currentItem, isPower) => {
  state.currentDetail = '';
  state.currentDetailBottom = '';
  const attributes = currentItem?.attributes[0];
  state.detailTitle = '设置' + attributes?.name;
  if (typeof attributes.value == 'string') {
    attributes.displayTemplate = attributes.displayTemplate.replace('${value}', '${value.name}');
    const { min, max } = parseRange(attributes.value);
    attributes.value = computedStep(min, max, +attributes.step || 10);
  }
  const resp = attributes?.value.map((ele, index) => {
    const value = replaceText(attributes, index);
    return {
      leftValue: value,
      isTop: !index,
      isBottom: attributes?.value.length === index + 1,
      rightType: 2,
      status: ele.value,
      code: currentItem.code, //外层记住已选择
      codeInner: attributes.code, //里层的code
      // isSelectStatus: currentItem.currentStatus
    };
  });
  if (isPower) {
    return resp;
  }
  const keys = currentItem.params;
  currentItem.currentStatus &&
    keys &&
    Object.keys(keys).map((ele) => {
      currentItem.currentStatus = keys[ele].value;
    });
  if (currentItem.isTop) {
    state.showTimeDetail = true;
    state.executeList = resp;
    state.currentDetail = currentItem.currentStatus;
  } else {
    state.showTimeDetailBottom = true;
    state.executeListBottom = resp;
    state.currentDetailBottom = currentItem.currentStatus;
  }
};
//获取指令信息
const getCommands = async () => {
  const { accountInfo } = _global.data;
  const { deviceId, partner } = _global.data?.deviceInfo?.detail ?? {};
  const params = {
    accessToken: _global.data.accountInfo.token,
    header: {
      messageId: 'cloundTime' + Date.now(),
    },
    payload: {
      sourceType: 20,
      partner: partner?.id,
      customerId: accountInfo?.customerId,
      deviceId: deviceId,
    },
  };
  const res = await getCloudTimersConfig(params);
  if (res.data?.payload?.status === 'SUCCESS') {
    state.commands = res.data?.payload?.commands;
    state.tempPowerInfo = state.commands.find((ele) => ele.code === FUNCTIONCPDE.POWER);
    // state.commands = state.commands.filter(ele => ele.code !== FUNCTIONCPDE.POWER); //开启操作下过滤调开关机操作
    state.conflictCommands = res.data?.payload?.conflictCommands;
    state.commandBottom = JSON.parse(JSON.stringify(res.data?.payload?.commands)); //关闭操作下不过滤开关机
    init();
    !props.isAdd && setEditInfo();
  }
};
getCommands();
</script>

<style lang="less" scoped>
.setting-title {
  font-size: 12px;
  color: #999999;
  letter-spacing: 0;
  font-weight: 400;
}

.warp-content {
  margin-top: 20px;
}

.base-text,
.base-text-top,
.base-text-bottom,
.base-text-radius {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

.img {
  width: 20px;
  height: 20px;
}

.on-off-radio-card,
.on-off-time-card {
  margin: 0px 0 10px 0;
}

.on-time {
  width: 60px;
  height: 24.5px;
  line-height: 24.5px;
  background: #cccccc33;
  border-radius: 12.5px;
  font-family: @PingFangSC-Regular;
  font-size: 16px;
  color: #666;
  letter-spacing: 0;
  text-align: center;
  font-weight: 400;
}

.on-time-expand {
  color: #13bdc0;
}

.on-off-time {
  background-color: #fff;
  border-radius: 0 0 12px 12px;

  hr {
    height: 1px;
    border: none;
    background-color: #ebebeb;
    margin: 0 15px;
  }

  .van-picker {
    width: 50%;
    margin-left: 25%;
    padding: 8px 0px;
  }
}

.week-list {
  display: flex;
  justify-content: space-between;
  border-radius: 0 0 12px 12px;
  background: #ffffff;
  padding-top: 5px;
  padding-bottom: 30px;
  padding-left: 28px;
  padding-right: 28px;

  .week-title {
    font-size: 16px;
    color: #1a1a1a;
    letter-spacing: 0;
    font-weight: 400;
    width: 37px;
    height: 42px;
  }

  .select-week {
    background-image: linear-gradient(-38deg, #13bdc0 0%, #22cacd 96%);
    box-shadow: 0px 11px 22px 0px rgba(24, 193, 194, 0.13);
    border-radius: 9px;
    width: 37px;
    height: 42px;
    color: #ffffff;
  }

  .week-current {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }
}

.title {
  height: 16px;
  line-height: 16px;
  display: flex;
  justify-content: space-between;
  margin: 18px;

  &-left {
    width: 50px;
    font-size: 16px;
    color: #999999;
    text-align: center;
    font-weight: 400;
  }

  &-center {
    font-size: 16px;
    color: #000000;
    text-align: center;
    font-weight: 500;
  }

  &-right {
    width: 50px;
    font-size: 16px;
    color: #13bdc0;
    text-align: center;
    font-weight: 500;
  }
}
.open-button {
  margin-top: 10px;
}
.close-button {
  margin-top: 30px;
}
</style>
