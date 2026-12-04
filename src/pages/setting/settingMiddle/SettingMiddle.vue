<template>
  <div class="setting-middle" v-show="isShowSettingMiddle">
    <!-- 防冻提醒 -->
    <JHKBaseCard
      :baseCardInfo="freezeProofingCardInfo"
      brandTheme="york"
      v-if="isShowFreezeProofing"
      multiple
    >
      <template #right>
        <JHKSwitchButton brandTheme="york" :value="freezeProofingValue" @change="changeSwitch" />
      </template>
    </JHKBaseCard>
    <!-- 主动售后 -->
    <template v-if="isAfterSaleShow">
      <JHKBaseCard :baseCardInfo="afterSafeInfo" brandTheme="york" multiple>
        <template #right>
          <JHKSwitchButton brandTheme="york" :value="saleSwitchValue" @change="switchInput" />
        </template>
      </JHKBaseCard>
      <JHKBaseCard
        :baseCardInfo="addressInfo"
        brandTheme="york"
        class="address-info"
        v-if="saleSwitchValue"
        multiple
        @click-item="jumpToPage"
      />
    </template>
    <JHKDialog
      brandTheme="york"
      :show="show"
      message="开启主动售后，需要设置当前家庭的售后联系人及家庭地址，是否设置？"
      confirm-button-text="去设置"
      cancel-button-text="取消"
      show-cancel-button
      close-on-click-overlay
      @close="closed"
      @confirm="confirm"
      @cancel="cancel"
    />
    <JHKDialog
      brandTheme="york"
      :show="showDialog"
      message="低温易导致机器冻结，造成机器故障，确定关闭防冻提醒功能？"
      show-cancel-button
      close-on-click-overlay
      @close="showDialog = false"
      @confirm="confirmDiglog"
      @cancel="showDialog = false"
    />
  </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import { useStore } from '@/hooks/vueApi.js';
import { setAfterSaleSwitch, setFreezeProofingSwitch } from '@/api/aiot';
import {
  addressManagementPage,
  checkVersion1018,
} from '@/utils/native/interface';
import {
  JHKDialog,
  JHKBaseCard,
  JHKToast,
  JHKSwitchButton,
} from '@/components/jhkui';
import { FREEZEPROOFING_STATUS_TYPE } from '@/constants/commonConstants';

const adminCustomerRole = computed(() => {
  return store.state.currentHome?.role;
});
const store = useStore();

const afterSafeInfo = computed(() => {
  return {
    title: '主动售后',
    bottomDesc: '开启后，设备出现异常时，技术人员将主动与您联系进行服务或维修',
  };
});
const address = computed(() => {
  return store.state.afterSale?.address;
});
const addressInfo = computed(() => {
  return {
    title: '服务地址',
    showRightArrow: true,
    rightInfo: address.value,
  };
});
const saleSwitchValue = computed(() => {
  return store.getters.isAfterSale;
});

// 主动售后展示
const isAfterSaleShow = computed(() => {
  return store.getters.isAfterSaleShow && adminCustomerRole.value;
});

const addressId = computed(() => {
  return store.state.afterSale?.addressId;
});
const show = ref(false);
let clickType = '';
const cancel = () => {
  clickType = 'cancel';
};
const confirm = async () => {
  clickType = 'confirm';
  const checkVersion = await checkVersion1018();
  if (checkVersion.needUpdate) return;
  // 标致设置地址服务页
  store.commit('setAddressServe', true);
};
const closed = () => {
  show.value = false;
  if (clickType === 'confirm') {
    addressManagementPage({
      addressId: addressId.value,
    });
    clickType = '';
  }
};
const NO_ROLE_TOAST = '非家庭管理员无法进行设置';
const errorCodeMap = {
  unauthorized: NO_ROLE_TOAST,
  addressNotFound: '地址失效',
};
const switchInput = async (value) => {
  const switchValue = !value;
  if (switchValue === true && !address.value) {
    show.value = true;
  } else {
    const res = await setAfterSaleSwitch({
      flag: Number(switchValue),
    });
    const payload = res?.data?.payload;
    if (payload?.status === 'SUCCESS') {
      store.commit('setAfterSale', {
        ...store.state.afterSale,
        flag: Number(switchValue),
      });
    } else {
      const text = errorCodeMap[payload?.errorCode];
      if (text === errorCodeMap['addressNotFound']) {
        show.value = true;
        return;
      }
      if (text) {
        JHKToast({ brandTheme: 'york', message: text });
      } else {
        JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
      }
    }
  }
};
const jumpToPage = async () => {
  const checkVersion = await checkVersion1018();
  if (checkVersion.needUpdate) return;
  // 标致设置地址服务页
  store.commit('setAddressServe', true);
  addressManagementPage({ addressId: addressId.value });
};

