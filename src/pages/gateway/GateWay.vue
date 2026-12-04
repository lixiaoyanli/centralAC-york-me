
<template>
  <div class="flex-2">
    <div class="top-content">
      <NavBar class="gateway-nav" :close="true">
        <template #default>空调机组</template>
        <template #right>
          <img
            src="@/assets/images/gateway/more.png"
            alt=""
            class="moreIcon"
            @click="moreDo"
          />
        </template>
      </NavBar>
      <div
        class="middleList"
        v-if="isRequestDone"
        :class="{ 'show-unbind-button': isShow }"
      >
        <div class="listTop">
          <div class="mainTitle">空调</div>
          <div class="deviceNum" v-if="state.deviceList?.length !== 0">
            {{ deviceDec }}个设备
          </div>
        </div>
        <div class="listMiddle" :class="{ 'min-height-list': isAirDown }">
          <div
            v-for="(item, index) in state.deviceList"
            :key="index"
            class="deviceCard"
            @click="ToDetailPage(item)"
          >
            <img
              class="deviceImg"
              :src="
                item.product.smallIcon ? item.product.smallIcon : `${Default}`
              "
              alt=""
            />
            <div class="deviceTitle">
              {{ item.nickname }}
            </div>
            <div class="deviceType">
              {{
                item.serialNumber.substring(
                  item.serialNumber.length - 5,
                  item.serialNumber.length,
                )
              }}
            </div>
          </div>
        </div>
        <!-- 超出四个展示 -->
        <Collapsebtn
          v-if="deviceDec > MAX_HIDE_COLBTN"
          @toggleClick="isAirDown = !isAirDown"
          :isDown="isAirDown"
        />
        <!-- todo, 鸿蒙版本屏蔽该功能，后续需要根据版本号放开 -->
        <HomeProducts
          v-if="isHarmonyShowProduct"
          :productList="state.productList"
          :maxHideColBtnNum="MAX_HIDE_COLBTN"
        />
      </div>
    </div>
    <div class="unbind-button" v-if="isShow">
      <van-button
        round
        plain
        type="primary"
        size="large"
        color="#FE2C55"
        @click="unbindDevices"
      >
        删除设备
      </van-button>
    </div>
    <JHKDialog
      :show="state.showDialog"
      :contentText="'删除设备将删除空调机组及全部空调，无法远程控制，是否继续'"
      @cancel="state.showDialog = false"
      @confirm="confirm"
    />
    <GateWayPop
      :show-pop-up="state.showPop"
      @changeName="resetName"
      @onClickClose="clickClose"
      :show-search-button="isShow"
      :nickname="state.nickname"
    />
  </div>
</template>

<script setup>
import GateWayPop from '@/components/gateWayPage/GateWayPop.vue';
import NavBar from '@/components/base/NavBar.vue';
import _global from '../../utils/global';
import { computed, reactive, watch, ref } from 'vue';
import JHKDialog from '@/components/base/JHKDialog.vue';
import { getDeviceList } from '@/api/deviceList.js';
import {
  batchDeleteDevice,
  finishWebview,
  openDeviceSetting,
  isHarmonyOS,
} from '@/utils/native/interface';
import { useStore } from '@/hooks/vueApi.js';
import { Toast } from 'vant';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import Default from '@/assets/images/gateway/default.png';
import HomeProducts from './HomeProducts.vue';
import Collapsebtn from './Collapsebtn.vue';
import { forEach as $LoForEach } from 'lodash-es';
import { controlLockStatus } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { canUseSdkVersion } from '@/utils/native/interface';
import { CATEGORY_CODE } from '@/constants/commonConstants';

// const { clickEventLog } = getLoggerFunc();

const store = useStore();
const customerId = _global.data?.accountInfo?.customerId;
const deviceId = _global.data?.deviceInfo?.detail?.deviceId;
const ownerId = computed(() => _global.data?.deviceInfo?.detail?.ownerId);
const comModuleId = _global.data?.deviceInfo?.detail?.comModuleId;
const partnerId = _global.data?.deviceInfo?.partnerId;
const adminCustomerRole = computed(() => _global.data?.currentHome?.role); // 当前账号是否是设备所在家庭的管理员 1:管理员 0：普通成员

