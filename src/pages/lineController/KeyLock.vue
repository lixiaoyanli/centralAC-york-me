<template>
  <JHKBaseCard :baseCardInfo="textInfo" brandTheme="york" multiple>
    <template #right>
      <JHKSwitch v-model="switchValue" @change="switchClick" size="large" brandTheme="york" />
    </template>
  </JHKBaseCard>
</template>
<script setup>
import { computed } from 'vue';
import { JHKBaseCard, JHKSwitch } from '@/components/jhkui';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';

// const { clickEventLog } = getLoggerFunc();

const textInfo = {
  title: '童锁',
  bottomDesc: '开启后，将锁定线控器按键，防止误触',
};

// 童锁开关
const { status: switchStatus, changeStatusThro: switchChangeStatusThro } = useGetFunctionViewDetail(
  STATE_CODE.KEYLOCK,
  FUNCTION_CODE.KEYLOCK,
);

// 计算开关的布尔值
const switchValue = computed(() => {
  const val = !!Number(switchStatus?.value);
  return val;
});

const switchClick = () => {
  const value = switchStatus?.value === '1' ? '0' : '1';
  switchChangeStatusThro(value)
    .then(() => {
      console.log('[KeyLock] 命令执行完成，新状态:', switchStatus?.value);
    })
    .catch((err) => {
      console.error('[KeyLock] 命令执行失败:', err);
    });
  // clickEventLog(REPORT_LOG_CLICK_EVENT.BGLD);
};
</script>
