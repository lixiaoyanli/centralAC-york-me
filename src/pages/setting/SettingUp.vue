<template>
  <div class="flex-1">
    <div class="top-contnet">
      <NavBar>设置</NavBar>
      <div class="warp-content">
        <div class="warp-top">
          <div v-for="(item, index) in state.textList" :key="index" class="base-text-warp">
            <BaseTextShow @goToPage="jumpToPage" :textInfo="item" :class="getClass(item)" :index="index">
              <div slot="left" class="first-show-left">
                <div class="icon-container">
                  <img :class="isCabinet ? 'setting-icon-isCabinet' : 'setting-icon'" :src="item.icon" />
                </div>
                <div class="first-show-right">
                  <div class="custom-title-f1">{{ item.title }}</div>
                  <div class="custom-title-f2">{{ item.subTitle }}</div>
                </div>
              </div>
            </BaseTextShow>
          </div>
        </div>
        <div class="setting-list">
          <!-- 控制器设置 -->
          <JHKBaseCard :baseCardInfo="lineControllerInfo" @click-item="jumpToPage" multiple />
          <!-- 空调滤网（空气盒子和水模块都不展示） -->
          <JHKBaseCard :baseCardInfo="airCleanInfo" @click-item="jumpToPage" multiple />

          <!-- 主动售后 -->
          <SettingMiddle />

          <div class="warp-bottom">
            <!-- 产品说明书 -->
            <JHKBaseCard
              :baseCardInfo="intoductionData"
              @click-item="jumpToPage"
              v-if="store.state?.pdfInstructionCode"
              multiple
            />
            <template v-for="(item, index) in state.settingBottom">
              <ShortcutCard
                @click-log="clickLog"
                v-if="item.urlName === 'shortcut'"
                :shortcutInfo="shortcutInfo"
                :key="index"
                multiple
              />
              <JHKBaseCard
                :baseCardInfo="getBaseInfo(item)"
                @click-item="jumpToPage"
                :index="index"
                :key="index + 'key'"
                :class="item.className"
                multiple
                v-else
              />
            </template>
          </div>
        </div>
      </div>
    </div>
    <div class="setting-button" v-if="isShow">
      <van-button round plain type="primary" size="large" color="#FE2C55" @click="deleteDevices">删除设备</van-button>
    </div>
    <TemperatureControlModePopup
      :showPopUp="state.showPopUp"
      @onCancel="state.showPopUp = false"
      title="场景设置"
      :temperatureControlMode="temperatureControlMode"
    />
  </div>
</template>
<script setup>
import { JHKBaseCard, JHKToast } from '@/components/jhkui';
import { JHKDialogCmd } from '@/components/jhkui/utils/JHKDialogCmd';
import NavBar from '@/components/base/NavBar.vue';
import BaseTextShow from '@/components/base/BaseTextShow.vue';
import SettingMiddle from './settingMiddle/SettingMiddle.vue';
import { useRouter } from '@/hooks/vueApi.js';
import settings, { STORAGE_CLEAN_NAME } from '@/constants/settingConstant.js';
import { computed, watch, reactive, onMounted } from 'vue';
import {
  openDeviceSetting,
  deleteDevice,
  openServices,
  batchDeleteDevice,
  finishWebview,
  openElectronicManual,
} from '@/utils/native/interface';
import { getAfterSaleDetail } from '@/api/aiot';
import { decrypt } from '@/utils/secretAES';
import { useStore } from '@/hooks/vueApi.js';
import _global from '../../utils/global';
import { checkOnlineOff } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils';
// import getLoggerFunc from '@/utils/reportLog/reportLog';
import { virtualDeleteDevice } from '@/api/settingPage';
import ShortcutCard from './ShortcutCard.vue';
import { getFreezeProofingShowInfo, getControlledDeviceHomeInfoReq } from '@/utils/api-get';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import TemperatureControlModePopup from '@/components/workModes/TemperatureControlModePopup.vue';
import { multiClick } from '@/utils/tool';

// const { clickEventLog } = getLoggerFunc();