const isHarmonyShowProduct = computed(() => {
  // 安卓，ios正常展示，鸿蒙sdkVersion>=1032
  return !isHarmonyOS || (isHarmonyOS && canUseSdkVersion(1032));
});
const state = reactive({
  showDialog: false,
  showPop: false,
  deviceList: [],
  nickname: store.state.deviceInfo?.detail?.nickname,
  // 家居产品列表
  productList: [],
});
const LIST = [
  CATEGORY_CODE.CAT1_AC_YORK,
  CATEGORY_CODE.FRESHAIRSYSTEM,
  CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER,
  CATEGORY_CODE.WATERHEATCENTER,
];
const GET_WAY_TYPE = {
  AIR_CONDITION: [
    // 'connector.device.type.aircondition.central',
    // 'connector.device.type.freshairsystem.central',
    ...LIST,
  ],
  NOT_PRODUCT: [
    // 内机、外机 、日立新风机，非以上品类归为日立家居设备
    // 'connector.device.type.aircondition.central',
    // 'connector.device.type.freshairsystem.central',
    // 'connector.device.type.watersystem.central',
    'connector.device.type.aircondition.outdoor',
    ...LIST,

  ],
};
//是否展示删除按钮 非家庭管理员且非设备所有者
const isShow = computed(() => {
  return !!adminCustomerRole.value || customerId === ownerId.value;
});
console.log(
  'adminCustomerRole、customerId、ownerId：====>',
  adminCustomerRole.value,
  customerId,
  ownerId.value,
);
const deviceDec = ref('');
// 数据是否请求完毕
const isRequestDone = ref(false);
// 获取空调内机列表数据
const getDeviceListData = async () => {
  state.productList = [];
  state.deviceList = [];
  const res = await getDeviceList({ comModuleId, partnerId });
  if (res.data?.payload?.status === 'SUCCESS') {
    $LoForEach(res.data.payload.devices, (item) => {
      if (GET_WAY_TYPE.AIR_CONDITION.includes(item?.categoryCode)) {
        state.deviceList.push(item);
      }
      if (!GET_WAY_TYPE.NOT_PRODUCT.includes(item?.categoryCode)) {
        state.productList.push(item);
      }
    });
    deviceDec.value = state.deviceList.length;
  } else {
    state.deviceList = [];
    state.productList = [];
  }
  console.log('getDeviceListData state:', state);
  isRequestDone.value = true;
};
getDeviceListData();

// 列表数据
watch(
  () => store.state.deviceInfo?.detail?.nickname,
  (val) => {
    state.nickname = val;
  },
  {
    deep: true,
  },
);
// 监听设备是否删除
watch(
  () => store.state.removeDeviceId,
  (val) => {
    console.log('watch removeDeviceId：val、deviceId:', val, deviceId);
    val.startsWith(deviceId) && getDeviceListData();
  },
);
const moreDo = () => {
  state.showPop = true;
  console.log('名称', state.nickname);
};
const clickClose = () => {
  state.showPop = false;
  // 点击重新搜索埋点
  // clickEventLog(REPORT_LOG_CLICK_EVENT.RESEARCH);
};

// 跳转到智控页
const ToDetailPage = (item) => {
  openDeviceSetting({ deviceId: item.deviceId });
};
const unbindDevices = () => {
  if (controlLockStatus()) {
    return;
  }
  state.showDialog = true;
  // clickEventLog(REPORT_LOG_CLICK_EVENT.UNBIND);
};
const unbindDevice = async () => {
  const deviceId = _global.data.deviceInfo.deviceId;
  const res = await batchDeleteDevice({ deviceId });
  if (res?.status === 'SUCCESS') {
    Toast('解绑成功');
    state.showDialog = false;
    finishWebview();
  } else if (res?.errorCode == 'alreadyBindedByOther') {
    Toast('设备已被其他用户绑定');
  } else {
    Toast('系统繁忙，请重试');
  }
};
const confirm = () => {
  state.showDialog = false;
  unbindDevice();
};
const resetName = (val) => {
  store.state.deviceInfo.detail.nickname = val;
};

// 最大隐藏数据
const MAX_HIDE_COLBTN = 4;
// 空调机组是否是收起模式
const isAirDown = ref(true);
</script>

<style lang="less" scoped>
.flex-2 {
  height: 100%;
  background: rgb(247, 246, 248);
  .top-content {
    height: calc(100% - 100px);
    .moreIcon {
      display: inline-block;
      width: 24px;
      height: 24px;
    }
    /deep/ .title {
      color: #333;
    }
    .middleList {
      overflow-y: auto;
      margin-top: 10px;
      padding: 0 14px;
      height: calc(100% - 45px);
      .listTop {
        margin-bottom: 10px;
        height: 21px;
        display: flex;
        justify-content: space-between;
        padding: 0 6px;
        .mainTitle {
          font-family: @PingFangSC-Medium;
          font-size: 15px;
          color: #333333;
          font-weight: 500;
          line-height: 21px;
          text-align: center;
        }
        .deviceNum {
          font-family: @PingFangSC-Regular;
          font-size: 13px;
          color: #666666;
          line-height: 23px;
          text-align: right;
          font-weight: 400;
        }
      }

      .min-height-list {
        max-height: 254px;
        overflow: hidden;
      }

      .listMiddle {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        .deviceCard {
          width: 167px;
          height: 115px;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 12px;
          background: #ffffff;
          border-radius: 12px;
          .deviceImg {
            display: block;
            width: 55px;
            height: 55px;
            margin: 8px 0 8px 0;
          }
          .deviceTitle {
            font-family: @PingFangSC-Regular;
            font-size: 14px;
            color: #666666;
            letter-spacing: 0;
            font-weight: 400;
            margin-bottom: 1px;
          }
          .deviceType {
            font-family: @PingFangSC-Regular;
            font-size: 13px;
            color: #666666;
            letter-spacing: 0;
            font-weight: 400;
          }
        }
      }
    }

    .show-unbind-button {
      height: calc(100% - 90px);
    }
  }
  .unbind-button {
    margin: 20px;
  }
}
</style>
