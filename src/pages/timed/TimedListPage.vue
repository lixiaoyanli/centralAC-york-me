<template>
  <div class="timed-list-page" id="timed_list_page">
    <!-- 列表内容 -->
    <div class="content">
      <NavBar>定时列表</NavBar>
      <div class="content-warp">
        <div v-for="item in data.quickTimedList" :key="item.cloudTimerId">
          <div class="card-item">
            <BaseText :rightType="1" :rightValue="quickTimed" :isAllCornerRadius="true" @addTo="SelectTime(item)">
              <div slot="left">
                <span class="left-name">
                  {{ POWER_ON_OFF[powerStatus] }}
                </span>
              </div>
            </BaseText>
          </div>
        </div>
        <div v-for="item in data.seniorTimedList" :key="item.keyIndex" class="warpper">
          <div class="card-item">
            <TimedCard
              :timedObj="item"
              :commands="data.commands"
              @onChangeSwitch="onChangeSwitch"
              @clickDeleteBtn="clickDeleteBtn"
              @addTimeTask="addTimeTask"
              @gotoEdit="gotoEdit"
            />
          </div>
        </div>
      </div>
    </div>
    <!-- 添加定时按钮 -->
    <BottomButtonHisenseGreen class="empty-back-btn" button-name="添加定时" @bottomBtnClick="addTimeTask" />
    <!-- 快捷定时选择时间 -->
    <PopUpSheet
      :show-pop-up="data.showTimeSelect"
      @onClickClose="data.showTimeSelect = false"
      :isDefinedTop="true"
      :popKey="data.popKey"
    >
      <div slot="is-defined-top">
        <div class="title">
          <span class="title-left" @click="data.showTimeSelect = false">取消</span>
          <span class="title-center">
            {{ POWER_ON_OFF[powerStatus] }}
          </span>
          <span class="title-right" @click="confirms">确定</span>
        </div>
      </div>
      <div slot="middle-content">
        <div class="warper">
          <van-picker :columns="data.columns" :visible-item-count="5" v-model="data.timePoint" @change="onTimeChange" />
        </div>
      </div>
    </PopUpSheet>
    <!-- 添加定时 -->
    <PopUpSheet
      class="time-add-card"
      :show-pop-up="data.showTimeAdd"
      @onClickClose="onClickCloseAdd"
      :isDefinedTop="true"
      :showBottom="false"
      getContainer="#timed_list_page"
    >
      <div slot="is-defined-top">
        <div class="title">
          <span class="title-left" @click="onClickCloseAdd">取消</span>
          <span class="title-center">
            {{ data.isAdd ? '设置定时' : '编辑' }}
          </span>
          <span class="title-right" @click="confirmsAdd">保存</span>
        </div>
      </div>
      <div slot="middle-content" class="time-add-card-content">
        <TimeAddCard ref="timeAddCardRef" v-if="data.showTimeAdd" :isAdd="data.isAdd" :editInfo="data.editInfo" />
      </div>
    </PopUpSheet>
    <!-- 定时开关变更，需要重置日期时确认信息 -->
    <van-dialog
      v-model="data.dialogVisible"
      show-cancel-button
      class="dialog"
      confirm-button-color="#17b7bd"
      @confirm="updateTimers(data.updateDataObj)"
    >
      <div class="dialog-cont font-14 text-light text-center">
        {{ updateText }}
      </div>
    </van-dialog>
  </div>
</template>

<script setup>
import { throttle as $LoThrottle } from 'lodash-es';
import NavBar from '@/components/base/NavBar.vue';
import TimedCard from './component/TimedCard';
import TimeAddCard from './component/TimeAddCard';
import BaseText from './component/BaseText';
import { POWER_ON_OFF, REPEATCHOISE, WEEKINFO, COMMAND, FUNCTIONCPDE } from './component/commonData.js';
import PopUpSheet from '@/components/base/PopUpSheet.vue';
import BottomButtonHisenseGreen from '@/components/base/BottomButtonHisenseGreen';
import { reactive, computed, ref, nextTick } from 'vue';
import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import { getJHLApiParams } from '@/utils/global';
// const { categoryCode, productCode } = getJHLApiParams();
import dayjs from 'dayjs';
import { JHKToast } from '@/components/jhkui';
import { useStore } from '@/hooks/vueApi.js';
import {
  getCloudTimersList,
  cloudTimersUpdateStatus,
  cloudTimersDelete,
  cloudTimersAdd,
  cloudTimersUpdate,
  getCloudTimersConfig,
} from '@/api/timed.js';
const timeAddCardRef = ref(null);

