<template>
  <ul class="time-card-wrap">
    <li class="time-card-li" data-type="0">
      <van-swipe-cell>
        <div class="time-card" @click="oneself">
          <div class="left">
            <div class="execute-action">
              <span v-if="actTime(0)" class="execute-action-title">{{ actTime(0) }}</span>
              <div v-for="(item, index) in actTime(2)" :key="index" class="execute-action-inner">{{ item }}</div>
            </div>
            <div class="timer-cycle-days">
              {{ actTime(1) }}
              <span class="time-divide">{{ timerCycleDays }}</span>
            </div>
          </div>
          <div class="right">
            <div :class="state.showDiv ? 'img-hidden' : 'switch-img'">
              <img :src="switchImg" @click="onChangeSwitch" class="img" />
            </div>
          </div>
        </div>
        <template #right>
          <div class="removeBtn" @click="remove">删除</div>
        </template>
      </van-swipe-cell>
    </li>
  </ul>
</template>

<script setup>
import { EXECUTECOMMOND, COMMAND, FUNCTIONCPDE } from './commonData.js';
import { computed, reactive } from 'vue';
import SWITCH_OFF from '@/assets/images/timed/switch-off.png';
import SWITCH_ON from '@/assets/images/timed/switch-on.png';
import { useStore } from '@/hooks/vueApi.js';
import { JHKToast } from '@/components/jhkui';
import { cloneDeep as $LoCloneDeep } from 'lodash-es';
const props = defineProps({
  timedObj: {
    type: Object,
    default: () => ({}),
  },
  commands: {
    type: Array,
    default: () => [],
  },
});
const timerCycleDays = computed(() => {
  const days = props.timedObj.timerCycleDays;
  if (props.timedObj.timerCycle === 1) {
    return days;
  }
  if (days === '1,2,3,4,5') {
    return '每周工作日';
  } else if (days === '6,7') {
    return '每周末';
  } else if (days === '1,2,3,4,5,6,7') {
    return '每天';
  } else {
    const dayMapping = {
      1: '一',
      2: '二',
      3: '三',
      4: '四',
      5: '五',
      6: '六',
      7: '日',
    };
    const dayList = (days.split(',') || []).map((item) => {
      return dayMapping[item];
    });
    return '每周' + dayList.join('、');
  }
});
const actTime = (val) => {
  // 时间段
  let timeInterval = '';
  let cloudName = ''; //开启展示
  const commmads = [];
  // 指令列表
  let actions = [];
  const timerCycleDetail = JSON.parse(JSON.stringify(props.timedObj.timerCycleDetail));
  if (timerCycleDetail) {
    //兼容老数据
    if (timerCycleDetail.length === 1 && timerCycleDetail[0]?.actions[0].params?.onAndOff?.value === '0') {
      //兼容老数据，关机操作
      timerCycleDetail[0].seqNumber = 1;
    }
    timerCycleDetail.forEach((item) => {
      if (item.seqNumber === 0) {
        timeInterval = item.timePoint + timeInterval;
        cloudName = '开启项';
        EXECUTECOMMOND.forEach((ele) => {
          const res = item.actions.find(
            (ls) =>
              ls.command ===
              (ele.code === COMMAND.SetTemperature ? FUNCTIONCPDE.POWER || COMMAND.SetTemperature : ele.code),
          );
          let actVal = '';
          if (res && Object.keys(res?.params).length === 1) {
            actVal = res.params[Object.keys(res.params)[0]]?.value;
          }
          if ([COMMAND.SetVentilationWindSwitch, COMMAND.SetCleanerPower].includes(ele.code) && actVal === '0') {
            console.log('not-handle');
          } else {
            res && commmads.push(ele.name);
          }
        });
      } else if (item.seqNumber === 1) {
        const startArr = timeInterval?.split(':');
        const endArr = item.timePoint?.split(':');
        const isNextDay = startArr?.[0] * 60 + +startArr?.[1] >= endArr?.[0] * 60 + +endArr?.[1];
        timeInterval = timeInterval ? `${timeInterval}${isNextDay ? '-次日' : '-'}${item.timePoint}` : item.timePoint;
        const res = '关闭项';
        if (cloudName && res) {
          cloudName = '开关项';
        } else if (!cloudName && res) {
          cloudName = res;
        }
        !commmads.length &&
          EXECUTECOMMOND.forEach((ele) => {
            const res = item.actions.find(
              (ls) =>
                ls.command ===
                (ele.code === COMMAND.SetTemperature ? FUNCTIONCPDE.POWER || COMMAND.SetTemperature : ele.code),
            );
            let actVal = '';
            if (res && Object.keys(res?.params).length === 1) {
              actVal = res.params[Object.keys(res.params)[0]]?.value;
            }
            if ([COMMAND.SetVentilationWindSwitch, COMMAND.SetCleanerPower].includes(ele.code) && actVal === '1') {
              console.log('not-handle');
            } else {
              res && commmads.push(ele.name);
            }
          });
      }
      state.actionStr = timeInterval;
      item.actions.forEach((ele) => (ele.seqNumber = item.seqNumber)); //新增标记位
      if (item.actions?.length > 0) {
        actions = [...actions, ...item.actions];
      }
    });
    // 指令
    if (actions) {
      actions.forEach((item) => {
        if (Object.keys(state.resultMap).length > 0) {
          const nodeKey = Object.keys(item.params)[0];
          item.actValue = state.resultMap[item.command]
            ? Object.keys(state.resultMap[item.command][nodeKey]).length > 0
              ? state.resultMap[item.command][nodeKey][item.params[nodeKey].value]
              : state.resultMap[item.command].displayTemplate.replace('${value}', item.params[nodeKey].value)
            : '';
        }
      });
    }
    state.copyAction = actions;
  }
  if (val === 1) {
    return timeInterval;
  } else if (val === 0) {
    // return timerCycleDetail.filter(ele=>!ele.seqNumber).length ? '开启': '关闭';
    return cloudName;
  } else {
    return commmads;
  }
};
const state = reactive({
  // 左滑初始位置
  startX: 0,
  // 左滑结束位置
  endX: 0,
  // 是否显示删除按钮
  showDiv: false,
  // 指令数据
  // 指令map
  resultMap: {},
  // 指令
  executeAction: '',
  copyAction: [],
  // 开关机
  powerStatus: '',
  // 指令
  actionStr: '',
});

