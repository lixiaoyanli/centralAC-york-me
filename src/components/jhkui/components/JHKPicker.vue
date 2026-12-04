<template>
  <van-popup
    class="pop-up-container"
    :class="[{ android: isAndroid, ios: isIOS }, brandTheme, unitClassName()]"
    :value="showPicker"
    round
    position="bottom"
    transition-appear
    :get-container="getContainer"
    :close-on-click-overlay="closeOnClickOverlay"
    @click-overlay="onClickOverlay"
  >
    <van-picker
      class="picker-container"
      :title="title"
      :key="pickerKey"
      show-toolbar
      :swipe-duration="300"
      :columns="columns"
      :default-index="defaultIndex"
      :visible-item-count="visibleItemCount"
      :confirm-button-text="confirmBtnName"
      :cancel-button-text="cancelBtnName"
      @change="onChange"
      @cancel="onCancel"
      @confirm="onConfirm"
    >
      <template #columns-top>
        <slot name="columnsTop" />
        <!-- 描述内容为空时，间距为20px -->
        <div class="popup-describe" :class="{ 'empty-popup-describe': !message }">
          {{ message }}
        </div>
      </template>
      <!-- 最底部描述 2025/11/11新增 -->
      <template #columns-bottom>
        <slot name="columnsBottom" />
      </template>
    </van-picker>
    <div class="safe-bottom" />
  </van-popup>