// 防冻提醒相关
const freezeProofingCardInfo = {
  title: '防冻提醒',
  bottomDesc:
    '开启后，当设备断电离线且未来48小时气温低于0℃时，推送防冻结提醒短信和App消息',
};

// 开关状态
const freezeProofingValue = computed(() => {
  return !!store.state.freezeProofingInfo?.status;
});
const isShowFreezeProofing = computed(() => {
  //  是管理员并且接口展示
  return store.state.freezeProofingInfo?.isShow && adminCustomerRole.value;
});

const showDialog = ref(false);

const setStoreFreezeProofingInfo = (status) => {
  store.commit('setFreezeProofingInfoItem', { status });
};

const ERROR_MESSAGE = {
  authFailure: NO_ROLE_TOAST,
  default: '系统繁忙，请重试',
};
// 错误提示
const showErrorMessage = (errorCode) => {
  if (store.getters.isNetDisconnected) {
    JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络后重试' });
    return;
  }
  JHKToast({ brandTheme: 'york', message: ERROR_MESSAGE?.[errorCode] || ERROR_MESSAGE.default });
};
const changeSwitch = async (value) => {
  try {
    if (value) {
      showDialog.value = true;
      return;
    }
    // 开启防冻提醒，添加预状态
    setStoreFreezeProofingInfo(FREEZEPROOFING_STATUS_TYPE.running);
    const res = await setFreezeProofingSwitch(
      FREEZEPROOFING_STATUS_TYPE.running,
    );
    if (res?.data?.payload?.status === 'SUCCESS') {
      setStoreFreezeProofingInfo(FREEZEPROOFING_STATUS_TYPE.running);
      return;
    }
    // 如果请求失败
    throw new Error(res?.data?.payload?.errorCode);
  } catch (e) {
    setStoreFreezeProofingInfo(FREEZEPROOFING_STATUS_TYPE.stop);
    showErrorMessage(e?.message);
  }
};
const confirmDiglog = async () => {
  try {
    // 关闭防冻提醒，添加预状态
    setStoreFreezeProofingInfo(FREEZEPROOFING_STATUS_TYPE.stop);
    const res = await setFreezeProofingSwitch(FREEZEPROOFING_STATUS_TYPE.stop);
    if (res?.data?.payload?.status === 'SUCCESS') {
      setStoreFreezeProofingInfo(FREEZEPROOFING_STATUS_TYPE.stop);
      return;
    }
    // 如果请求失败
    throw new Error(res?.data?.payload?.errorCode);
  } catch (e) {
    setStoreFreezeProofingInfo(FREEZEPROOFING_STATUS_TYPE.running);
    showErrorMessage(e?.message);
  }
};

const isShowSettingMiddle = computed(() => {
  return isShowFreezeProofing.value || isAfterSaleShow.value;
});
</script>
<style lang="less" scoped>
.setting-middle {
  overflow: hidden;
  margin: 0 16px 12px;
  border-radius: 12px;

  /deep/.jhk-base-card {
    border-radius: 0 !important;
  }
}

.address-info {
  /deep/.card-top-title {
    min-width: 64px;
  }
  /deep/.right-txt {
    overflow: hidden;
    word-wrap: break-word;
    word-break: break-all;
    display: -webkit-box;
    /* 复制下面一行，改成需要的行数 */
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    max-height: 34.5px;
  }
}
</style>