const data = reactive({
  //云定时列表
  quickTimedList: [],
  //云定时列表
  seniorTimedList: [],
  // 快捷定时选择时间弹出层
  showTimeSelect: false,
  // 快捷定时选择时间弹出层--时间
  timePoint: '请选择',
  // 定时card的id
  cloudTimerId: '',
  // 添加定时
  showTimeAdd: false,
  isAdd: true,
  editInfo: {},
  commands: [],
  columns: [],
  // 定时开关变更，需要重置日期时确认信息弹框
  dialogVisible: false,
  // 指令文案
  actionStr: '',
  // 要更新的数据
  updateDataObj: {},
  popKey: '',
});
// 开关机状态

const store = useStore();
const powerStatus = computed(() => {
  // 保存的定时
  // const powerTimed =
  //   data.quickTimedList[0]?.timerCycleDetail[0]?.actions[0]?.params?.onAndOff
  //     ?.value;
  // 空调的开关机状态
  const serviceOnOff = store.state.deviceStatus?.powerStatus === '1' ? '0' : '1';
  // 存在定时取定时数据，不存在时当前是开机状态显示定时关机，当前是关机状态显示定时开机
  return serviceOnOff;
});
const quickTimed = computed(() => {
  const powerTimed = data.quickTimedList[0]?.timerCycleDetail[0]?.actions[0]?.params?.onAndOff?.value;
  if (store.state.deviceStatus?.powerStatus !== powerTimed) {
    return data.quickTimedList[0]?.timerCycleDetail[0]?.timePoint || '请选择';
  } else {
    return '请选择';
  }
});
// 更新文案
const updateText = computed(() => {
  let text = '此定时更新为';
  if (data.updateDataObj.timerCycleDays === dayjs().format('YYYY-MM-DD')) {
    text += '今天';
  } else {
    text += '明天';
  }
  // const actionStrList = data.actionStr.split(' ');
  text += data.actionStr + '，确认开启？';
  return text;
  // '今天/明天xx：xx开机/关机'+'，确认开启？'
});
const checkNet = () => {
  if (store.getters.isNetDisconnected) {
    JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络后重试' });
    return false;
  }
};
const getCommands = async () => {
  checkNet();
  const res = await getCloudTimersConfig();
  if (res.data?.payload?.status === 'SUCCESS') {
    data.commands = res.data.payload.commands || [];
  } else {
    data.commands = [];
  }
  getTimersList();
};
getCommands();
const getTimersList = async () => {
  checkNet();
  const res = await getCloudTimersList();
  data.quickTimedList = [];
  data.seniorTimedList = [];
  if (res?.data?.payload?.status === 'SUCCESS') {
    const timedList = res?.data?.payload?.cloudTimers;
    timedList.forEach((item) => {
      if (item.timerWay === 1) {
        // 高级定时
        data.seniorTimedList.push({
          ...item,
          keyIndex: item.cloudTimerId + '' + new Date().getTime(),
        });
      } else if (item.timerWay === 2) {
        // 快捷定时
        data.quickTimedList = [item];
      }
    });
    if (data.quickTimedList.length === 0) {
      // 不存在快捷定时时，添加一条数据
      data.quickTimedList = [
        {
          cloudTimerId: '',
          timerWay: 2,
          timerCycleDays: '',
          timerStatus: 0,
          ignoreNext: '1',
          timerCycleDetail: [
            {
              seqNumber: '0',
              timePoint: '',
              actions: [],
            },
          ],
        },
      ];
    }
  }
};

