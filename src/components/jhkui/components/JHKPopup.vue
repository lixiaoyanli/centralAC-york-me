<template>
  <div>
    <van-popup
      class="pop-up-container"
      :class="[className, brandTheme, { android: isAndroid, ios: isIOS }, popupHeightClass()]"
      ref="popupRef"
      :style="`--popUpHeightPx: ${isNeedComputeRealPixel ? getRealPixel(popUpHeightPx) : popUpHeightPx}px`"
      :value="showPopUp"
      round
      :transition-appear="transitionAppear"
      :closeable="closeable"
      :close-icon="
        brandTheme === 'asko' || brandTheme === 'york' || isDarkTheme(props.supportedSkin)
          ? CLOSE_ICON_DARK
          : CLOSE_ICON
      "
      position="bottom"
      :overlay-style="{ backgroundColor: overlayStyle }"
      :get-container="getContainer"
      :close-on-click-overlay="closeOnClickOverlay"
      :lazy-render="lazyRender"
      @click-overlay="onClickOverlay"
      @click-close-icon="onCancel"
    >
      <div :class="['top', { 'top-closeable': closeable }]">
        <div class="cancel-btn" @click.stop="onCancel" v-show="!closeable">
          {{ showCancelBtn ? cancelBtnName : '' }}
        </div>
        <div class="title ping-fang-medium font-bold">
          <slot name="title-left" />
          <span>{{ title }}</span>
          <slot name="title-right" />
        </div>
        <div class="confirm-btn ping-fang-medium font-bold" @click.stop="onConfirm" v-show="!closeable">
          {{ showConfirmBtn ? confirmBtnName : '' }}
        </div>
      </div>
      <!-- 描述内容为空时，间距为0px -->
      <div class="popup-describe" v-if="isShowMessageHeight">
        <slot name="message-content">
          <span>{{ message }}</span>
        </slot>
      </div>
      <div
        :class="['middle', middleDivHeight()]"
        :style="`--popUpMiddleHeightPx: ${
          isNeedComputeRealPixel ? getRealPixel(popUpMiddleHeightPx) : popUpMiddleHeightPx
        }px`"
      >
        <slot name="middle-content" />
        <div v-if="isShowSafeBottom" class="safe-bottom" />
      </div>
      <slot name="bottom-content" />
    </van-popup>
  </div>
</template>
<script setup>
import CLOSE_ICON from '../assets/images/close-icon.png';
import CLOSE_ICON_DARK from '../assets/images/close.png';
import native from '@aiot-jhk/native';
import { ref, watch } from 'vue';
import { isDarkTheme, setAttributeDefault } from '../utils/theme';
import { getRealPixel } from '../utils/tools';
const { isIOS } = native;
const isAndroid = !isIOS;
const props = defineProps({
  // 开启关闭底部弹框
  showPopUp: {
    type: Boolean,
    default: false,
  },
  // 标题
  title: {
    type: String,
    default: '',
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
  // 是否展示确认键
  showConfirmBtn: {
    type: Boolean,
    default: true,
  },
  // 是否展示取消键
  showCancelBtn: {
    type: Boolean,
    default: true,
  },
  // 描述文案
  message: {
    type: String,
    default: '',
  },
  // 默认展示描述文案区域高度
  isShowMessageHeight: {
    type: Boolean,
    default: true,
  },
  // 是否使用高弹框 width:750 height:1142px
  useHighPopup: {
    type: Boolean,
    default: false,
  },
  // 其他自定义高度，传入375模板高度即可，组件内已转真实高度
  popUpHeightPx: {
    type: Number,
    default: 0,
  },
  // 是否展示右上角关闭图标
  closeable: {
    type: Boolean,
    default: false,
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
  // 遮罩层样式，用于控制遮罩层透明度
  overlayStyle: {
    type: String,
    default: 'rgba(0, 0, 0, 0.6)',
  },
  // 主题类型默认为空，
  // 'asko'：ASKO设备，'gorenje':gorenje设备
  brandTheme: {
    type: String,
    default: '',
  },
  transitionAppear: {
    type: Boolean,
    default: true,
  },
  lazyRender: {
    type: Boolean,
    default: true,
  },
  isShowSafeBottom: {
    type: Boolean,
    default: true,
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  // 自定义类名
  className: {
    type: String,
    default: '',
  },
  // 是否需要组件计算高度
  isNeedComputeRealPixel: {
    type: Boolean,
    default: false,
  },
});

const popupHeightClass = () => {
  if (props.useHighPopup) {
    return 'popup-height-high';
  }
  if (props.popUpHeightPx > 0) {
    return 'popup-height-self-defined';
  }
  return 'popup-height-normal';
};

// 内容高度，可滚动
const middleDivHeight = () => {
  if (props.useHighPopup) {
    return 'popup-height-high-middle';
  }
  if (props.popUpHeightPx > 0) {
    return 'popup-height-self-defined-middle';
  }
  return 'popup-height-normal-middle';
};

// 顶部标题高度
const topTitleHight = 55;
// 内容高度 动态计算 弹框高度 - 顶部标题高度
const popUpMiddleHeightPx =
  props.popUpHeightPx > topTitleHight ? props.popUpHeightPx - topTitleHight : props.popUpHeightPx;

const emit = defineEmits(['onCancel', 'onConfirm']);
const onClickOverlay = () => {
  if (!props.closeOnClickOverlay) {
    return;
  }
  emit('onCancel');
};

const onCancel = () => {
  // 不展示取消键且不展示右侧叉号，点击不响应
  if (!props.closeable && !props.showCancelBtn) {
    return;
  }
  emit('onCancel');
};

const onConfirm = () => {
  emit('onConfirm');
};

watch(
  () => props.showPopUp,
  () => {
    setAttributeDefault(props.supportedSkin, '.pop-up-container');
  },
  { immediate: true },
);

const popupRef = ref(null);

defineExpose({ popupRef });
</script>
<style lang="less" scoped>
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';

/deep/ .van-icon__image {
  width: 24px;
  height: 24px;
}
/deep/.van-popup--bottom .van-popup--round {
  border-radius: 20px 20px 0 0;
}
.pop-up-container {
  font-family: @PingFangSC-Regular;
  background-color: @background-color;
  overflow: hidden;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  border-radius: 20px 20px 0 0 !important;
}
.popup-height-normal {
  height: 365px;
  // 365 - top高度55
  &-middle {
    height: 310px;
  }
}
.popup-height-high {
  height: 570px;
  &-middle {
    // 570 - top高度55
    height: 515px;
  }
}
.popup-height-self-defined {
  height: var(--popUpHeightPx);
  &-middle {
    height: var(--popUpMiddleHeightPx);
  }
}
.top {
  padding: 15px 20px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  font-size: 16px;
  height: 25px;
  line-height: 25px;
  font-weight: 500;
  // 只有关闭按钮时，标题居中
  &-closeable {
    justify-content: center;
  }
}
.title {
  max-width: 230px;
  text-align: center;
  color: @first-level-text-color;
  flex: 1;
}
.middle {
  overflow-y: auto;
  padding: 0 14px;
  flex: 1;
}
.cancel-btn {
  font-size: 16px;
  color: @cancel-button-color;
  line-height: 25.5px;
  font-weight: 400;
  flex: 0 0 auto;
}
.confirm-btn {
  font-size: 16px;
  color: @system-high-light-color;
  line-height: 25.5px;
  text-align: right;
  flex: 0 0 auto;
}
.popup-describe {
  font-size: 12px;
  color: @second-level-text-color;
  text-align: center;
  line-height: 17px;
  font-weight: 400;
  // 2025/7/24刘泳杉UI走查发现问题进行变更，有文案描述时，文字与标题间距为0，文字与内容间距为10px
  margin: 0 20px 10px;
}
.empty-popup-describe {
  // 2025/7/24刘泳杉UI走查发现问题进行变更，无描述文案时，顶部标题与内容间距为10px
  margin-bottom: 10px;
}
.font-bold {
  font-weight: 500;
}

.asko {
  background-color: @asko-background-color;
  .title {
    color: @asko-first-level-text-color;
  }
  .confirm-btn {
    color: @asko-system-high-light-color;
  }
  .popup-describe {
    color: @asko-second-level-text-color;
  }
  .cancel-btn {
    color: @asko-cancel-button-color;
  }
}

.gorenje {
  .confirm-btn {
    color: @gorenje-system-high-light-color;
  }
}

.york {
  background-color: @york-background-color;
  .title {
    color: @york-first-level-text-color;
  }
  .confirm-btn {
    color: #dba251;
  }
  .popup-describe {
    color: @york-second-level-text-color;
  }
  .cancel-btn {
    color: @york-cancel-button-color;
  }
}

.ios {
  .ping-fang-medium {
    font-family: @PingFangSC-Medium !important;
    font-weight: 500;
  }
}
.android {
  .font-bold {
    font-weight: bold !important;
  }
}
.safe-bottom {
  background: none;
  width: 100%;
  padding-top: 20px;
  height: calc(constant(safe-area-inset-bottom) - 10px);
  height: calc(env(safe-area-inset-bottom) - 10px);
  flex: none;
}
</style>
