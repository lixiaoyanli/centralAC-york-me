<template>
  <JHKBaseCard :baseCardInfo="textInfo" brandTheme="york" multiple>
    <template #right>
      <JHKSwitch v-model="switchValue" @change="switchClick" size="large" brandTheme="york" />
    </template>
  </JHKBaseCard>
</template>
<script setup>
import { computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { JHKBaseCard, JHKSwitch } from '@/components/jhkui';

// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// const { clickEventLog } = getLoggerFunc();

const props = defineProps({
  bottomDesc: {
    type: String,
    default: '打开后，将开启控制器的声音反馈',
  },
});
const textInfo = {
  title: '触控音',
  bottomDesc: props.bottomDesc,
};

// 开关
const { status: switchStatus, changeStatusThro: switchChangeStatusThro } = useGetFunctionViewDetail(
  STATE_CODE.TOUCHSOUNDSWITCH,
  FUNCTION_CODE.TOUCHSOUNDSWITCH,
);

// 计算开关的布尔值
const switchValue = computed(() => {
  return !!Number(switchStatus?.value);
});

const switchClick = () => {
  const value = switchStatus?.value === '1' ? '0' : '1';
  switchChangeStatusThro(value);
  // clickEventLog(REPORT_LOG_CLICK_EVENT.CKY);
};
</script>
