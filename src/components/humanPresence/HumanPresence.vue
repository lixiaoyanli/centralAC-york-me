<template>
  <div class="human-presence-functions-column" :style="opacityStyle">
    <FunctionDescription title="人感功能" :titles="columnInfoTitles" :show-tip="false" />
    <!-- 人感管家 -->
    <JHKBaseCard
      v-if="switchStatusSupported"
      class="function-mode-item full-width"
      :baseCardInfo="senseInfo"
      brandTheme="york"
    >
      <template #right>
        <JHKSwitch v-model="switchStatusBoolean" @change="changeSenseSwitch" size="large" brandTheme="york" />
      </template>
    </JHKBaseCard>
    <!-- 风向跟随 - 两列布局 -->
    <div v-if="windFollowSupported" class="wind-follow-row">
      <JHKBaseCard
        v-for="item in windFollowList"
        :key="item.code"
        class="function-mode-item half-width"
        :baseCardInfo="item.cardInfo"
        brandTheme="york"
      >
        <template #right>
          <JHKSwitch v-model="item.isActive" @change="() => clickItem(item)" size="large" brandTheme="york" />
        </template>
      </JHKBaseCard>
    </div>
    <HumanPresenceConfirmPopup
      :showPopUp="showSenseConfirmPopup"
      @onConfirm="onConfirmOpenSense"
      @onCancel="onCancelOpenSense"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from '@/hooks/vueApi';
// import { REPORT_LOG_CLICK_EVENT } from '@/utils/reportLog/utils.js';
// import getLoggerFunc from '@/utils/reportLog/reportLog.js';
import { JHKBaseCard, JHKSwitch } from '@/components/jhkui';
import FunctionDescription from '@/components/FunctionDescription.vue';
import { STATE_CODE, FUNCTION_CODE } from '@/constants/functionCode';
import { keyBy as $LoKeyBy } from 'lodash-es';
import HumanPresenceConfirmPopup from './HumanPresenceConfirmPopup.vue';
import {
  useGetFunctionViewDetail,
  checkPowerOff,
  checkOnlineOff,
  checkDefault,
} from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
// import { LOG_KEY_OPEN, LOG_KEY_CLOSE } from '@/constants/humanPresence';

// 风吹人/风避人新旧协议命名互备（tile subFunction -> 枚举 code）
const SUB_FUNCTION_ALIAS = {
  WindBlowPerson: 'WindFollowPerson',
  WindAvoidPerson: 'WindEludePerson',
  WindFollowPerson: 'WindBlowPerson',
  WindEludePerson: 'WindAvoidPerson',
};

const props = defineProps({
  columnInfo: {
    type: Object,
    default: () => {
      return {};
    },
  },
});

// const { clickEventLog } = getLoggerFunc();
const columnInfoTitles = props.columnInfo.tiles;

const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});
const onlineStatus = computed(() => {
  return store.getters.onlineStatus;
});

// 智慧空气/人感管家 tile 识别：兼容三种协议
// 1. modelFunction 为 SenseSwitch（新协议独立开关）
// 2. modelCombFunction 中包含 SenseSwitch（拆分协议）
// 3. modelFunction 为 WindBlowHum 或 WindShelterHum（最新协议独立功能）
const isSmartAirTile = (item) =>
  item?.actionInfo?.modelFunction === FUNCTION_CODE.SENSESWITCH ||
  item?.actionInfo?.modelCombFunction?.[0]?.subFunction === STATE_CODE.SENSESWITCH;

// 判断是否为独立功能码（WindBlowHum / WindShelterHum）
const isIndependentFunctionTile = (item) =>
  item?.actionInfo?.modelFunction === FUNCTION_CODE.WINDBLOWHUM ||
  item?.actionInfo?.modelFunction === FUNCTION_CODE.WINDSHELTERHUM;

// 人感
const senseInfo = computed(() => {
  const info = props.columnInfo.tiles.filter(isSmartAirTile)[0];
  return {
    title: info?.showInfo?.title || '',
    bottomDesc: info?.showInfo?.briefIntro || '根据人体状态及位置，自动调节空调运行模式、运行温度、风向等功能',
  };
});

