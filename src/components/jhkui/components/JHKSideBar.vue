<template>
  <div :class="['sidebar-div', brandTheme]">
    <div
      v-for="(item, index) in list"
      :key="item[uniqueKey]"
      class="sidebar-item"
      @click="handleClick(item, index)"
      :class="{ 'sidebar-selected': item[uniqueKey] === data.activeKey }"
    >
      <div class="sidebar-text">
        <slot>
          <div :class="['title', { 'disabled-card': disabledValue === item[uniqueKey] }]">{{ item[title] }}</div>
        </slot>
      </div>
    </div>
    <div class="ios-android-safe-bottom buttom" />
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue';
import { setAttributeDefault } from '../utils/theme';
// 点击事件
const emit = defineEmits(['handleClick']);
const props = defineProps({
  // 导航数组
  list: {
    type: Array,
    default: () => [],
  },
  // 唯一标识
  uniqueKey: {
    type: String,
    default: 'id',
  },
  // 文本对应的展示字段
  title: {
    type: String,
    default: 'title',
  },
  // 默认选中值
  defaultValue: {
    type: [String, Number],
    default: '',
  },
  // 置灰值
  disabledValue: {
    type: [String, Number],
    default: '',
  },
  // 主题
  brandTheme: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});
const data = reactive({
  activeKey: props.defaultValue,
});
watch(
  () => props.defaultValue,
  () => {
    data.activeKey = props.defaultValue;
  },
);
const handleClick = (item, index) => {
  if (props.disabledValue === item[props.uniqueKey]) {
    return;
  }
  emit('handleClick', item, index);
};
setAttributeDefault(props.supportedSkin, '.sidebar-div');
</script>

<style lang="less" scoped>
@import '../assets/css/JHKBrandThemeLess.less';
.sidebar-div {
  width: 100px;
}
.sidebar-item {
  overflow: unset;
  padding-left: 0;
  padding-top: 16px;
  padding-bottom: 16px;
  height: 18.5px;
  width: 100px;
  line-height: 18.5px;
  font-size: 13px;
  font-weight: 400;
  color: @second-level-text-color;
  border-right: var(--component-side-bar-border-right);
  background-color: var(--component-side-bar-background);
}
.sidebar-selected {
  position: relative;
  font-size: 13px;
  color: var(--component-side-bar-select-color);
  font-weight: 500;
  width: 100%;
  background-color: var(--component-side-bar-select-background);
}
.sidebar-selected::after {
  position: absolute;
  top: -8px;
  right: 0;
  width: 8px;
  height: 8px;
  background: var(--component-side-bar-select-after);
  content: '';
}
.sidebar-selected::before {
  position: absolute;
  top: 50px;
  left: 92px;
  width: 8px;
  height: 8px;
  background: var(--component-side-bar-select-before);
  content: '';
  z-index: 99;
}
.sidebar-text {
  padding-left: 15px;
  line-height: 18.5px;
  .title {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
}
.sidebar-selected .sidebar-text::before {
  position: absolute;
  top: 16px;
  left: -2px;
  width: 4px;
  height: 18.5px;
  background: var(--component-side-bar-select-color);
  border-radius: 0px 2px 2px 0px;
  content: '';
}
.buttom {
  background-color: var(--component-side-bar-background);
}

.disabled-card {
  color: rgba(102, 102, 102, 0.41);
}
/**
* asko品牌风格
*/
.asko {
  .sidebar-item {
    color: #666666;
    border-right: 1px solid @asko-background-color;
    background-color: #f5f5f5;
  }
  .sidebar-selected {
    color: #ff0d2c;
    background-color: @asko-background-color;
  }
  .sidebar-selected::after {
    background: radial-gradient(circle at 0% 0%, transparent 2.13333vw, @asko-background-color 0);
  }
  .sidebar-selected::before {
    background: radial-gradient(circle at 0% 100%, transparent 8px, @asko-background-color 0);
  }
  .sidebar-selected .sidebar-text::before {
    background: #ff0d2c;
  }
  .buttom {
    background-color: rgba(0, 0, 0, 0.1);
  }
  .disabled-card {
    color: rgba(102, 102, 102, 0.41);
  }
}
/**
* gorenje品牌风格
*/
.gorenje {
  .sidebar-selected {
    color: #00b9ad;
  }
  .sidebar-selected .sidebar-text::before {
    background: #00b9ad;
  }
}
</style>
