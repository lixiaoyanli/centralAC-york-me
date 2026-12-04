<template>
  <van-dialog
    class="my-dialog"
    :class="[
      {
        android: isAndroid,
        ios: isIOS,
        'dark-theme-hairline': isDarkTheme(props.supportedSkin),
      },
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
    :close-on-click-overlay="closeOnClickOverlay"
    :before-close="onBeforeClose"
    @cancel="emit('cancel')"
    @close="close"
    @confirm="confirm"
    v-bind="$attrs"
  >
    <div class="dialog-content">
      <van-form ref="dialogFormRef" show-error-message :validate-trigger="validateTrigger" :show-error="false">
        <van-field
          :type="type"
          v-model="fieldValue"
          :placeholder="placeholder"
          :autofocus="autofocus"
          ref="fieldFocus"
          :rules="rules"
          @input="emit('input', $event)"
          @focus="emit('focus', $event)"
          @blur="emit('blur', $event)"
          @click="emit('click', $event)"
          :maxlength="maxlength"
          v-bind="$attrs"
        >
          <template #button>
            <slot name="right">
              <img v-show="fieldValue" :src="clearImg" class="clear-img" alt="" @click="clear" />
            </slot>
          </template>
        </van-field>
        <div class="error-tip" v-if="props.errorTip">
          {{ errorTip }}
        </div>
      </van-form>
    </div>
  </van-dialog>
</template>
<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { isDarkTheme } from '../utils/theme';
import native from '@aiot-jhk/native';
import CLEAR_ICON from '../assets/images/clear.png';
import CLEAR_ICON_DEFAULT from '../assets/images/default/clear.png';
import CLEAR_ICON_TRESOR from '../assets/images/tresor/clear.png';
import { setImage } from '../hooks/use-remote-images';

