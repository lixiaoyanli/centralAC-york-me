<!--
  描述：空气盒子首页设置栏目（自动熄屏 / 屏幕亮度 / 勿扰）
  作者：mengxiangtong
  创建时间：2026-10-14
-->
<template>
  <div v-if="hasAnySetting" class="air-box-settings-column" :style="opacityStyle">
    <!-- 卡片显示顺序由接口 tiles 下发顺序驱动 -->
    <template v-for="setting in orderedSettings">
      <!-- 自动息屏时间 -->
      <JHKBaseCard
        v-if="setting === 'screenOff'"
        :key="setting"
        class="air-box-setting-card"
        :baseCardInfo="autoScreenOffCardInfo"
        brandTheme="york"
        @click-item="onOpenAutoScreenOffPicker"
      />

      <!-- 屏幕亮度 -->
      <JHKBaseCard
        v-else-if="setting === 'brightness'"
        :key="setting"
        class="air-box-setting-card"
        :baseCardInfo="brightnessCardInfo"
        brandTheme="york"
        @click-item="onOpenBrightnessPicker"
      />

      <!-- 勿扰模式 -->
      <JHKBaseCard
        v-else-if="setting === 'doNotDisturb'"
        :key="setting"
        class="air-box-setting-card"
        :baseCardInfo="doNotDisturbCardInfo"
        brandTheme="york"
      >
        <template #right>
          <JHKSwitch v-model="isDoNotDisturbOn" size="large" brandTheme="york" @change="onDoNotDisturbChange" />
        </template>
      </JHKBaseCard>
    </template>

    <BasePicker
      :title="autoScreenOffCardInfo.title"
      brandTheme="york"
      :showPicker="showAutoScreenOffPicker"
      :columns="autoScreenOffColumns"
      :defaultIndex="autoScreenOffDefaultIndex"
      @onCancel="showAutoScreenOffPicker = false"
      @onConfirm="onConfirmAutoScreenOff"
    />

    <BasePicker
      :title="brightnessCardInfo.title"
      brandTheme="york"
      :showPicker="showBrightnessPicker"
      :columns="brightnessColumns"
      :defaultIndex="brightnessDefaultIndex"
      @onCancel="showBrightnessPicker = false"
      @onConfirm="onConfirmBrightness"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useStore } from '@/hooks/vueApi.js';
import { JHKBaseCard, JHKSwitch } from '@/components/jhkui';
import BasePicker from '@/pages/timed/BasePicker.vue';
import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_CODE, STATE_CODE } from '@/constants/functionCode';

const store = useStore();

const props = defineProps({
  columnInfo: {
    type: Object,
    default: () => {
      return {};
    },
  },
});

// 判断是否为空气盒子且离线
const isAirBoxOffline = computed(() => {
  const isAirBox = store.getters.isAirBoxDevice;
  const isOnline = store.getters.onlineStatus;
  return isAirBox && !isOnline;
});

// 栏目 tiles（约克小方熄屏勿扰功能栏接口下发）
const columnTiles = computed(() => props.columnInfo?.tiles || []);

/**
 * 描述：按功能编码从栏目 tiles 中查找接口配置
 * 参数：functionCode {string} 功能 code
 * 返回值：{Object|undefined}
 */
const findTileByFunction = (functionCode) => {
  return columnTiles.value.find((item) => item?.actionInfo?.modelFunction === functionCode);
};

// 三个设置项对应的接口 tile 配置
const autoScreenOffTile = computed(() => findTileByFunction(FUNCTION_CODE.SCREEN_OFF_START_TIME));
const brightnessTile = computed(() => findTileByFunction(FUNCTION_CODE.BRIGHTNESS_CONTROL));
const doNotDisturbTile = computed(() => findTileByFunction(FUNCTION_CODE.DO_NOT_DISTURB_MODE));

// 设置项标识与功能编码的映射
const SETTING_KEYS = {
  [FUNCTION_CODE.SCREEN_OFF_START_TIME]: 'screenOff',
  [FUNCTION_CODE.BRIGHTNESS_CONTROL]: 'brightness',
  [FUNCTION_CODE.DO_NOT_DISTURB_MODE]: 'doNotDisturb',
};

