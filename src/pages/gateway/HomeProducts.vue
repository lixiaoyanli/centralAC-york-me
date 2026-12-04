<template>
  <div class="home-product" v-if="productList.length > 0 || isShowBinding">
    <div class="home-product-top">
      <div class="home-product-title">家居产品</div>
      <div class="home-product-number" v-if="productList?.length > 0">
        {{ productList?.length }}个设备
      </div>
    </div>
    <div class="home-product-binding" v-if="isShowBinding">
      <img :src="PromptImg" class="home-product-binding-icon" />
      <div class="home-product-binding-title">
        {{ `有${bindingCount}台待绑定设备` }}
      </div>
      <div class="home-product-binding-btn" @click="bindingClick">去绑定</div>
    </div>
    <div class="home-product-content" :class="{ 'min-height-list': isDown }">
      <div
        class="product-item"
        v-for="item in productList"
        :key="item.deviceId"
        @click="onClick(item)"
      >
        <img
          class="product-item-img"
          :src="
            item.product?.smallIcon ? item.product.smallIcon : productDefault
          "
          alt=""
        />
        <div class="product-item-name">{{ item.nickname }}</div>
      </div>
    </div>
    <Collapsebtn
      @toggleClick="isDown = !isDown"
      v-if="productList?.length > maxHideColBtnNum"
      :isDown="isDown"
    />
  </div>
</template>
<script setup>
import { ref, computed, defineProps } from 'vue';
import PromptImg from '@/assets/images/gateway/prompt.png';
import { getTobBeBinding } from '@/api/deviceList.js';
import productDefault from '@/assets/images/gateway/productDefault.png';
import Collapsebtn from './Collapsebtn.vue';
import _global from '@/utils/global';
import { useStore } from '@/hooks/vueApi.js';
import {
  hitachiACUnbindedListPage,
  openDeviceSetting,
} from '@/utils/native/interface';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// import { PRODUCT_EVENT_NAME } from '@/utils/reportLog/utils.js';
import { Toast } from 'vant';
import { parseUrl } from '@/utils/url-tool';
import { CATEGORY_CODE } from '@/constants/commonConstants';

// const { clickEventLog } = getLoggerFunc();

const productCode = _global.data?.query?.productCode;
const onlineStatus = computed(() => store.getters.onlineStatus);
const nickName = computed(() => store.state?.deviceInfo?.detail?.nickname);
const store = useStore();

const BINDING_TYPE = {
  PRODUCT_CODE: [
    'plc',
    'plc_4g',
    'cat1_plc',
  ],
};
defineProps({
  productList: {
    type: Array,
    default: () => [],
  },
  maxHideColBtnNum: {
    type: Number,
    default: 4,
  },
});
const Url = parseUrl(window.location.href);
// 跳转到智控页
const ToDetailPage = (item) => {
  // 从哪个地方进入，1表示从设备页进入，0表示从首页进入
  const newUrl = `${Url.purePath}?deviceId=${item.deviceId}&categoryCode=${item.categoryCode}&productCode=${item.product.code}&partnerId=${item.partner.id}&enterCode=1`;
  window.location.href = newUrl;
};
const bindingCount = ref(0);
const LIST = [CATEGORY_CODE.threePhaseCoupler];
const onClick = (item) => {
  // const eventLogParmas = PRODUCT_EVENT_NAME?.[item.categoryCode];
  // eventLogParmas && clickEventLog(eventLogParmas);
  // 手动跳转列表
  if (LIST.includes(item.categoryCode)) {
    ToDetailPage(item);
  } else {
    // 跳转相关智控页面，
    openDeviceSetting({ deviceId: item.deviceId });
  }
};
// 获取待绑定列表数据
const getTobBeBindingData = async () => {
  const res = await getTobBeBinding();
  if (
    res.data?.payload?.status === 'SUCCESS' &&
    res.data.payload?.devices?.length > 0
  ) {
    bindingCount.value = res.data.payload?.devices[0]?.subDevices?.length || 0;
  } else {
    bindingCount.value = 0;
  }
};
getTobBeBindingData();
// 是否显示去绑定
const isShowBinding = computed(
  () => {
    return bindingCount.value > 0 &&
    store.getters.additional?.versionModbusProtocol >= 10 &&
    BINDING_TYPE.PRODUCT_CODE.includes(productCode);
  },
);
const isDown = ref(true);
const bindingClick = () => {
  if (onlineStatus.value) {
    const { deviceId, detail } = _global.data?.deviceInfo;
    // 跳转集控器待绑定列表页
    const params = {
      imei: deviceId,
      categoryCode: detail?.categoryCode,
      productCode,
      homeId: detail?.homeId,
      deviceId,
    };
    hitachiACUnbindedListPage(params);
  } else {
    Toast(`${nickName.value}已离线`);
  }
};
</script>
<style scoped lang="less">
.home-product {
  font-family: @PingFangSC-Medium;
  padding-top: 10px;

  &-top {
    font-size: 15px;
    color: #333333;
    font-weight: 500;
    line-height: 21px;
    margin-bottom: 10px;
    padding: 0 6px;
    display: flex;
  }

  &-number {
    font-size: 13px;
    color: #666666;
    line-height: 23px;
    text-align: right;
    font-weight: 400;
    margin-left: auto;
  }

  &-binding {
    background: #ffffff;
    height: 40px;
    display: flex;
    align-items: center;
    border-radius: 12px;
    padding: 0 16px 0 12px;
    font-size: 13px;
    margin-bottom: 12px;

    &-icon {
      width: 16px;
      height: 16px;
      margin-right: 7px;
    }

    &-title {
      color: #1a1a1a;
      font-weight: 400;
    }

    &-btn {
      color: #13bdc0;
      font-weight: 500;
      margin-left: auto;
    }
  }

  .min-height-list {
    max-height: 254px;
    overflow: hidden;
  }

  &-content {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .product-item {
      background: #ffffff;
      width: 167px;
      height: 115px;
      display: flex;
      flex-direction: column;
      align-items: center;
      border-radius: 12px;
      justify-content: center;
      margin-bottom: 12px;

      &-img {
        display: block;
        width: 60px;
        height: 60px;
        margin-bottom: 7px;
      }

      &-name {
        font-size: 14px;
        letter-spacing: 0;
        font-weight: 400;
        color: #666666;
        font-family: @PingFangSC-Regular;
      }
    }
  }
}
</style>