// 风向跟随卡片列表数据
const windFollowList = computed(() => {
  return functionList.value.map((item) => {
    // 优先使用线上配置的 briefIntro，否则根据 subFunction 或 modelFunction 兜底
    let bottomDesc = item?.showInfo?.briefIntro || '';
    if (!bottomDesc) {
      const subFunction = item?.actionInfo?.modelCombFunction?.[0]?.subFunction;
      const modelFunction = item?.actionInfo?.modelFunction;

      if (
        subFunction === 'WindFollowPerson' ||
        subFunction === 'WindBlowPerson' ||
        modelFunction === FUNCTION_CODE.WINDBLOWHUM
      ) {
        bottomDesc = '风向智能跟随人';
      } else if (
        subFunction === 'WindEludePerson' ||
        subFunction === 'WindAvoidPerson' ||
        modelFunction === FUNCTION_CODE.WINDSHELTERHUM
      ) {
        bottomDesc = '风向智能避开人';
      } else if (subFunction === 'NobodyEnergySaving') {
        bottomDesc = '无人自动进入节能运行';
      }
    }

    return {
      ...item,
      cardInfo: {
        title: item.name,
        bottomDesc: bottomDesc,
      },
      isActive: item.isActive,
    };
  });
});

const {
  status: switchStatus,
  actionsSupported: switchStatusSupported,
  changeStatusThro: senseSwitchThro,
} = useGetFunctionViewDetail(STATE_CODE.SENSESWITCH, FUNCTION_CODE.SENSESWITCH);

// 风吹人/风避人拆分协议：独立 HumanSenseSwitch 功能（0-无 1-风吹人 2-风避人）
const {
  status: humanSenseStatus,
  options: humanSenseOptions,
  changeStatusThro: humanSenseSwitchThro,
} = useGetFunctionViewDetail(STATE_CODE.HUMANSENSESWITCH, FUNCTION_CODE.HUMANSENSESWITCH);

// 风吹人/风避人最新协议：独立 WindBlowHum 和 WindShelterHum 功能
const { status: windBlowHumStatus, changeStatusThro: windBlowHumThro } = useGetFunctionViewDetail(
  STATE_CODE.WINDBLOWHUM,
  FUNCTION_CODE.WINDBLOWHUM,
);

const { status: windShelterHumStatus, changeStatusThro: windShelterHumThro } = useGetFunctionViewDetail(
  STATE_CODE.WINDSHELTERHUM,
  FUNCTION_CODE.WINDSHELTERHUM,
);

const switchStatusBoolean = computed(() => {
  return switchStatus?.value === '1' && powerOnOff.value && onlineStatus.value;
});

const showSenseConfirmPopup = ref(false);

const changeSenseSwitch = () => {
  if (checkOnlineOff() || checkDefault() || checkPowerOff()) {
    return;
  }
  if (switchStatus?.value === '1') {
    // clickEventLog(
    //   REPORT_LOG_CLICK_EVENT[LOG_KEY_CLOSE[STATE_CODE.SENSESWITCH]],
    // );
    senseSwitchThro('0');
  } else {
    // clickEventLog(REPORT_LOG_CLICK_EVENT[LOG_KEY_OPEN[STATE_CODE.SENSESWITCH]]);
    showSenseConfirmPopup.value = true;
  }
};

const onConfirmOpenSense = () => {
  showSenseConfirmPopup.value = false;
  senseSwitchThro('1');
};

const onCancelOpenSense = () => {
  showSenseConfirmPopup.value = false;
};

// 风向跟随（旧协议独立功能 WindFollow，拆分协议为 HumanSenseSwitch）
const {
  status: windFollow,
  options: modeOptions,
  changeStatusThro: windFollowThro,
} = useGetFunctionViewDetail(STATE_CODE.WINDFOLLOW, FUNCTION_CODE.WINDFOLLOW);

// 枚举来源对应的状态与下发函数：humanSense-拆分协议 wind-旧协议
const senseSourceStatus = { humanSense: humanSenseStatus, wind: windFollow };
const senseSourceThro = { humanSense: humanSenseSwitchThro, wind: windFollowThro };

const clickItem = (ele) => {
  if (checkOnlineOff() || checkDefault() || checkPowerOff()) {
    return;
  }

  // 统一处理所有功能：独立功能码（WindBlowHum / WindShelterHum）和 modelCombFunction 配置
  const senseSourceThroMap = {
    ...senseSourceThro,
    windBlowHum: windBlowHumThro,
    windShelterHum: windShelterHumThro,
  };

  const changeThro = senseSourceThroMap[ele?.source];
  if (ele?.isActive) {
    // 关闭功能
    changeThro?.('0');
    // clickEventLog(REPORT_LOG_CLICK_EVENT[LOG_KEY_CLOSE[ele?.code]]);
    return;
  }

  // 开启功能
  // 独立功能码切换 0/1，modelCombFunction 使用枚举值
  const nextValue = ele?.source === 'windBlowHum' || ele?.source === 'windShelterHum' ? '1' : ele?.value;
  changeThro?.(nextValue);
  // clickEventLog(REPORT_LOG_CLICK_EVENT[LOG_KEY_OPEN[ele?.code]]);
};

