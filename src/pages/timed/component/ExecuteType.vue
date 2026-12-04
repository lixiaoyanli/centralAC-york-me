<template>
  <div class="command">
    <div class="setting-title-execute">执行</div>
    <div class="command-name">
      <div
        v-for="(item, index) in state.EXECUTECOMMOND"
        :key="type + index"
        @click="item.isSelect = !item.isSelect"
        :class="item.isSelect ? 'select' : 'no-select'"
      >
        <div :class="item.isSelect ? 'select-text' : 'no-select-text'">{{ status + item.name }}</div>
      </div>
    </div>
    <div v-if="!type">
      <div class="setting-title-execute" v-if="showTitle">参数设置</div>
      <div>
        <div :class="getClass">
          <BaseText
            :rightType="1"
            v-for="(item, index) in showList"
            :key="'params' + index"
            :rightValue="item.relatedInfo?.rightValue || '请选择'"
            @addTo="executeModel(item.relatedInfo)"
          >
            <div slot="left">
              <span class="left-name">{{ item.relatedInfo?.attributes && item.relatedInfo?.attributes[0]?.name }}</span>
            </div>
          </BaseText>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseText from './BaseText';
import { EXECUTECOMMOND, FUNCTIONCPDE, COMMAND } from './commonData.js';
import { reactive, computed, onBeforeUnmount } from 'vue';
const executedBottom = EXECUTECOMMOND;
const executedTop = JSON.parse(JSON.stringify(EXECUTECOMMOND));
const props = defineProps({
  commands: {
    type: Array,
    default: () => [],
  },
  type: {
    type: Number,
    default: 0,
  },
  isAdd: {
    type: Boolean,
    default: true,
  },
});
const state = reactive({
  EXECUTECOMMOND: props.type ? executedBottom : executedTop,
});
const showList = computed(() => {
  return state.EXECUTECOMMOND.filter((ele) => ele.isSelect);
});
const status = computed(() => {
  return props.type ? '关闭' : '开启';
});
const handlers = () => {
  setValue();
};
const getData = () => {
  return state;
};
const setValue = () => {
  state.EXECUTECOMMOND.forEach((ele) => {
    const value = props.commands?.find(
      (ls) =>
        ls.code === (ele.code === COMMAND.SetTemperature ? FUNCTIONCPDE.POWER || COMMAND.SetTemperature : ele.code),
    );
    if (value) {
      ele.relatedInfo = props.commands?.find((ls) => ele.realtedCode.includes(ls.code));
    } else {
      ele.relatedInfo = {};
    }
  });
  state.EXECUTECOMMOND = state.EXECUTECOMMOND.filter((ele) => ele.isShow); //过滤掉功能视图没有的
};
defineExpose({
  handlers,
  getData,
});
const showTitle = computed(() => {
  return state.EXECUTECOMMOND.filter((ele) => ele.isSelect).length;
});
const getClass = computed(() => {
  const length = state.EXECUTECOMMOND.filter((ele) => ele.isSelect).length;
  return 'base-text-warp-' + (length === 1 ? 1 : 3); //length2 3使用统一样式
});
const init = () => {
  state.EXECUTECOMMOND.forEach((ele) => (ele.isSelect = ele.code === COMMAND.SetTemperature));
  console.log(props.commands);
  state.EXECUTECOMMOND.forEach((ele) => {
    const value = props.commands?.find(
      (ls) =>
        ls.code === (ele.code === COMMAND.SetTemperature ? FUNCTIONCPDE.POWER || COMMAND.SetTemperature : ele.code),
    );
    if (value) {
      ele.isShow = true;
      if (value.rightValue) {
        ele.isSelect = true;
        if (
          !props.type &&
          [COMMAND.SetVentilationWindSwitch, COMMAND.SetCleanerPower].includes(value.code) &&
          value.status === '0'
        ) {
          //开机新风净化关
          ele.isSelect = false;
        }
        if (
          props.type &&
          [COMMAND.SetVentilationWindSwitch, COMMAND.SetCleanerPower].includes(value.code) &&
          value.status === '1'
        ) {
          //关机新风净化开
          ele.isSelect = false;
        }
      } else {
        ele.isSelect = false;
      }
      ele.relatedInfo = props.commands?.find((ls) => ele.realtedCode.includes(ls.code));
    } else {
      ele.isShow = false;
      ele.relatedInfo = {};
      ele.isSelect = false;
    }
  });
  const off = props.commands.find((ele) => ele.code === FUNCTIONCPDE.POWER);
  if (props.type && !props.isAdd && off?.rightValue) {
    //关闭操作
    state.EXECUTECOMMOND[0].isSelect = true;
  }
  if (props.isAdd) {
    state.EXECUTECOMMOND.forEach((ele) => (ele.isSelect = ele.code === COMMAND.SetTemperature));
  }
  state.EXECUTECOMMOND = state.EXECUTECOMMOND.filter((ele) => ele.isShow); //过滤掉功能视图没有的
};
init();
const emit = defineEmits(['executeModel']);
const executeModel = (val) => {
  val.isTop = !props.type; //区分上下组件
  emit('executeModel', val);
};
onBeforeUnmount(() => {
  state.EXECUTECOMMOND.forEach((ele) => (ele.isSelect = ele.code === COMMAND.SetTemperature));
});
</script>

<style lang="less" scoped>
.command {
  .setting-title-execute {
    margin: 20px 0 12px 0;
    font-size: 12px;
    color: #999999;
    letter-spacing: 0;
    font-weight: 400;
  }
  &-name {
    display: flex;
    .select,
    .no-select {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .select {
      background-image: linear-gradient(-38deg, #13bdc0 0%, #22cacd 96%);
      border-radius: 12px;
      width: 107px;
      height: 52px;
      margin-right: 10px;
      &-text {
        font-family: @PingFangSC-Regular;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0;
        font-weight: 400;
      }
    }
    .no-select {
      background: #ffffff;
      border-radius: 12px;
      width: 107px;
      height: 52px;
      margin-right: 10px;
      &-text {
        font-family: @PingFangSC-Regular;
        font-size: 16px;
        color: #1a1a1a;
        letter-spacing: 0;
        font-weight: 400;
      }
    }
  }
}
.command-name .no-select:last-child {
  margin-right: 0px !important;
}
.command-name .select:last-child {
  margin-right: 0px !important;
}
/deep/ .base-text {
  margin: 0 !important;
}
.base-text-warp-3 .base-text:first-child {
  border-radius: 12px 12px 0 0;
}
.base-text-warp-3 .base-text:first-child::before {
  content: none !important;
}
.base-text-warp-3 .base-text:last-child {
  border-radius: 0 0 12px 12px;
}
.base-text-warp-1 .base-text {
  border-radius: 12px;
}
.base-text-warp-1 .base-text::before {
  content: none !important;
}
</style>