const commandsTrans = () => {
  //指令对应map
  const resultMap = {};
  const replaceModel = ['${name}', '${suffix}', '${formula}', '${value.name}'];
  const replaceMValue = ['name', 'suffix', 'formula', 'detail'];
  props.commands?.forEach((item) => {
    resultMap[item.code] = {};
    item?.attributes.forEach((items) => {
      resultMap[item.code][items.code] = {};
      if (items && items.value instanceof Array) {
        items.value.forEach((itemss) => {
          let copyValue = JSON.parse(JSON.stringify(items.displayTemplate));
          replaceModel.forEach((ele, index) => {
            if (replaceMValue[index] !== 'detail') {
              copyValue = copyValue.replace(ele, items[replaceMValue[index]]);
            } else {
              copyValue = copyValue.replace(ele, itemss.name);
            }
          });
          if (item.code === 'connector.device.command.SetVentilationWindSwitch') {
            copyValue += '新风';
          }
          if (item.code === 'connector.device.command.SetCleanerPower') {
            copyValue += '净化';
          }
          resultMap[item.code][items.code][itemss.value] = copyValue || '';
        });
      } else {
        let copyValue = JSON.parse(JSON.stringify(items.displayTemplate));
        replaceModel.forEach((ele, index) => {
          copyValue = copyValue.replace(
            ele,
            replaceMValue[index] !== 'detail' ? items[replaceMValue[index]] : items.name,
          );
        });
        resultMap[item.code] = {
          displayTemplate: copyValue,
          [items.code]: {},
        };
      }
    });
  });
  // console.log(resultMap, 'resultMap');
  state.resultMap = resultMap;
};
// 获取指令数据
const getCommands = () => {
  commandsTrans();
};
getCommands();
// 开关按钮
const switchImg = computed(() => {
  return props.timedObj.timerStatus === 1 ? SWITCH_ON : SWITCH_OFF;
});
const emit = defineEmits(['onChangeSwitch', 'clickDeleteBtn', 'addTimeTask']);
// 开关
const store = useStore();
const onChangeSwitch = (e) => {
  e.stopPropagation();
  if (store.getters.isNetDisconnected) {
    JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络后重试' });
    return false;
  }
  const timedObj = $LoCloneDeep(props.timedObj);
  timedObj.timerStatus = props.timedObj.timerStatus === 1 ? 0 : 1;
  emit('onChangeSwitch', props.timedObj, state.actionStr);
};
//删除数据信息
const remove = (e) => {
  // 复位
  restSlide();
  e.stopPropagation();
  emit('clickDeleteBtn', props.timedObj);
};
// 向左滑动出现删除按钮时，点击卡片其他区域隐藏删除
const oneself = () => {
  if (!state.showDiv) {
    emit('gotoEdit', props.timedObj, state.copyAction, state.powerStatus);
  }
  state.showDiv = false;
};
//滑动开始
// eslint-disable-next-line no-unused-vars
const touchStart = (e) => {
  // 记录初始位置
  state.startX = e.touches[0].clientX;
};
//滑动结束
// eslint-disable-next-line no-unused-vars
const touchEnd = (e) => {
  // 记录结束位置
  state.endX = e.changedTouches[0].clientX;
  // 左滑大于30距离删除出现
  if (!state.showDiv && state.startX - state.endX > 60) {
    restSlide();
    state.showDiv = true;
  }
  // 右滑
  if (state.showDiv && state.startX - state.endX < -60) {
    restSlide();
    state.showDiv = false;
  }
  state.startX = 0;
  state.endX = 0;
};
//复位滑动状态
const restSlide = () => {
  state.showDiv = false;
};
</script>