// 快捷定时选择时间
const SelectTime = (timedObj) => {
  data.popKey = new Date().getTime() + '';
  nextTick(() => {
    data.cloudTimerId = timedObj.cloudTimerId;
    if (data.quickTimedList[0]?.timerCycleDetail[0]?.timePoint) {
      data.timePoint = '取消定时';
    } else {
      data.timePoint = '请选择';
    }
    data.columns = getColumns();
    data.showTimeSelect = true;
  });
};
// 定时开启/关闭开关
const onChangeSwitch = async (timedObj, actionStr) => {
  checkNet();
  const payload = {
    cloudTimerId: timedObj.cloudTimerId,
    timerStatus: timedObj.timerStatus,
  };
  const res = await cloudTimersUpdateStatus(payload);
  getTimersList();
  if (res?.data?.payload?.status === 'SUCCESS') {
  } else {
    const errorCode = res.data?.payload?.errorCode;
    if (errorCode === 'taskOnceTimeInvalid') {
      if (timedObj.timerStatus) {
        data.cloudTimerId = timedObj.cloudTimerId;
        data.actionStr = actionStr;
        data.updateDataObj = JSON.parse(JSON.stringify(timedObj));
        const selectTime = timedObj.timerCycleDetail[0]?.timePoint || '';
        const now = dayjs().format('HH:mm');
        if (selectTime < now) {
          data.updateDataObj.timerCycleDays = dayjs().add(1, 'day').format('YYYY-MM-DD');
        } else {
          data.updateDataObj.timerCycleDays = dayjs().format('YYYY-MM-DD');
        }
        data.dialogVisible = true;
        // updateTimers(timedObj)
      }
    } else {
      // JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
      showErrorInfo(errorCode);
    }
  }
};
// 删除
const clickDeleteBtn = async (timedObj) => {
  checkNet();
  const cloudTimerIds = [timedObj.cloudTimerId];
  const res = await cloudTimersDelete(cloudTimerIds);
  if (res?.data?.payload?.status === 'SUCCESS') {
    // JHKToast({ brandTheme: 'york', message: '删除定时成功' });
    data.showTimeSelect = false;
    getTimersList();
  } else {
    if (res?.data?.payload?.errorCode === 'dataNotFound') {
      JHKToast({ brandTheme: 'york', message: '此定时已被删除' });
      getTimersList();
      return;
    }
    JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
  }
};
const listMapping = { 请选择: 0, 取消定时: 0 };
const getColumns = () => {
  let list = ['请选择'];
  if (data.quickTimedList[0]?.timerCycleDetail[0]?.timePoint) {
    list = ['取消定时'];
  }
  for (let i = 1; i <= 48; i++) {
    const key = i / 2 + '小时';
    list.push(key);
    listMapping[key] = i * 1000 * 60 * 30;
  }
  return list;
};
// 选择时间
const onTimeChange = (picker, value) => {
  data.timePoint = value;
};
// 选择时间点击确认
const confirms = $LoThrottle(() => {
  checkNet();
  if (data.timePoint === '请选择' || data.timePoint === '取消定时') {
    // 关闭定时
    if (data.cloudTimerId) {
      clickDeleteBtn({ cloudTimerId: data.cloudTimerId });
    } else {
      data.showTimeSelect = false;
    }
  } else {
    // 开启一次性定时
    const time = dayjs(listMapping[data.timePoint] + new Date().getTime()).format('YYYY-MM-DD HH:mm');
    const payload = {
      timerWay: 2, //快捷定时
      timerCycle: 1, //一次性定时
      timerCycleDays: time.split(' ')[0], //一次性定时的时间
      timerCycleDetail: [
        {
          seqNumber: 0,
          timePoint: time.split(' ')[1], //执行时间点
          actions: [
            {
              index: 0,
              command: FUNCTIONCPDE.POWER,
              params: {
                onAndOff: {
                  value: powerStatus.value,
                },
              },
            },
          ],
        },
      ],
    };
    if (data.cloudTimerId) {
      // 更新云定时
      updateTimers(payload);
    } else {
      // 新增云定时
      addTimers(payload);
    }
  }
}, 1500);
// 新增云定时
const addTimers = async (payload) => {
  checkNet();
  const res = await cloudTimersAdd(payload);
  if (res?.data?.payload?.status === 'SUCCESS') {
    JHKToast({ brandTheme: 'york', message: '定时成功' });
    // 智控首页状态区域展示“空调将在xx小时后关/开机”?????????
    data.showTimeSelect = false;
    data.showTimeAdd = false;
    data.isAdd = true;
    getTimersList();
  } else {
    const errorCode = res.data?.payload?.errorCode;
    showErrorInfo(errorCode);
    data.showTimeSelect = false;
    // 失败时，不隐藏卡片
    // data.showTimeAdd = false;
    data.isAdd = true;
  }
};
// 更新云定时
const updateTimers = async (payload) => {
  payload.cloudTimerId = data.cloudTimerId;
  const res = await cloudTimersUpdate(payload);
  if (res?.data?.payload?.status === 'SUCCESS') {
    JHKToast({ brandTheme: 'york', message: '定时成功' });
    data.showTimeSelect = false;
    data.showTimeAdd = false;
    data.dialogVisible = false;
    data.isAdd = true;
    getTimersList();
  } else {
    const errorCode = res.data?.payload?.errorCode;
    showErrorInfo(errorCode);
    data.showTimeSelect = false;
    // data.showTimeAdd = false;
    data.dialogVisible = false;
    // data.isAdd = true;
  }
};
const showErrorInfo = (errorCode) => {
  if (errorCode === 'taskOutRange') {
    JHKToast({ brandTheme: 'york', message: '定时数量已达上限，请删除后再进行添加' });
  } else if (errorCode === 'taskOnceTimeInvalid') {
    JHKToast({ brandTheme: 'york', message: '一次性任务必须大于当前时间，请重新选择' });
  } else if (errorCode === 'taskTimeConflicts') {
    JHKToast({ brandTheme: 'york', message: '选定时间已设置定时，请修改时间后再试' });
  } else if (errorCode === 'taskOutRangeShortcut') {
    JHKToast({ brandTheme: 'york', message: '快捷定时任务单个设备仅允许定义一个，请删除后再进行添加' });
    getTimersList();
  } else if (errorCode === 'dataNotFound') {
    JHKToast({ brandTheme: 'york', message: '此定时已被删除，无法编辑' });
    data.showTimeAdd = false;
    getTimersList();
  } else {
    JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
  }
};
// 添加定时任务
const addTimeTask = () => {
  data.showTimeAdd = true;
  data.cloudTimerId = '';
};
const gotoEdit = (value, actions, powerStatus) => {
  data.showTimeAdd = true;
  data.editInfo = value;
  data.editInfo.actionCopy = actions;
  data.editInfo.powerStatus = powerStatus;
  data.isAdd = false;
  data.cloudTimerId = value.cloudTimerId;
};
// 关闭添加定时弹出层
const onClickCloseAdd = () => {
  data.showTimeAdd = false;
  data.isAdd = true;
};
// 新增/更新高级定时
const confirmsAdd = $LoThrottle(() => {
  checkNet();
  const timeAddCardData = timeAddCardRef.value?.getCloudTimeData();
  // data.cloudTimerId = timeAddCardData.cloudTimerId;
  if (!timeAddCardData.isOpen && !timeAddCardData.isClose) {
    JHKToast({ brandTheme: 'york', message: '请设置定时详情后保存' });
    return false;
  }
  const repeatType = timeAddCardData.repeatType;
  // 日期
  let timerCycle = 2;
  let timerCycleDays = '';
  if (repeatType === '1') {
    timerCycle = 1;
    //关闭下操作
    const selectTime = timeAddCardData.isOpen ? timeAddCardData.onTime : timeAddCardData.offTime;
    const now = dayjs().format('HH:mm');
    if (selectTime < now) {
      timerCycleDays = dayjs().add(1, 'day').format('YYYY-MM-DD');
    } else {
      timerCycleDays = dayjs().format('YYYY-MM-DD');
    }
  } else if (repeatType === '5') {
    const timerCycleList = [];
    WEEKINFO.forEach((item) => {
      if (item.isSelect) {
        timerCycleList.push((item.id + 1).toString());
      }
    });
    timerCycleDays = timerCycleList.join(',');
  } else {
    REPEATCHOISE.forEach((item) => {
      if (item.status === repeatType) {
        timerCycleDays = item.value;
      }
    });
  }
  const eventList = [];
  const timerCycleDetail = [];
  // 时间和指令
  if (timeAddCardData.isOpen) {
    // 定时开机
    // action指令
    const commands = timeAddCardData.commands;
    const actionList = [];
    const resp = timeAddCardData.topInfo.EXECUTECOMMOND.filter((ele) => ele.isSelect);
    if (!resp.length) {
      JHKToast({ brandTheme: 'york', message: '请选择要开启的控制指令' });
      return false;
    }
    resp.forEach((ls) => {
      if (ls.code === COMMAND.SetTemperature) {
        actionList.push({
          index: actionList.length,
          command: FUNCTIONCPDE.POWER,
          params: {
            onAndOff: {
              value: '1',
            },
          },
        });
        eventList.push(REPORT_LOG_CLICK_EVENT.kqkt);
      }
      if (ls.code === COMMAND.SetVentilationWindSwitch) {
        actionList.push({
          index: actionList.length,
          command: COMMAND.SetVentilationWindSwitch,
          params: {
            ventilationWindSwitch: {
              value: '1',
            },
          },
        });
        eventList.push(REPORT_LOG_CLICK_EVENT.kqxf);
      }
      if (ls.code === COMMAND.SetCleanerPower) {
        actionList.push({
          index: actionList.length,
          command: COMMAND.SetCleanerPower,
          params: {
            onAndOff: {
              value: '1',
            },
          },
        });
        eventList.push(REPORT_LOG_CLICK_EVENT.kqjh);
      }
    });
    commands.forEach((item) => {
      //非选中下关联关系
      const current = timeAddCardData.topInfo.EXECUTECOMMOND?.find((ele) => ele?.realtedCode?.includes(item.code));
      const logName = current?.logName;
      if (item.rightValue && current?.isSelect) {
        actionList.push({
          index: actionList.length,
          command: item.code,
          params: item.params,
        });
        eventList.push(REPORT_LOG_CLICK_EVENT[logName]);
      }
    });
    const timerCycleData = {
      seqNumber: 0,
      timePoint: timeAddCardData.onTime,
      actions: actionList,
    };
    timerCycleDetail.push(timerCycleData);
  }
  if (timeAddCardData.isClose) {
    // 定时关机
    const actionList = [];
    const resp = timeAddCardData.bottomInfo.EXECUTECOMMOND.filter((ele) => ele.isSelect);
    if (!resp.length) {
      JHKToast({ brandTheme: 'york', message: '请选择要关闭的控制指令' });
      return false;
    }
    resp.forEach((ls) => {
      if (ls.code === COMMAND.SetTemperature) {
        actionList.push({
          index: actionList.length,
          command: FUNCTIONCPDE.POWER,
          params: {
            onAndOff: {
              value: '0',
            },
          },
        });
        eventList.push(REPORT_LOG_CLICK_EVENT.gbkt);
      }
      if (ls.code === COMMAND.SetVentilationWindSwitch) {
        actionList.push({
          index: actionList.length,
          command: COMMAND.SetVentilationWindSwitch,
          params: {
            ventilationWindSwitch: {
              value: '0',
            },
          },
        });
        eventList.push(REPORT_LOG_CLICK_EVENT.gbxf);
      }
      if (ls.code === COMMAND.SetCleanerPower) {
        actionList.push({
          index: actionList.length,
          command: COMMAND.SetCleanerPower,
          params: {
            onAndOff: {
              value: '0',
            },
          },
        });
        eventList.push(REPORT_LOG_CLICK_EVENT.gbjh);
      }
    });
    const timerCycleData = {
      seqNumber: 1,
      timePoint: timeAddCardData.offTime,
      actions: actionList,
    };
    timerCycleDetail.push(timerCycleData);
  }

  const payload = {
    timerWay: 1, //高级定时
    timerCycle: timerCycle, //一次性定时
    timerCycleDays: timerCycleDays,
    timerCycleDetail: timerCycleDetail,
  };
  if (!timerCycleDays) {
    JHKToast({ brandTheme: 'york', message: '请选择自定义时间' });
    return false;
  }
  if (data.cloudTimerId) {
    // 更新云定时
    updateTimers(payload);
  } else {
    // 新增云定时
    addTimers(payload);
  }
}, 1500);
</script>