const PAGE_NAME = {
  temperatureControlMode: 'TemperatureControlModeSetting',
};
const deviceId = _global.data?.query?.deviceId;
const customerId = _global.data?.accountInfo?.customerId;
const ownerId = _global.data?.deviceInfo?.detail?.ownerId;
const partnerId = _global.data.deviceInfo?.partnerId;
const homeName = _global.data?.currentHome?.homeName;
const categoryCode = _global.data.deviceInfo.detail.categoryCode;
const meshRole = _global.data?.deviceInfo?.detail?.meshRole;
const adminCustomerRole = computed(() => {
  return store.state.currentHome?.role;
});
const textList = settings.settingMenu;
const settingBottom = settings.settingBottom?.filter((i) => !i.isHide);

const $router = useRouter();
const store = useStore();

const shortcutInfo = computed(() => {
  const { categoryCode, detail, deviceId, productCode } = _global?.data?.deviceInfo || {};
  const { nickname, serialNumber } = detail ?? {};
  const deviceImageUrl = detail?.product?.smallIcon;
  const comModuleId = _global.data?.deviceInfo?.detail?.comModuleId;
  // 中央空调内机的信息
  const { categoryCode: centerCateGoryCode, product } = store.state.centerDeviceInfo || {};
  return {
    deviceName: nickname,
    deviceId,
    deviceImageUrl,
    customerId,
    // 是1托多时，不传改字段
    serialNumber: centerCateGoryCode ? '' : serialNumber,
    productCode: product?.code || productCode,
    categoryCode: centerCateGoryCode || categoryCode,
    comModuleId,
  };
});
const intoductionData = {
  title: '电子说明书',
  urlName: 'pdfElectrialBook',
  showRightArrow: true,
};

const isCabinet = computed(() => {
  return store.getters.isCabinet;
});

// 判断是否为空气盒子设备
const isAirBoxDevice = computed(() => {
  return store.getters.isAirBoxDevice;
});

const state = reactive({
  textList: textList,
  settingBottom: computed(() => {
    // 如果是空气盒子，只显示智控版本号（通过 className 常量匹配，避免标题文案调整后筛选失效）
    if (isAirBoxDevice.value) {
      return settingBottom.filter((item) => item.className === STORAGE_CLEAN_NAME);
    }
    return settingBottom;
  }),
  // 场景设置
  showPopUp: false,
  // 风速调控方式弹窗
  showWindSpeedModePopup: false,
});
const isShow = computed(() => {
  //是否展示删除按钮 家庭管理员或者设备所有者
  return adminCustomerRole.value || customerId === ownerId;
});
const isVirtualDevice = computed(() => {
  return store.getters.isVirtualDevice;
});

const DIALOG_TEXT = {
  IS_MESH_ROLE: '删除设备将无法远程控制，是否继续',
  // 虚拟设备提示
  VIRTUALDEVICE: '删除后将影响家居产品的正常使用，确认删除？',
  // 其余提示
  DEFAULT: '删除设备将删除空调机组及全部空调，无法远程控制，是否继续',
};
const dialogText = computed(() => {
  if (isVirtualDevice.value) {
    return DIALOG_TEXT.VIRTUALDEVICE;
  }
  if (meshRole === 0) {
    return DIALOG_TEXT.IS_MESH_ROLE;
  }
  return DIALOG_TEXT.DEFAULT;
});
// 主动售后获取
async function getAfterSaleInfo() {
  try {
    const res = await getAfterSaleDetail();
    const payload = res?.data?.payload;
    if (payload?.status === 'SUCCESS' && payload?.activeAfterSaleSwitchDetail) {
      const addressInfo = decrypt(payload?.activeAfterSaleSwitchDetail?.address);
      if (addressInfo) {
        const decryptData = JSON.parse(addressInfo);
        const addressStr = [
          decryptData.provinceName,
          decryptData.cityName,
          decryptData.countyName,
          decryptData.streetName,
          decryptData.address,
        ].join('');
        payload.activeAfterSaleSwitchDetail.address = addressStr;
      }
      store.commit('setAfterSale', {
        ...payload?.activeAfterSaleSwitchDetail,
      });
    }
  } catch (error) {}
}
getAfterSaleInfo();