// 设置项显示顺序：按接口 tiles 下发顺序排列
const orderedSettings = computed(() => {
  return columnTiles.value.map((tile) => SETTING_KEYS[tile?.actionInfo?.modelFunction]).filter(Boolean);
});

/**
 * 描述：按当前值从选项列表取展示名
 * 参数：options {Array} 功能视图选项；currentValue {string} 当前值
 * 返回值：{string}
 */
const getOptionDisplayName = (options, currentValue) => {
  const list = options || [];
  const matched = list.find((item) => {
    return String(item?.value) === String(currentValue);
  });
  return matched?.name || matched?.stateName || '';
};

/**
 * 描述：按展示名从选项列表取值
 * 参数：options {Array} 功能视图选项；pickedName {string} 选中文案
 * 返回值：{string}
 */
const getOptionValueByName = (options, pickedName) => {
  const list = options || [];
  const matched = list.find((item) => {
    return (item?.name || item?.stateName) === pickedName;
  });
  return matched ? String(matched.value) : '';
};

/** 勿扰模式下发指令位 */
const DO_NOT_DISTURB_COMMAND_ATTR = 'doNotDisturbMode';

/**
 * 描述：下发状态变更并吞掉异常，避免未处理 Promise
 * 参数：changeFn {Function} 变更方法；value {string} 目标值；attributeCodeOther {string} 可选指令位
 * 返回值：{Promise<void>}
 */
const applyStatusChange = async (changeFn, value, attributeCodeOther) => {
  if (typeof changeFn !== 'function') {
    return;
  }
  try {
    await changeFn(value, attributeCodeOther);
  } catch (error) {
    console.error('[AirBoxSettingsColumn] 状态下发失败:', error);
  }
};

const opacityStyle = computed(() => {
  return store.getters.opacityStyle || {};
});

const hasAutoScreenOff = computed(() => !!autoScreenOffTile.value);

const hasBrightness = computed(() => !!brightnessTile.value);

const hasDoNotDisturb = computed(() => !!doNotDisturbTile.value);

const hasAnySetting = computed(() => {
  return hasAutoScreenOff.value || hasBrightness.value || hasDoNotDisturb.value;
});

// —— 自动熄屏时间 ——
const {
  status: screenOffStatus,
  options: screenOffOptions,
  changeStatusThro: changeScreenOffStatus,
} = useGetFunctionViewDetail(STATE_CODE.SCREEN_OFF_START_TIME, FUNCTION_CODE.SCREEN_OFF_START_TIME);

const showAutoScreenOffPicker = ref(false);

const autoScreenOffColumns = computed(() => {
  const list = screenOffOptions?.value || [];
  return list.map((item) => {
    return item?.name || item?.stateName || '';
  });
});

const autoScreenOffDefaultIndex = computed(() => {
  const list = screenOffOptions?.value || [];
  const current = String(screenOffStatus?.value ?? '');
  const index = list.findIndex((item) => {
    return String(item?.value) === current;
  });
  return index >= 0 ? index : 0;
});

const autoScreenOffCardInfo = computed(() => {
  return {
    title: autoScreenOffTile.value?.showInfo?.title,
    bottomDesc: autoScreenOffTile.value?.showInfo?.briefIntro,
    rightInfo: getOptionDisplayName(screenOffOptions?.value, screenOffStatus?.value),
    showRightArrow: true,
  };
});

/**
 * 描述：打开自动熄屏时间选择器
 * 参数：无
 * 返回值：无
 */
const onOpenAutoScreenOffPicker = () => {
  // 空气盒子离线时禁止点击
  if (isAirBoxOffline.value) {
    return;
  }
  if (!hasAutoScreenOff.value) {
    return;
  }
  showAutoScreenOffPicker.value = true;
};

/**
 * 描述：确认自动熄屏时间
 * 参数：pickedName {string} 选中项文案
 * 返回值：{Promise<void>}
 */
const onConfirmAutoScreenOff = async (pickedName) => {
  showAutoScreenOffPicker.value = false;
  const nextValue = getOptionValueByName(screenOffOptions?.value, pickedName);
  if (nextValue === '') {
    return;
  }
  await applyStatusChange(changeScreenOffStatus, nextValue);
};

