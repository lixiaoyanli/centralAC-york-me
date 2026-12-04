<template>
  <div class="mainIn">
    <GateWay
      v-if="isACCentralizedController"
      :categoryCode="categoryCode"
    />
    <Aircondition
      v-else
      :categoryCode="categoryCode"
      :enterCode="enterCode"
    />
  </div>
</template>

<script setup>
import Aircondition from '@/pages/aircondition/Aircondition.vue';
import GateWay from '@/pages/gateway/GateWay.vue';
import { computed } from 'vue';
import _global from '@/utils/global';
import getLoggerFunc from '@/utils/reportLog/reportLog.js';
const { pageViewLog } = getLoggerFunc();
import { CATEGORY_CODE } from '@/constants/commonConstants.js';

const categoryCode = _global.data?.query?.categoryCode;
const enterCode = _global.data?.query?.enterCode;
// 判断categoryCode区分设备和智控页
const isACCentralizedController = computed(() => {
  return categoryCode === CATEGORY_CODE.gateway_ACCentralizedController;
});

if (isACCentralizedController?.value) {
  pageViewLog({ curpagename: '空调机组设备管理页' });
} else {
  pageViewLog({ curpagename: '空调智控首页' });
}
</script>

<style lang="less" scoped>
.mainIn {
  background: transparent;
  height: 100%;
  width: 100%;
  overflow: hidden;
}
</style>