watch(
  () => store.state.deviceInfo?.detail?.room?.name,
  (val) => {
    state.textList[0].subTitle = homeName + (val ? ' | ' + val : '');
  },
  {
    deep: true,
  },
);
watch(
  () => store.state.deviceInfo?.detail?.nickname,
  (val) => {
    state.textList[0].title = val;
  },
  {
    deep: true,
  },
);
const addressId = computed(() => {
  return store.state.afterSale?.addressId || '';
});
const jumpToPage = (val) => {
  // 阻止虚拟设备跳转
  if (isVirtualDevice.value) {
    return;
  }
  if (val.urlName === PAGE_NAME.temperatureControlMode) {
    state.showPopUp = true;
    return;
  }
  if (val.urlName === 'JumpToNative') {
    openDeviceSetting({
      deviceId,
      brandTheme: 'YORK', // 约克主题标识，用于APP判断使用主题
    });
    return;
  }

  if (val.urlName === 'fixService') {
    openServices({ categoryCode, addressId: addressId.value });
    // clickEventLog(REPORT_LOG_CLICK_EVENT.REPAIR);
    return;
  }

  // 电子说明书
  if (val.urlName === intoductionData.urlName) {
    openElectronicManual(store.state?.pdfInstructionCode);
    // clickEventLog(REPORT_LOG_CLICK_EVENT.sms);
    return;
  }

  if (val.urlName) {
    if (
      val.urlName === 'lineController' &&
      // 关机和警告可以查看
      !checkOnlineOff()
    ) {
      $router.push({ name: val.urlName });
      return;
    }
    if (val.urlName !== 'lineController') {
      $router.push({ name: val.urlName });
    }
  } else {
    !val.info && JHKToast({ brandTheme: 'york', message: '敬请期待' }); //版本号无需提示
  }
};
const getClass = (val) => {
  if (val?.isRadiusAll) {
    return 'base-text-radius-All';
  }
  if (val?.isRadiusTop) {
    return 'base-text-radius-top';
  }
  if (val?.isRadiusBottom) {
    return 'base-text-radius-bottom';
  }
  if (val?.icon) {
    return 'base-text-common';
  }
  return '';
};
const deleteDevices = () => {
  const message = dialogText.value;
  JHKDialogCmd.confirm({
    message,
    showCancelButton: true,
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    brandTheme: 'york',
  }).then((action) => {
    if (action === 'confirm') {
      unbindDevice();
    }
  });
};
const unbindDevice = async () => {
  const deviceNum = _global.data.deviceInfo.detail?.comModuleId;
  const deviceId = _global.data.deviceInfo.detail?.deviceId;

  let res = null;
  if (isVirtualDevice.value) {
    const result = await virtualDeleteDevice({
      customerId,
      deviceId,
      partnerId,
    });
    console.log('虚拟设备解绑结果：', result);
    res = result?.data?.payload;
  } else if (meshRole === 0) {
    res = await deleteDevice({ deviceId });
  } else if (meshRole === 1 || meshRole === 2) {
    res = await batchDeleteDevice({ deviceId: deviceNum });
  }
  if (res?.status === 'SUCCESS') {
    JHKToast({ brandTheme: 'york', message: '解绑成功' });
    state.showDialog = false;
    finishWebview();
  } else if (res?.errorCode === 'alreadyBindedByOther') {
    JHKToast({ brandTheme: 'york', message: '设备已被其他用户绑定' });
  } else {
    JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
    console.log('系统繁忙，请重试');
  }
};
/**
 * 埋点：添加快捷方式
 */
const clickLog = () => {
  // clickEventLog(REPORT_LOG_CLICK_EVENT.TJZM);
  console.log('埋点：添加快捷方式');
};
/**
 * 组装底部设置项展示数据
 * @param {object} item 设置项
 * @returns {object}
 */