<style lang="less">
.time-card {
  position: relative;
  overflow: hidden;
  display: flex;
  height: 46px;
  background: #ffffff;
  border-radius: 12px;
  padding: 18px 15px;

  .left {
    .execute-action {
      height: 21px;
      line-height: 21px;
      font-size: 15px;
      color: #1a1a1a;
      letter-spacing: 0;
      font-weight: 400;
      display: flex;
      &-title {
        font-family: @PingFangSC-Regular;
        font-size: 16px;
        color: #1a1a1a;
        letter-spacing: 0;
        margin-right: 7px;
        font-weight: 400;
      }
      &-inner {
        background: rgba(204, 204, 204, 0.2);
        border-radius: 10px;
        padding: 0px 8px;
        margin-right: 7px;
        font-family: @PingFangSC-Regular;
        font-size: 13px;
        color: #1a1a1a;
        letter-spacing: 0;
        font-weight: 400;
      }
    }

    .timer-cycle-days {
      margin-top: 10px;
      height: 18.5px;
      line-height: 18.5px;
      font-size: 13px;
      color: #666666;
      letter-spacing: 0;
      font-weight: 400;
    }
  }

  .right {
    margin-left: auto;
    margin-top: 12.5px;

    .switch-img {
      opacity: 1;
      transition: all 0.5s;
    }

    .img-hidden {
      transition: all 0.5s;
      opacity: 0;
    }

    .img {
      height: 19px;
    }
  }
}

.changeShow-enter-active {
  animation: changeShow 0.3s linear;
}

.changeShow-leave-active {
  animation: changeShow 0.3s linear reverse;
}

@keyframes changeShow {
  from {
    transform: translateX(100%);
  }

  to {
    transform: translateX(0);
  }
}

.time-card-li {
  list-style-type: none;
}

/* 删除按钮 */
.time-card-li .removeBtn {
  width: 85px;
  height: 84px;
  background: #ff3141;
  font-size: 15px;
  color: #fff;
  // position: absolute;
  top: 0px;
  right: 0;
  line-height: 84px;
  text-align: center;
  border-radius: 0 12px 12px 0;
}
.time-divide {
  margin-left: 10px;
}
</style>
<style lang="less" scoped>
/deep/.van-swipe-cell__right {
  right: -2px !important;
}
</style>