// 枚举池：拆分协议取 HumanSenseSwitch 枚举，旧协议取 WindFollow 枚举（均排除关闭态）
const humanSenseOptionsInfo = computed(() =>
  $LoKeyBy(
    (humanSenseOptions?.value || []).filter((item) => item.value !== '0'),
    'code',
  ),
);
const windOptionsInfo = computed(() =>
  $LoKeyBy(
    (modeOptions?.value || []).filter((item) => item.value !== '0'),
    'code',
  ),
);

// 按 tile subFunction 匹配枚举项，兼容新旧命名；拆分协议（HumanSenseSwitch）优先
const getOptionInfo = (subFunction) => {
  const codes = [subFunction, SUB_FUNCTION_ALIAS[subFunction]].filter(Boolean);
  for (const code of codes) {
    const info = humanSenseOptionsInfo.value?.[code];
    if (info) {
      return { info, source: 'humanSense' };
    }
  }
  for (const code of codes) {
    const info = windOptionsInfo.value?.[code];
    if (info) {
      return { info, source: 'wind' };
    }
  }
  return null;
};

const functionList = computed(() => {
  // 独立功能码映射配置
  const independentFunctionMap = {
    [FUNCTION_CODE.WINDBLOWHUM]: {
      source: 'windBlowHum',
      getStatus: () => windBlowHumStatus?.value,
    },
    [FUNCTION_CODE.WINDSHELTERHUM]: {
      source: 'windShelterHum',
      getStatus: () => windShelterHumStatus?.value,
    },
  };

  return columnInfoTitles
    .filter(
      (item) => !isSmartAirTile(item) && (isIndependentFunctionTile(item) || item?.actionInfo?.modelCombFunction?.[0]),
    )
    ?.map((item) => {
      const modelFunction = item?.actionInfo?.modelFunction;

      // 处理独立功能码（WindBlowHum / WindShelterHum）
      const independentConfig = independentFunctionMap[modelFunction];
      if (independentConfig) {
        return {
          ...item,
          source: independentConfig.source,
          name: item.showInfo?.title,
          isActive: independentConfig.getStatus() === '1' && powerOnOff.value && onlineStatus.value,
          icon: item?.showInfo?.defaultPicUrl,
          iconActive: item?.showInfo?.highLightPicUrl,
        };
      }

      // 处理 modelCombFunction 配置（SenseSwitch / WindFollow 协议）
      const { info, source } = getOptionInfo(item?.actionInfo?.modelCombFunction?.[0]?.subFunction) || {};
      if (!info) {
        return null;
      }
      return {
        ...item,
        ...info,
        source,
        name: item.showInfo?.title,
        isActive: +(senseSourceStatus[source]?.value ?? -1) === +info?.value && powerOnOff.value && onlineStatus.value,
        icon: item?.showInfo?.defaultPicUrl,
        iconActive: item?.showInfo?.highLightPicUrl,
      };
    })
    .filter((_) => _);
});

// 是否展示风向跟随卡片：以能否匹配到枚举项为准（兼容新旧协议）
const windFollowSupported = computed(() => functionList.value.length > 0);

const store = useStore();
const opacityStyle = computed(() => {
  return store.getters.opacityStyle;
});
</script>

<style lang="less" scoped>
.human-presence-functions-column {
  margin: 0 16px;
  padding: 0 0 10px;
}

.function-mode-item {
  background: rgba(82, 89, 104, 0.18);
  border-radius: 12px;
  border: 0.5px solid;
}

// 完整宽度的卡片（智慧人感）
.full-width {
  margin-bottom: 10px;
}

// 风向跟随两列布局（超过两张时自动换行，如风吹人/风避人/无人节能）
.wind-follow-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin: 0 -5px;
}

// 半宽度的卡片（风吹人、风避人）
// 说明：卡片自带 padding（content-box），需 border-box 让 calc(50%-10px) 为实际外宽，否则换行后单卡占满一行
.half-width {
  width: calc(50% - 10px);
  box-sizing: border-box;
  margin: 0 5px 10px 5px;
}
</style>
