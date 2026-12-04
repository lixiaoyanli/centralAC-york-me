<template>
  <van-dialog
    class="my-dialog"
    :class="[
      {
        android: isAndroid,
        ios: isIOS,
        'dark-theme-hairline': isDarkTheme(props.supportedSkin),
      },
      className,
      brandTheme,
    ]"
    v-model="showDialog"
    :title="title"
    :show-cancel-button="showCancelButton"
    :confirm-button-text="confirmButtonText"
    :confirm-button-color="confirmButtonColorAfter"
    :cancel-button-text="cancelButtonText"
    :cancel-button-color="cancelButtonColorAfter"
    close-on-popstate
    :get-container="getContainer"
    :closeOnClickOverlay="closeOnClickOverlay"
    @cancel="cancel"
    @close="close"
    :className="className"
    @confirm="confirm"
    v-bind="$attrs"
  >
    <template #default>
      <div
        class="dialog-content-wrapper"
        :class="{
          ios: isIOS,
          android: isAndroid,
        }"
      >
        <div
          class="dialog-content"
          :class="{
            'has-scroll': hasScrollbar && showScrollbar,
            'dialog-content-untitled': !title,
            'dialog-content-unContentList': dialogContentList.length === 0,
          }"
          ref="dialogContentRef"
          @scroll="handleScroll"
        >
          <slot>
            <!-- 基础弹框文案 -->
            <div v-if="message" class="dialog-content-message" :class="messageClass" v-html="message" />
            <!-- 大弹框大图、图标、标题、详情 -->
            <div v-if="dialogContentList.length > 0" class="dialog-content-list">
              <div v-for="(item, index) in dialogContentList" :key="index">
                <div class="img" v-if="item?.img">
                  <img class="dialog-images" :src="item.img" alt="" />
                </div>
                <div class="title">
                  <img class="title-icon" :src="item.icon" alt="" v-if="item?.icon" />
                  <span class="title-label font-bold ping-fang-sc" v-if="item?.label" v-html="item?.label" />
                </div>
                <div class="desc" v-if="item?.desc" v-html="item?.desc" />
              </div>
            </div>

            <!-- 底部选择并且非asko -->
            <div class="bottom" @click="onSelect" v-if="isShowBottomSelectIcon">
              <div
                v-if="isShowBottomSelectIcon"
                :class="[
                  'bottom-select-icon',
                  {
                    'bottom-icon-no-selected': !isBottomSelectedIcon,
                    'bottom-dark-theme': isDarkTheme(props.supportedSkin),
                  },
                ]"
              >
                <img :src="selectedSrc" alt="" v-show="isBottomSelectedIcon" />
              </div>
              <div class="bottom-select-text">
                {{ bottomSelectText }}
              </div>
            </div>
          </slot>
        </div>
      </div>
    </template>
  </van-dialog>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import native from '@aiot-jhk/native';
import { isDarkTheme, setAttributeDefault } from '../utils/theme';
import { setImage } from '../hooks/use-remote-images';

const { isIOS } = native;
const isAndroid = !isIOS;