const getBaseInfo = (item) => {
  return {
    ...item,
    title: item?.title,
    rightInfo: item?.info,
    showRightArrow: item?.isShowArrow,
  };
};
/**
 * 如果从设置页面返回智控页：
 * 防冻提醒接口重新请求：是否展示和展示状态
 * 家庭信息接口：更新是否是家庭管理员
 */
getFreezeProofingShowInfo();
getControlledDeviceHomeInfoReq();

// 场景设置
const { status: temperatureControlMode } = useGetFunctionViewDetail(
  STATE_CODE.TEMPERATURECONTROLMODE,
  FUNCTION_CODE.TEMPERATURECONTROLMODE,
);

const lineControllerInfo = computed(() => {
  return settings.lineController[0];
});

// 空调滤网配置
const airCleanInfo = computed(() => {
  return settings.airClean[0];
});

onMounted(() => {
  multiClick({
    element: `.${STORAGE_CLEAN_NAME}`,
    clickNum: 10,
    callback: () => {
      localStorage?.clear();
      sessionStorage?.clear();
      JHKToast({ brandTheme: 'york', message: '缓存清除成功' });
    },
  });
});
</script>

<style lang="less" scoped>
.flex-1 {
  height: 100%;
  background: #222426;
  display: flex;
  flex-direction: column;
  --component-base-card-background: #2b2e32;
  --component-base-card-hairline: rgba(255, 255, 255, 0.08);
  --component-base-card-top-txt-color: #ffffff;
  --component-base-card-right-txt-color: #8e8e93;
  --component-base-card-card-bottom-txt-color: #8e8e93;
}

.top-contnet {
  font-family: @PingFangSC-Regular;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

/deep/ .nav-bar-container {
  width: 100%;
  background: #222426;
}

.icon-container {
  width: 45px;
  height: 45px;
  margin-right: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.setting-icon-isCabinet {
  height: 48px;
}

.setting-icon {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.setting-button {
  font-family: @PingFangSC-Regular;
  flex: none;
  padding: 12px 16px calc(44px + env(safe-area-inset-bottom));
}

.warp-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding-bottom: 12px;
}

.base-text-warp {
  margin: 12px 16px 0;
  overflow: hidden;
  border-radius: 20px;
  background: #2b2e32;
}

.first-show-left {
  display: flex;
  align-items: center;
  min-width: 0;
}

.first-show-right {
  min-width: 0;
}

.custom-title-f1 {
  font-size: 15px;
  line-height: 22px;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 400;
}

.custom-title-f2 {
  margin-top: 6px;
  font-size: 12px;
  line-height: 17px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 400;
}

.base-text-common,
.base-text-radius-All,
.base-text-radius-top,
.base-text-radius-bottom {
  border-radius: 12px;
  padding: 16px 20px 16px 16px !important;
  height: auto;
  box-sizing: border-box;
  background: transparent;
}

/deep/ .base-text,
/deep/ .base-text-down {
  background: transparent;
  border-top: none;
  padding: 0;
}

/deep/ .base-text .title,
/deep/ .base-text-down .title {
  color: #ffffff;
  font-size: 15px;
}

/deep/ .infos,
/deep/ .base-text-right .right-half {
  color: #8e8e93;
  font-size: 14px;
}

.setting-list {
  margin: 12px 16px 0;
  border-radius: 20px;
  overflow: hidden;
  background: #2b2e32;
}

.warp-bottom {
  overflow: hidden;
}

/deep/ .jhk-base-card {
  border-radius: 0 !important;
  background: transparent;
  padding: 16px 20px;
}

/deep/ .jhk-base-card.multiple-card::after {
  left: 16px;
  width: calc(100% - 32px);
  background: rgba(255, 255, 255, 0.08);
}

/deep/ .jhk-base-card .card-top-title {
  color: #ffffff;
  font-size: 15px;
}

/deep/ .jhk-base-card .right-txt,
/deep/ .jhk-base-card .card-bottom {
  color: #8e8e93;
}

/deep/ .van-button--plain {
  background: transparent !important;
  height: 48px;
  border: 0.5px solid rgba(255, 49, 65, 0.6) !important;
}

/deep/ .van-button__text {
  color: #fe2c55;
  font-size: 16px;
}
</style>