</template>
<script setup>
import native from '@aiot-jhk/native';
import { watch, ref } from 'vue';
import { setAttributeDefault } from '../utils/theme';
const { isIOS } = native;
const isAndroid = !isIOS;
const props = defineProps({
  // 展示选择器弹框
  showPicker: {
    type: Boolean,
    default: false,
  },
  // 标题
  title: {
    type: String,
    default: '',
  },
  // 对象数组，配置每一列显示的数据
  columns: {
    type: Array,
    default: () => [],
  },
  // 单列选择时，默认选中项的索引
  defaultIndex: {
    type: Number,
    default: 0,
  },
  // 可见行数
  visibleItemCount: {
    type: Number,
    default: 5,
  },
  // 取消键名称
  cancelBtnName: {
    type: String,
    default: '取消',
  },
  // 确认键名称
  confirmBtnName: {
    type: String,
    default: '确定',
  },
  // 描述文案
  message: {
    type: String,
    default: '',
  },
  // 时间单位列表，无固定定位单位不传
  timeUnitNumber: {
    type: Number,
    default: 0,
  },
  // 主题类型默认为空，
  // 'asko'：ASKO设备，'gorenje':gorenje设备
  brandTheme: {
    type: String,
    default: '',
  },
  // 自定义挂载节点，默认挂载到body上
  getContainer: {
    type: [Function, String],
    default: 'body',
  },
  // 点击遮罩层是否关闭
  closeOnClickOverlay: {
    type: Boolean,
    default: true,
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});
const pickerKey = ref(0);
watch(
  () => props.showPicker,
  (val) => {
    if (val) {
      pickerKey.value = new Date().getTime();
    }
    setAttributeDefault(props.supportedSkin, '.pop-up-container');
  },
  { immediate: true },
);

const emit = defineEmits(['onCancel', 'onConfirm', 'onChange']);
const onConfirm = (value, index) => {
  emit('onConfirm', value, index);
};

const onCancel = () => {
  emit('onCancel');
};

const onClickOverlay = () => {
  if (!props.closeOnClickOverlay) {
    return;
  }
  emit('onCancel');
};

const onChange = (picker, value, index) => {
  emit('onChange', value, index, picker);
};

const unitClassName = () => {
  // 有一列时间，且单位为时
  if (props.timeUnitNumber === 1) {
    return 'one-column-unit';
  }
  // 有两列时间数据，且单位为时、分
  if (props.timeUnitNumber === 2) {
    return 'two-column-unit';
  }
  // 有三列时间数据，且后两列单位为时、分
  if (props.timeUnitNumber === 3) {
    return 'three-column-unit';
  }
  return '';
};
</script>
<style lang="less" scoped>
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';

@asko-picker-mask-background-color: rgba(255, 255, 255, 0.06);

.pop-up-container {
  background: @background-color;
  border-radius: 20px 20px 0 0 !important;
}

.picker-container {
  width: 375px;
  height: 365px;
  background-color: @background-color;
  overflow: hidden;

  /deep/ .van-picker-column__item {
    font-size: 16px;
    color: @second-level-text-color;
    font-weight: 400;
  }
  /deep/.van-picker__toolbar {
    height: 55px;
    font-size: 16px;
  }
  /deep/.van-picker__columns {
    width: 313px;
    margin: 10px auto 0;
    background: var(--component-picker-columns-bg);
    border-radius: 12px;
    padding: 15px 15px;
    font-size: 16px;
  }
  /deep/.van-picker__frame {
    background: @picker-frame-background-color;
    border-radius: 9px;
    height: 48px !important;
  }
  // 选中区域去掉线条
  /deep/.van-picker__frame::after {
    border-width: 0;
  }

  // 阴影位置修改，大写PX，不转化单位
  /deep/.van-picker__mask {
    border-radius: 12px;
    background-image: var(--component-picker-mask-bg);
    /* prettier-ignore */
    background-size: 100% 100Px !important;
  }
}

.ios {
  &.one-column-unit {
    /deep/.van-picker__frame::after {
      content: '时';
      font-family: @PingFangSC-Medium !important;
      font-size: 36px;
      color: @first-level-text-color;
      font-weight: 500;
      left: 27%;
      top: 0;
      height: 58px;
    }
  }
  &.two-column-unit {
    /deep/.van-picker__frame::before {
      content: '时';
      font-family: @PingFangSC-Medium !important;
      font-size: 18px;
      color: @first-level-text-color;
      font-weight: 500;
      display: flex;
      align-items: center;
      position: absolute;
      left: 30%;
      top: 2%;
      height: 100%;
    }
    /deep/.van-picker__frame::after {
      content: '分';
      font-family: @PingFangSC-Medium !important;
      font-size: 36px;
      color: @first-level-text-color;
      font-weight: 500;
      display: flex;
      align-items: center;
      left: 58%;
    }
  }
  &.three-column-unit {
    /deep/.van-picker__frame::before {
      content: '时';
      font-family: @PingFangSC-Medium !important;
      font-size: 18px;
      color: @first-level-text-color;
      font-weight: 500;
      display: flex;
      align-items: center;
      position: absolute;
      left: 55%;
      top: 2%;
      height: 100%;
    }
    /deep/.van-picker__frame::after {
      content: '分';
      font-family: @PingFangSC-Medium !important;
      font-size: 36px;
      color: @first-level-text-color;
      font-weight: 500;
      display: flex;
      align-items: center;
      left: 68%;
    }
  }
}
.android {
  &.one-column-unit {
    /deep/.van-picker__frame::after {
      content: '时';
      font-size: 36px;
      color: @first-level-text-color;
      font-weight: bold;
      left: 27%;
      top: 0;
      height: 58px;
    }
  }
  &.two-column-unit {
    /deep/.van-picker__frame::before {
      content: '时';
      font-size: 18px;
      color: @first-level-text-color;
      font-weight: bold;
      display: flex;
      align-items: center;
      position: absolute;
      left: 30%;
      top: 2%;
      height: 100%;
    }
    /deep/.van-picker__frame::after {
      content: '分';
      font-size: 36px;
      color: @first-level-text-color;
      font-weight: bold;
      display: flex;
      align-items: center;
      left: 58%;
    }
  }
  &.three-column-unit {
    /deep/.van-picker__frame::before {
      content: '时';
      font-size: 18px;
      color: @first-level-text-color;
      font-weight: bold;
      display: flex;
      align-items: center;
      position: absolute;
      left: 55%;
      top: 2%;
      height: 100%;
    }
    /deep/.van-picker__frame::after {
      content: '分';
      font-size: 36px;
      color: @first-level-text-color;
      font-weight: bold;
      display: flex;
      align-items: center;
      left: 68%;
    }
  }
}

.popup-describe {
  font-size: 12px;
  color: @second-level-text-color;
  text-align: center;
  line-height: 17px;
  font-weight: 400;
  margin: 1px 20px 12px;
}

.empty-popup-describe {
  margin-bottom: 10px;
}

.font-bold {
  font-weight: 500;
}

.ios {
  .ping-fang-medium {
    font-family: @PingFangSC-Medium !important;
  }
  /deep/ .van-picker__title {
    font-family: @PingFangSC-Medium !important;
    color: @first-level-text-color;
    font-weight: 500;
  }
  /deep/ .van-picker__confirm {
    font-family: @PingFangSC-Medium !important;
    font-weight: 500;
    color: @confirm-button-color;
    padding: 0 20px;
    font-size: 16px;
  }
  /deep/ .van-picker__cancel {
    font-family: @PingFangSC-Medium !important;
    color: @cancel-button-color;
    font-weight: 400;
    padding: 0 20px;
    font-size: 16px;
  }
  /deep/ .van-picker-column__item--selected {
    font-family: @PingFangSC-Medium !important;
    color: @first-level-text-color !important;
    font-size: 20px;
    height: 44px;
    margin: 0 auto;
    border-radius: 9px;
    font-weight: 500;
  }
  .safe-bottom {
    background-color: @background-color;
    width: 100%;
    height: constant(safe-area-inset-bottom);
    height: env(safe-area-inset-bottom);
    flex: none;
  }
}

.android {
  .font-bold {
    font-weight: bold !important;
  }
  /deep/ .van-picker__title {
    color: @first-level-text-color;
    font-weight: bold;
  }
  /deep/ .van-picker__confirm {
    color: @confirm-button-color;
    padding: 0 20px;
    font-weight: bold;
    font-size: 16px;
  }
  /deep/ .van-picker__cancel {
    color: @cancel-button-color;
    font-weight: 400;
    padding: 0 20px;
    font-size: 16px;
  }
  /deep/ .van-picker-column__item--selected {
    color: @first-level-text-color !important;
    font-size: 20px;
    height: 44px;
    margin: 0 auto;
    font-weight: bold;
    border-radius: 9px;
  }
  .safe-bottom {
    background-color: @background-color;
    width: 100%;
    height: 20px;
    flex: none;
  }
}

.asko {
  background: @asko-background-color;
  .picker-container {
    background-color: @asko-background-color;
    /deep/ .van-picker-column__item {
      color: @asko-second-level-text-color;
    }
    /deep/.van-picker__columns {
      // 有主题定制颜色时 不需要设置这个背景色
      background: none;
    }
    /deep/.van-picker__frame {
      background: @asko-picker-frame-background-color;
    }
    /deep/.van-picker__mask {
      // 普通弹窗不需要这个背景色，只有定制主题色时需要
      background: @asko-picker-mask-background-color;
    }
  }
  .popup-describe {
    color: @asko-second-level-text-color;
  }
  .safe-bottom {
    background-color: @asko-background-color;
  }
  &.one-column-unit {
    /deep/.van-picker__frame::before {
      color: @asko-first-level-text-color;
    }
    /deep/.van-picker__frame::after {
      color: @asko-first-level-text-color;
    }
  }
  &.two-column-unit {
    /deep/.van-picker__frame::before {
      color: @asko-first-level-text-color;
    }
    /deep/.van-picker__frame::after {
      color: @asko-first-level-text-color;
    }
  }
  &.three-column-unit {
    /deep/.van-picker__frame::before {
      color: @asko-first-level-text-color;
    }
    /deep/.van-picker__frame::after {
      color: @asko-first-level-text-color;
    }
  }
  /deep/ .van-picker__title {
    color: @asko-first-level-text-color;
  }
  /deep/ .van-picker__confirm {
    color: @asko-confirm-button-color;
  }
  /deep/ .van-picker__cancel {
    color: @asko-cancel-button-color;
  }
  /deep/ .van-picker-column__item--selected {
    color: #ffffff !important;
  }
}

.gorenje {
  /deep/ .van-picker__confirm {
    color: @gorenje-system-high-light-color;
  }
}
</style>