const THEME_CLEAR_ICON_MAP = {
  'images/default/clear.png': CLEAR_ICON_DEFAULT,
  'images/tresor/clear.png': CLEAR_ICON_TRESOR,
};
const { isIOS } = native;
const isAndroid = !isIOS;
const props = defineProps({
  // 是否展示弹框
  show: {
    type: Boolean,
    default: true,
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
  // 输入框占位提示文字
  placeholder: {
    type: String,
    default: '',
  },
  // 输入值
  value: {
    type: [String, Number],
    default: '',
  },
  // 校验触发时机
  validateTrigger: {
    type: String,
    default: 'onChange',
  },
  // 校验规则
  rules: {
    type: Array,
    default: () => [],
  },
  // 主题类型：默认："", "asko","gorenje"
  brandTheme: {
    type: String,
    default: '',
  },
  // 输入框类型, 支持原生 input 标签的所有 type 属性，参考https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/input#%3Cinput%3E_types
  type: {
    type: String,
    default: 'text',
  },
  maxlength: {
    type: Number,
    default: null,
  },
  autofocus: {
    type: Boolean,
    default: false,
  },
  errorTip: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});

const CLEAR_ICON_PATH = setImage('images/{theme}/clear.png', props.supportedSkin);
const clearImg = computed(() => {
  if (!props.supportedSkin) {
    return CLEAR_ICON;
  }
  return THEME_CLEAR_ICON_MAP[CLEAR_ICON_PATH.value] || CLEAR_ICON_DEFAULT;
});

const fieldFocus = ref(null);
const cancelButtonColorAfter = computed(() => {
  if (props.cancelButtonColor) {
    return props.cancelButtonColor;
  }
  if (props.brandTheme === 'asko') {
    return '#cccccc';
  }
  const cancelColor = window.getComputedStyle(document.documentElement).getPropertyValue('--component-button-cancel');
  if (props.supportedSkin && cancelColor) {
    return cancelColor;
  }
  return '#666666';
});
const confirmButtonColorAfter = computed(() => {
  if (props.confirmButtonColor) {
    return props.confirmButtonColor;
  }
  if (props.brandTheme === 'asko') {
    return '#ff0d2c';
  }
  if (props.brandTheme === 'gorenje') {
    return '#00B9AD';
  }
  const confirmColor = window.getComputedStyle(document.documentElement).getPropertyValue('--component-button-confirm');
  if (props.supportedSkin && confirmColor) {
    return confirmColor;
  }
  return '#26D0D4';
});
/*
 *input：输入框内容变化时触发
 *focus：输入框获得焦点时触发
 *blur：输入框失去焦点时触发
 *clear：点击清除按钮时触发
 *click：点击 Field 时触发
 */
const emit = defineEmits(['cancel', 'confirm', 'close', 'input', 'focus', 'blur', 'click', 'clear']);

const fieldValue = ref();
const dialogFormRef = ref();
const onBeforeClose = (action, done) => {
  if (action === 'confirm') {
    return done(false);
  } else {
    return done();
  }
};
const confirm = () => {
  dialogFormRef.value.validate();
  emit('confirm', fieldValue.value);
};
const clear = () => {
  fieldValue.value = '';
  emit('clear');
};
const showDialog = ref(props.show);
watch(
  [() => props.show, () => props.value],
  ([newShow, newValue]) => {
    showDialog.value = newShow;
    fieldValue.value = newValue;
    nextTick(() => {
      if (showDialog.value && props.autofocus) {
        fieldFocus.value.focus();
      }
      if (!props.supportedSkin) {
        document.querySelector('.my-dialog')?.setAttribute('data-theme', 'default');
      }
    });
  },
  { immediate: true },
);
const close = () => {
  showDialog.value = false;
  emit('close');
};
</script>
<style lang="less" scoped>
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';
.my-dialog {
  width: 281px;
  min-height: 135px;
  background-color: var(--component-dialog-bg);
  border-radius: 20px;

  /deep/ .van-dialog__header {
    font-size: 16px;
    color: var(--component-text-first);
    letter-spacing: 0;
    text-align: center;
    line-height: 19px;
    padding: 20px 20px 16px;
  }
  /deep/ .van-hairline--top {
    background: var(--component-dialog-hairline);
  }

  /deep/ .van-button {
    height: 50px;
    background-color: var(--component-dialog-bg);
  }
  /deep/ .van-dialog__cancel .van-button__text,
  /deep/ .van-dialog__confirm .van-button__text {
    font-family: @PingFangSC-Regular;
    font-size: 17px;
    letter-spacing: 0;
    text-align: center;
    font-weight: 400;
  }
  .dialog-content {
    width: 241px;
    min-height: 65px;
    font-family: @PingFangSC-Regular;
    font-size: 14px;
    color: var(--component-text-first);
    letter-spacing: 0;
    text-align: justify;
    line-height: 18px;
    font-weight: 400;
    margin: 0 20px 8px;
    transform: translateZ(0);

    /deep/ .van-cell {
      width: 241px;
      padding: 0;
      border: none;
      text-align: center;
      background: var(--component-dialog-bg);
    }

    /deep/ .van-field__body {
      width: 241px;
      height: 42px;
      background: var(--component-dialog-field-bg);
      border-radius: 4px;
      input {
        border: none;
        padding: 10px;
      }
    }
    /deep/ .van-field__body::after {
      content: '';
      box-sizing: border-box;
      position: absolute;
      top: 0;
      left: 0;
      width: 200%;
      height: 84px;
      border-radius: 4px;
      border: 1px solid var(--component-dialog-field-border);
      transform-origin: top left;
      transform: scale(0.5);
      pointer-events: none;
    }
    /deep/ .van-field__error-message,
    /deep/ .error-tip {
      margin-top: 3px;
      margin-left: 8px;
      font-family: @PingFangSC-Regular;
      font-size: 13px;
      color: var(--component-dialog-field-error-message);
      letter-spacing: 0;
      font-weight: 400;
      line-height: 18px;
      text-align: left;
    }

    /deep/ .van-field__control {
      font-family: @PingFangSC-Regular;
      font-size: 15px;
      color: var(--component-dialog-field-control);
      letter-spacing: 0;
      font-weight: 400;
      caret-color: var(--component-dialog-field-caret-color);
    }

    /deep/ .van-field__control::placeholder {
      color: var(--component-dialog-field-placeholder);
    }

    /deep/ .van-field__button {
      height: 42px;
    }
    .clear-img {
      width: 14px;
      height: 14px;
      margin: 14px 12px;
    }
  }
}
.android {
  /deep/ .van-dialog__header,
  /deep/ .van-dialog__confirm .van-button__content .van-button__text {
    font-weight: bold;
  }
}
.ios {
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
  /deep/ .van-hairline--top {
    background: rgba(255, 255, 255, 0.06);
  }
  /deep/ .van-button {
    background: @asko-background-color;
  }
  /deep/ .van-hairline--top:after {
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
  .dialog-content {
    color: @asko-first-level-text-color;
    /deep/ .van-field,
    /deep/ .van-field__body {
      background: rgba(255, 255, 255, 0.04);
    }
    /deep/ .van-field__body::after {
      border: none;
    }
    /deep/ .van-field__error-message,
    /deep/ .error-tip {
      color: @asko-system-high-light-color;
    }
    /deep/ .van-field__control {
      color: @asko-second-level-text-color;
    }
  }
}
</style>
