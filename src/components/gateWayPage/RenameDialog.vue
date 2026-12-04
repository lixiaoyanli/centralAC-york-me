<!--  重命名组件 -->
<template>
  <van-dialog
    class="my-dialog"
    :value="show"
    title="标题"
    show-cancel-button
    :before-close="onBeforeClose"
    confirmButtonText="确定"
    get-container="body"
    :show-error-message="true"
    @cancel="cancelName"
    @confirm="confirmName"
  >
    <div class="dialog-content">
      <van-form
        class="nameForm"
        ref="formRef"
        show-error-message
        :validate-first="false"
      >
        <van-field
          v-model="formData.reName"
          name="nameRules"
          ref="nameInput"
          placeholder="限2-10个字,不支持特殊字符"
          :autofocus="true"
          autocomplete="off"
          :error="false"
          maxlength="10"
          class="fieldInput"
          :rules="Rules.nameRules"
        >
          <template #button>
            <img :src="clearImg" class="clearImg" alt="" @click="clearInput" />
          </template>
        </van-field>
      </van-form>
    </div>
  </van-dialog>
</template>
<script setup>
import { reactive, ref, watch } from 'vue';
import clearImg from '@/assets/images/gateway/clear.png';
import { useStore } from '@/hooks/vueApi.js';
import { updateDeviceInfo } from '@/utils/native/interface';
import _global from '@/utils/global';
import { Toast } from 'vant';
const store = useStore();
defineProps({
  contentText: {
    type: String,
    default: '',
  },
  nickname: {
    type: String,
    default: '',
  },
});
const show = ref(false);
watch(
  () => store.state.showNameDialog,
  (newVal) => {
    show.value = newVal;
  },
  { immediate: true },
);
const formData = reactive({ reName: store.state.deviceInfo.detail.nickname });
watch(
  () => store.state.deviceInfo?.detail?.nickname,
  (val) => {
    formData.reName = val;
  },
  {
    deep: true,
  },
  { Immediate: true },
);
const emit = defineEmits(['cancel', 'confirm']);
// 输入框验证规则
const Rules = reactive({
  nameRules: [
    {
      validator: (value) => {
        if (value == '') {
          return false;
        }
      },
      message: '',
      trigger: 'onChange',
    },
    {
      validator: (value) => {
        if (value.length < 2 || !/^[a-zA-Z0-9\u4e00-\u9fa5]+$/.test(value)) {
          return false;
        } else {
          return true;
        }
      },
      message: '请输入2-10个字，不支持特殊字符',
      trigger: 'onChange',
    },
    {
      validator: (value) => {
        if (/[a-zA-Z]/.test(value)) {
          return false;
        } else {
          return true;
        }
      },
      message: '名称使用英文，语音可能无法识别',
      trigger: 'onChange',
    },
  ],
});

const clearInput = () => {
  formData.reName = '';
};
// 点击取消按钮关闭前状态
const onBeforeClose = (action, done) => {
  if (action === 'confirm') {
    return done(false);
  } else {
    return done();
  }
};
const formRef = ref();
// 调用更新名称接口
const updateSearch = async (config) => {
  const deviceId = _global.data.deviceInfo.deviceId;
  const nickname = config;
  const res = await updateDeviceInfo({ deviceId, nickname });
  if (res?.status === 'SUCCESS' && config) {
    Toast('修改成功');
    emit('cancel');
    return;
  }
  if (res.errorCode == 'nameDuplicate') {
    Toast('名称重复，请重新修改');
    return false;
  }
};
// 点击确认按钮操作
const confirmName = () => {
  formRef.value
    .validate()
    .then(() => {
      const para = {
        name: formData.reName,
      };
      updateSearch(para.name);
    })
    .catch(() => {
      if (!formData.reName) {
        emit('cancel');
        Toast('修改成功');
        formData.reName = store.state.deviceInfo.detail.nickname;
      } else if (/^[a-zA-Z0-9\u4e00-\u9fa5]{2,10}$/.test(formData.reName)) {
        updateSearch(formData.reName);
      } else {
        Toast('请输入2-10个字，不支持特殊字符');
      }
    });
};
// 点击弹框取消按钮
const cancelName = () => {
  emit('cancel');
  clearInput();
};
</script>
<style lang="less" scoped>
.my-dialog {
  width: 280px;
  height: 176px;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2030;
  /deep/ .van-dialog__header {
    height: 19px;
    padding-top: 20px;
    font-family: @PingFangSC-Medium;
    font-size: 16px;
    color: #333333;
    letter-spacing: 0;
    text-align: center;
    line-height: 19px;
    font-weight: 500;
  }
  .dialog-content {
    margin-top: 16px;
    /deep/ .van-cell {
      width: 240px;
      height: 71px;
      padding: 0 0 0 0;
      margin: 0 auto;
      .van-field__body {
        .van-field__control {
          height: 21px;
          font-family: @PingFangSC-Regular;
          font-size: 15px;
          letter-spacing: 0;
          font-weight: 400;
          color: #1a1a1a;
        }
        .van-field__control::-webkit-input-placeholder {
          //   color: #1a1a1a;
          height: 21px;
        }
      }
    }
    .clearImg {
      display: block;
      width: 14px;
      height: 14px;
    }
  }
  /deep/ .van-dialog__cancel {
    .van-button__content {
      height: 50px;
      text-align: center;
      line-height: 50px;
      .van-button__text {
        font-family: @PingFangSC-Regular;
        font-size: 17px;
        color: #666666;
        letter-spacing: 0.55px;
        text-align: center;
        font-weight: 400;
      }
    }
  }
  /deep/ .van-dialog__confirm {
    .van-button__content {
      height: 50px;
      text-align: center;
      line-height: 50px;
      .van-button__text {
        font-family: @PingFangSC-Regular;
        font-size: 17px;
        color: #13bdc0;
        letter-spacing: 0.55px;
        text-align: center;
        font-weight: 500;
      }
    }
  }
}
</style>
<style lang="less">
.van-overlay {
  background-color: rgba(0, 0, 0, 0.6) !important;
}

.van-field__body {
  padding-left: 10px;
  height: 42px;
  background: rgba(204, 204, 204, 0.3);
  border-radius: 6px;
  .van-field__button {
    padding-left: 0;
    margin: 0 12px 0 1px;
  }
}
.van-dialog__cancel {
  border-top: 0.5px solid #ebebeb;
  border-right: 0.5px solid #ebebeb;
}
.van-dialog__confirm {
  border-top: 0.5px solid #ebebeb;
}
.van-field__error-message {
  padding-left: 10px;
  font-family: @PingFangSC-Regular;
  font-size: 13px;
  color: #ff3141;
  letter-spacing: 0;
  font-weight: 400;
}
</style>
