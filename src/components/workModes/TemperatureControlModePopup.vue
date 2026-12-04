<template>
  <div class="temperature-control-mode-popup">
    <JHKPopup
      :showPopUp="showPopUp"
      :title="title"
      @onCancel="onCancel"
      :message="message"
      getContainer=".temperature-control-mode-popup"
      @onConfirm="onConfirm"
    >
      <template #middle-content>
        <!-- <div class="message">当前场景模式不支持，请重新选择。</div> -->
        <div>
          <JHKBaseCard
            v-for="item in options"
            :key="item.value"
            :baseCardInfo="item"
            @click-item="onSelect"
            multiple
            :class="{
              'disabled-selected-item':
                !isUnderfloorHeating && +item.value === +TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl,
            }"
          >
            <template #right>
              <div class="selected-img">
                <img src="@/assets/images/scene/isSelected.png" alt="" v-show="+item.value === +selectedValue" />
              </div>
            </template>
            <template #bottom>
              <div class="bottom-desc">
                {{ item.bottomDesc }}
                <span
                  v-if="item?.keynoteText"
                  :class="{
                    'keynote-text': !isDisabledRoomTemperatureControl,
                  }"
                >
                  {{ item.keynoteText }}
                </span>
              </div>
            </template>
          </JHKBaseCard>
        </div>
      </template>
    </JHKPopup>
  </div>
</template>
<script setup>
import { JHKPopup, JHKBaseCard, JHKToast } from '@/components/jhkui';
import { ref, watch, computed } from 'vue';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { TEMPERATURECONTROLMODE_TYPE, SCENE_SETTING_OPTIONS } from '@/constants/constants.js';
import { useStore } from '@/hooks/vueApi';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
// const { clickEventLog } = getLoggerFunc();

const props = defineProps({
  showPopUp: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '场景模式',
  },
  message: {
    type: String,
    default: '',
  },
  isDisabledRoomTemperatureControl: {
    type: Boolean,
    default: false,
  },
  temperatureControlMode: {
    type: String,
    default: '1',
  },
});

// const LOG_LIST_TYPE = {
//   [TEMPERATURECONTROLMODE_TYPE.waterTemperatureControl]: 'swkz',
//   [TEMPERATURECONTROLMODE_TYPE.intelligentControl]: 'znkz',
//   [TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl]: 'swkz1',
// };
const store = useStore();
// const options = SCENE_SETTING_OPTIONS;
const { changeStatusThro, options: tempModeOptions } = useGetFunctionViewDetail(
  STATE_CODE.TEMPERATURECONTROLMODE,
  FUNCTION_CODE.TEMPERATURECONTROLMODE,
);
const options = computed(() => {
  const values = tempModeOptions?.value?.map((item) => +item.value) || [];
  return SCENE_SETTING_OPTIONS?.filter((item) => values.includes(+item?.value));
});
const isUnderfloorHeating = computed(() => {
  // 室温控制下切换模式，室温控制不可选
  if (props.isDisabledRoomTemperatureControl) {
    return false;
  }
  return +store.state?.deviceStatus?.workMode === 3;
});
const selectedValue = ref('1');
watch(
  () => props.showPopUp,
  (val) => {
    if (val && +props.temperatureControlMode) {
      selectedValue.value = props.temperatureControlMode;
    }
  },
);
const onSelect = (item) => {
  if (+item.value === +TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl && !isUnderfloorHeating.value) {
    JHKToast({ brandTheme: 'york', message: '室温控制仅支持地暖模式下使用' });
    return;
  }
  selectedValue.value = item.value;
};

const emit = defineEmits(['onCancel', 'onConfirm']);
const onCancel = () => {
  emit('onCancel');
};
const onConfirm = () => {
  emit('onConfirm', selectedValue.value);
  // clickEventLog(REPORT_LOG_CLICK_EVENT[LOG_LIST_TYPE[selectedValue.value]]);
  changeStatusThro && changeStatusThro(selectedValue.value);
  onCancel();
};

watch(
  () => store.getters.onlineStatus,
  (val) => {
    if (!val) {
      onCancel();
    }
  },
  {
    immediate: true,
  },
);
</script>
<style lang="less" scoped>
/deep/.popup-describe {
  color: #ff3141;
}
.selected-img {
  width: 20px;
  height: 20px;

  img {
    width: 100%;
  }
}

.disabled-selected-item {
  opacity: 0.6;
}

.keynote-text {
  color: #ff3141;
}
</style>