<style lang="less" scoped>
.timed-list-page {
  height: 100%;
  background-color: #f7f6f8;

  .content {
    height: calc(100% - 100px);
    .content-warp {
      height: calc(100% - 100px);
      overflow: auto;
    }
    .card-item {
      margin-top: 12px;
      margin-bottom: 12px;
    }
  }
}

/deep/.van-popup {
  background-color: #f7f6f8 !important;
  height: 70%;
}

// .time-add-card-content {
//   margin-top: -13px;
// }
.title {
  display: flex;
  justify-content: space-between;
  margin: 18px;

  &-left {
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
    font-size: 16px;
    color: #13bdc0;
    text-align: center;
    font-weight: 500;
  }
}

/deep/ .van-picker {
  width: 100%;
}

/deep/ .van-picker-column__item {
  font-size: 18px;
  color: #1a1a1ab3;
  font-weight: 400;
}

/deep/ .van-picker-column__item--selected {
  font-weight: 400;
  font-size: 21px;
  height: 44px;
  margin-left: auto;
  margin-right: auto;
  color: #1a1a1a;
}

/deep/ .van-cell {
  height: 200px;
  background: #ffffff;
  border-radius: 12px;
}

/deep/ .van-field__word-limit {
  font-size: 13px;
  color: #cccccc !important;
  letter-spacing: 0;
  font-weight: 400 !important;
}

/deep/ .van-field__control {
  overflow: auto;
  height: 142px !important;
  margin-top: 8px;
  font-size: 13px;
  letter-spacing: 0;
  font-weight: 400;
}

/deep/ .van-picker__frame {
  background-color: #9999991a;
  border-radius: 12px;
}

/deep/ .van-picker__frame:after {
  display: none;
}

/deep/ .van-picker-column {
  z-index: 3 !important;
}

/deep/ .van-picker__mask {
  z-index: 4 !important;
}

/deep/.van-field__control::-webkit-input-placeholder {
  text-align: left;
}

/deep/ .middle {
  height: calc(100% - 100px);
  overflow: auto;
  padding: 10px 20px 30px 20px;
}

.dialog-cont {
  padding: 20px;
  line-height: 20px;
}
.warpper {
  margin: 0 14px;
}
</style>