const props = defineProps({
  // 是否展示弹框
  show: {
    type: Boolean,
    default: false,
  },
  // 标题
  title: {
    type: String,
    default: '',
  },
  // 文本内容
  message: {
    type: String,
    default: '',
  },
  // 是否展示取消按钮
  showCancelButton: {
    type: Boolean,
    default: true,
  },
  // 确认按钮文案
  confirmButtonText: {
    type: String,
    default: '确定',
  },
  // 确认按钮颜色
  confirmButtonColor: {
    type: String,
    default: '',
  },
  // 取消按钮文案
  cancelButtonText: {
    type: String,
    default: '取消',
  },
  // 取消按钮颜色
  cancelButtonColor: {
    type: String,
    default: '',
  },
  // 是否在点击遮罩层后关闭弹框
  closeOnClickOverlay: {
    type: Boolean,
    default: false,
  },
  // 大弹框内容，{img, icon, label, desc}
  dialogContentList: {
    type: Array,
    default: () => [],
  },
  // 主题类型：默认："", "asko","gorenje"
  brandTheme: {
    type: String,
    default: '',
  },
  className: {
    type: String,
    default: '',
  },
  // 用于指令式回调
  callback: {
    type: Function,
    default: () => {},
  },
  // 自定义挂载节点，默认挂载到body上
  getContainer: {
    type: [Function, String],
    default: 'body',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  // 是否显示底部选择图标
  isShowBottomSelectIcon: {
    type: Boolean,
    default: false,
  },
  // 底部选择文案
  bottomSelectText: {
    type: String,
    default: '',
  },
  // 底部是否选中
  isBottomSelected: {
    type: Boolean,
    default: false,
  },
});

const isAsko = computed(() => {
  return props.brandTheme === 'asko';
});
const cancelButtonColorAfter = computed(() => {
  if (props.cancelButtonColor) {
    return props.cancelButtonColor;
  }
  if (isAsko.value) {
    return '#cccccc';
  }
  if (props.brandTheme === 'york') {
    return 'rgba(255, 255, 255, 0.6)';
  }
  if (props.supportedSkin) {
    return '';
  }
  return '#666666';
});
const confirmButtonColorAfter = computed(() => {
  if (props.confirmButtonColor) {
    return props.confirmButtonColor;
  }
  if (isAsko.value) {
    return '#ff0d2c';
  }
  if (props.brandTheme === 'gorenje') {
    return '#00B9AD';
  }
  if (props.brandTheme === 'york') {
    return '#DBA251';
  }
  if (props.supportedSkin) {
    return '';
  }
  return '#21C8CC';
});
// 底部选择
const isBottomSelectedIcon = ref(props.isBottomSelected);
const SELECTED_ICON = setImage('images/{theme}/selected.png', props.supportedSkin);
const selectedSrc = computed(() => {
  return require(`../assets/${SELECTED_ICON.value}`);
});

const emit = defineEmits(['cancel', 'confirm', 'close']);
const dialogContentRef = ref();
const messageClass = computed(() => {
  if (props.title) {
    return '';
  } else {
    return 'untitled-line';
  }
});
const showDialog = ref(props.show);

watch(
  () => props.show,
  (newShow) => {
    if (newShow) {
      isBottomSelectedIcon.value = props.isBottomSelected;
    }
    showDialog.value = newShow;
    setAttributeDefault(props.supportedSkin, '.my-dialog');
  },
  { immediate: true },
);

const onSelect = () => {
  isBottomSelectedIcon.value = !isBottomSelectedIcon.value;
  emit('select', isBottomSelectedIcon.value);
};
const close = () => {
  showDialog.value = false;
  emit('close');
};

const confirm = () => {
  emit('confirm');
  props.callback('confirm');
};

const cancel = () => {
  showDialog.value = false;
  emit('cancel');
  props.callback('cancel');
};

// 滚动条相关逻辑
const hasScrollbar = ref(false);
const thumbHeight = ref(0);
const thumbTop = ref(0);

// 检查是否需要显示滚动条
const checkScrollbar = () => {
  // 如果showScrollbar为false，则不显示滚动条
  if (!props.showScrollbar) {
    hasScrollbar.value = false;
    return;
  }

  nextTick(() => {
    if (dialogContentRef.value) {
      const el = dialogContentRef.value;
      const canScroll = el.scrollHeight > el.clientHeight;
      hasScrollbar.value = canScroll;

      if (canScroll) {
        updateScrollbar();
      }
    }
  });
};

// 更新滚动条状态
const updateScrollbar = () => {
  if (!props.showScrollbar) {
    return;
  }

  if (!hasScrollbar.value || !dialogContentRef.value) {
    return;
  }

  const el = dialogContentRef.value;
  const containerHeight = el.clientHeight;
  const contentHeight = el.scrollHeight;

  // 计算滚动条高度比例
  const scrollbarRatio = containerHeight / contentHeight;
  thumbHeight.value = Math.max(containerHeight * scrollbarRatio, 20); // 最小高度20px

  // 计算滚动条位置
  const scrollTop = el.scrollTop;
  const maxScrollTop = contentHeight - containerHeight;

  if (maxScrollTop > 0) {
    const scrollRatio = scrollTop / maxScrollTop;
    const trackHeight = containerHeight - thumbHeight.value;
    thumbTop.value = scrollRatio * trackHeight;
  } else {
    thumbTop.value = 0;
  }
};

/**
 * 处理滚动事件，同步自定义滚动条位置
 */
const handleScroll = () => {
  if (!props.showScrollbar || !hasScrollbar.value) {
    return;
  }
  updateScrollbar();
};

// 监听内容变化
watch(
  () => [props.message, props.dialogContentList, props.show],
  () => {
    if (props.show) {
      setTimeout(checkScrollbar, 100);
    }
  },
  { deep: true },
);

// 组件挂载后检查滚动条
onMounted(() => {
  checkScrollbar();

  // 添加窗口大小变化监听
  window.addEventListener('resize', checkScrollbar);
});

// 组件销毁前清理事件监听
onBeforeUnmount(() => {
  window.removeEventListener('resize', checkScrollbar);
});
</script>

<style lang="less" scoped>
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';
.my-dialog {
  width: 281px;
  min-height: 129.5px;
  top: 50%;
  background-color: var(--component-dialog-bg);
  border-radius: 20px;

  /deep/ .van-dialog__header {
    font-size: 16px;
    color: var(--component-text-first);
    letter-spacing: 0;
    text-align: center;
    line-height: 21px;
    padding: 32px 24px 0;
  }

  .dialog-content-wrapper {
    position: relative;

    /* 只在iOS上添加滚动条空间 */
    &.ios .has-scroll {
      margin-right: 8px;
      padding-right: 0;
    }
    /* Android上不添加额外的滚动条空间 */
    &.android .has-scroll {
      margin-right: 0;
      padding-right: 0;
    }
  }

  .dialog-content {
    min-height: 21px;
    max-height: 294.5px;
    // font-family: @PingFangSC-Regular;
    font-size: 14px;
    color: var(--component-text-first);
    letter-spacing: 0;
    // line-height: 18px;
    line-height: normal;
    font-weight: 400;
    margin: 15px 13px 24px 16px;
    text-align: center;
    word-break: break-all;
    white-space: pre-wrap;

    /* 确保在所有平台上启用滚动 */
    overflow-y: auto !important;

    /* iOS弹性滚动 */
    -webkit-overflow-scrolling: touch;
  }

  // /* Webkit浏览器默认滚动条样式 */
  // .dialog-content::-webkit-scrollbar {
  //   width: 3px !important;
  //   display: block !important;
  // }

  // .dialog-content::-webkit-scrollbar-thumb {
  //   background: #e2e2e2 !important;
  //   border-radius: 2px !important;
  //   min-height: 30px !important;
  // }

  // .dialog-content::-webkit-scrollbar-track {
  //   background: transparent !important;
  // }

  /* 自定义滚动条样式 - 仅用于iOS */
  .custom-scrollbar {
    position: absolute;
    top: 15px; /* 与dialog-content的margin-top一致 */
    right: 3px;
    bottom: 24px; /* 与dialog-content的margin-bottom一致 */
    width: 3px;
    background: transparent;
    border-radius: 2px;
    pointer-events: none;
    z-index: 10;

    .scroll-thumb {
      position: absolute;
      right: 0;
      width: 100%;
      background: #e2e2e2;
      border-radius: 2px;
      transition: top 0.1s ease-out;
      min-height: 20px;
    }
  }

  .dialog-content-untitled {
    padding-top: 17px;
  }

  .dialog-content-unContentList {
    padding-left: 8px;
    padding-right: 8px;
  }

  /deep/ .van-hairline--top {
    background: var(--component-dialog-hairline);
  }

  /deep/ .van-button {
    height: 50px;
    background-color: var(--component-dialog-bg);
    border-radius: 0;
  }

  /deep/ .van-dialog__cancel .van-button__text,
  /deep/ .van-dialog__confirm .van-button__text {
    // font-family: @PingFangSC-Regular;
    font-size: 17px;
    letter-spacing: 0;
    text-align: center;
    font-weight: 400;
  }
  /deep/ .van-button--default {
    color: var(--component-button-cancel);
  }
  /deep/ .van-dialog__confirm,
  /deep/ .van-dialog__confirm .van-button__text {
    color: var(--component-button-confirm);
  }

  .untitled-line {
    font-size: 16px;
    line-height: 22.5px;
  }

  .dialog-content-list {
    font-size: 14px;

    .img {
      width: 249px;
      height: 140px;
      margin-bottom: 15px;
      border-radius: 6px;
      overflow: hidden;

      .dialog-images {
        width: 100%;
        height: auto;
      }
    }

    .title {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      margin: 0 11px 0 8px;

      &-icon {
        margin-right: 3px;
        width: 20px;
        height: 20px;
      }

      &-label {
        font-size: 14px;
        color: var(--component-text-first);
      }
    }

    .desc {
      margin: 8px 8px 15px;
      font-family: @PingFangSC-Regular;
      color: var(--component-text-first);
      font-weight: 400;
      line-height: 20px;
      text-align: left;
    }
  }

  .dialog-content-list :last-of-type .desc {
    margin-bottom: 0;
  }

  .bottom {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 16px;
    min-height: 15px;
    line-height: normal;
    font-size: 14px;

    &-select-icon {
      box-sizing: border-box;
      height: 15px;
      width: 15px;
      border-radius: 50%;
      margin-right: 6px;
      border: 1px solid transparent;
    }

    img {
      // width: 100%;
      display: block;
      width: 16px;
      height: 16px;
      margin-top: -1px;
      margin-left: -1px;
    }
    &-icon-no-selected {
      border: 1px solid var(--component-dialog-bottom-icon-border);
      background-color: var(--component-dialog-bottom-icon-bg-color);
    }

    .bottom-dark-theme img {
      width: 15px;
      height: 15px;
    }
  }
}

/* iOS特殊处理 */
.ios {
  .dialog-content {
    /* iOS上隐藏默认滚动条，使用自定义滚动条 */
    &::-webkit-scrollbar {
      width: 0px !important;
      display: none !important;
    }
  }
}

/* Android特殊处理 */
.android {
  .dialog-content.has-scroll {
    /* Android上使用系统滚动条 */
    &::-webkit-scrollbar {
      width: 3px !important;
      display: block !important;
    }

    &::-webkit-scrollbar-thumb {
      background: #e2e2e2 !important;
      border-radius: 2px !important;
    }
  }
  .dialog-content:not(.has-scroll) {
    /* Android上隐藏滚动条 */
    &::-webkit-scrollbar {
      width: 0 !important;
      display: none !important;
    }
  }
}

.font-bold {
  font-weight: 500;
}

.android {
  .font-bold {
    font-weight: bold !important;
  }

  .untitled-line,
  /deep/ .van-dialog__header,
  /deep/ .van-dialog__confirm .van-button__content .van-button__text {
    font-weight: bold;
  }
}

.ios {
  .ping-fang-sc {
    font-family: @PingFangSC-Medium !important;
  }

  .untitled-line,
  /deep/ .van-dialog__header,
  /deep/ .van-dialog__confirm .van-button__text {
    font-family: @PingFangSC-Medium;
    font-weight: 500;
  }
}
.asko {
  background: @asko-background-color;
  /deep/ .van-dialog__header {
    color: @asko-first-level-text-color;
  }
  .dialog-content {
    color: @asko-first-level-text-color;
  }
  .dialog-content-list {
    .title .title-label {
      color: @asko-first-level-text-color;
    }
    .desc {
      color: @asko-second-level-text-color;
    }
  }
  /deep/ .van-hairline--top {
    background: rgba(255, 255, 255, 0.06);
  }
  /deep/ .van-button {
    background: @asko-background-color;
  }
  /deep/ .van-hairline--top::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.06);
    width: 100%;
    height: 1px;
    transform: scaleY(0.5);
    transform-origin: 0 0;
    border: none;
  }
  /deep/ .van-hairline--left::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.06);
    width: 1px;
    height: 100%;
    transform: scaleX(0.5);
    transform-origin: 0 0;
    border: none;
  }
}

.york {
  background: @york-dialog-background-color;
  /deep/ .van-dialog__header {
    color: @york-first-level-text-color;
  }
  .dialog-content {
    color: @york-first-level-text-color;
  }
  .dialog-content-list {
    .title .title-label {
      color: @york-first-level-text-color;
    }
    .desc {
      color: @york-first-level-text-color;
    }
  }
  /deep/ .van-dialog__confirm .van-button__text {
    color: @york-confirm-button-color;
  }
  /deep/ .van-hairline--top {
    background: rgba(255, 255, 255, 0.06);
  }
  /deep/ .van-button {
    background: @york-dialog-background-color;
  }
  /deep/ .van-hairline--top::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.06);
    width: 100%;
    height: 1px;
    transform: scaleY(0.5);
    transform-origin: 0 0;
    border: none;
  }
  /deep/ .van-hairline--left::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.06);
    width: 1px;
    height: 100%;
    transform: scaleX(0.5);
    transform-origin: 0 0;
    border: none;
  }
}
</style>