// —— 屏幕亮度 ——
const {
  status: brightnessStatus,
  options: brightnessOptions,
  changeStatusThro: changeBrightnessStatus,
} = useGetFunctionViewDetail(STATE_CODE.BRIGHTNESS_CONTROL, FUNCTION_CODE.BRIGHTNESS_CONTROL);

const showBrightnessPicker = ref(false);

const brightnessColumns = computed(() => {
  const list = brightnessOptions?.value || [];
  return list.map((item) => {
    return item?.name || item?.stateName || '';
  });
});

const brightnessDefaultIndex = computed(() => {
  const list = brightnessOptions?.value || [];
  const current = String(brightnessStatus?.value ?? '');
  const index = list.findIndex((item) => {
    return String(item?.value) === current;
  });
  return index >= 0 ? index : 0;
});

const brightnessCardInfo = computed(() => {
  return {
    title: brightnessTile.value?.showInfo?.title,
    bottomDesc: brightnessTile.value?.showInfo?.briefIntro,
    rightInfo: getOptionDisplayName(brightnessOptions?.value, brightnessStatus?.value),
    showRightArrow: true,
  };
});

/**
 * 描述：打开屏幕亮度选择器
 * 参数：无
 * 返回值：无
 */
const onOpenBrightnessPicker = () => {
  // 空气盒子离线时禁止点击
  if (isAirBoxOffline.value) {
    return;
  }
  if (!hasBrightness.value) {
    return;
  }
  showBrightnessPicker.value = true;
};

/**
 * 描述：确认屏幕亮度
 * 参数：pickedName {string} 选中项文案
 * 返回值：{Promise<void>}
 */
const onConfirmBrightness = async (pickedName) => {
  showBrightnessPicker.value = false;
  const nextValue = getOptionValueByName(brightnessOptions?.value, pickedName);
  if (nextValue === '') {
    return;
  }
  await applyStatusChange(changeBrightnessStatus, nextValue);
};

// —— 勿扰模式 ——
const { status: doNotDisturbStatus, changeStatusThro: changeDoNotDisturbStatus } = useGetFunctionViewDetail(
  STATE_CODE.DO_NOT_DISTURB_MODE,
  FUNCTION_CODE.DO_NOT_DISTURB_MODE,
);

const doNotDisturbCardInfo = computed(() => {
  return {
    title: doNotDisturbTile.value?.showInfo?.title,
    bottomDesc: doNotDisturbTile.value?.showInfo?.briefIntro,
  };
});

const isDoNotDisturbOn = computed(() => {
  return !!Number(doNotDisturbStatus?.value);
});

/**
 * 描述：切换勿扰模式
 * 参数：无
 * 返回值：{Promise<void>}
 */
const onDoNotDisturbChange = async () => {
  // 空气盒子离线时禁止操作
  if (isAirBoxOffline.value) {
    return;
  }
  const nextValue = String(doNotDisturbStatus?.value) === '1' ? '0' : '1';
  await applyStatusChange(changeDoNotDisturbStatus, nextValue, DO_NOT_DISTURB_COMMAND_ATTR);
};
</script>

<style lang="less" scoped>
// 卡片样式与 HumanPresence 智慧人感保持一致
.air-box-settings-column {
  // 与上方栏目组件的间距：设计要求 14px
  margin: 14px 16px 0;
  padding: 0 0 10px;
}

// 叠加 .jhk-base-card 及父级选择器提升优先级：覆盖 JHKBaseCard .only-one 默认 20px 圆角，避免描边与圆角错位
.air-box-settings-column .jhk-base-card.air-box-setting-card {
  position: relative;
  background: rgba(82, 89, 104, 0.18);
  border-radius: 12px;
  // 卡片之间的间距：设计要求 12px
  margin-bottom: 12px;

  // 圆角渐变描边：border-image 不支持圆角，改用 ::before + mask 镂空实现
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    padding: 0.5px;
    border-radius: 12px;
    background: linear-gradient(113deg, #c9e8ff26 35%, #c9e8ff00 75%);
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    pointer-events: none;
  }
}
</style>
