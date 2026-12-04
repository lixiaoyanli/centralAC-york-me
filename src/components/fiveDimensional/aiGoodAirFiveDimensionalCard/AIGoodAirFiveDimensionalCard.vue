<template>
  <div
    class="five-dimensional-card-container"
    :class="{
      'card-select': selected,
      android: isAndroid,
      ios: isIOS,
    }"
    @click="clickCard(index)"
  >
    <div class="card-state">
      <div v-if="showImg" class="img-content">
        <img :src="imgUrl" class="img" alt="" />
      </div>
      <div v-else-if="showText" class="card-text2 font-bold ping-fang-sc">
        <span class="card-img-text">
          {{ showText }}
        </span>
      </div>
      <div class="card-text" v-else>
        <div class="state-integer state-integer-100" v-if="integer === '100'">
          {{ integer }}
        </div>
        <div class="state-integer" v-else-if="integer">
          {{ integer }}
        </div>
        <div class="state-decimal" v-if="decimal">
          {{ decimal }}
        </div>
        <div class="suffix">
          {{ tileInfo?.currentStatus?.statusInfo?.value?.unit }}
        </div>
      </div>
    </div>
    <div class="card-name">
      <span class="card-name-text">{{ title }}</span>
      <div class="arrow">
        <img alt="" :src="arrowIcon" />
      </div>
    </div>
    <!-- 获取统一数据 -->
    <div class="hide-card-get-info" v-show="false">
      <FiveDimensionalCard :tileInfo="tileInfo" :selected="selected" ref="cardRef" />
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import native from '@aiot-jhk/native';
import FiveDimensionalCard from '@/components/fiveDimensional/FiveDimensionalCard.vue';
import { remoteImageRef } from '@/hooks/use-remote-images';

const { isIOS } = native;
const isAndroid = !isIOS;

const props = defineProps({
  tileInfo: {
    type: Object,
  },
  selected: {
    type: Boolean,
    default: true,
  },
  // 直接显示ai img
  showAi: {
    type: Boolean,
    default: false,
  },
  index: {
    type: Number,
    default: 0,
  },
});

const arrowIcon = remoteImageRef('/central-aircondition/images/aiGoodAir/arrow.png');
const emit = defineEmits(['clickEvent']);
const modelFunction = props?.tileInfo?.actionInfo?.modelFunction || '';

const cardRef = ref(null);
const showText = computed(() => {
  return cardRef.value?.showText;
});
const decimal = computed(() => {
  return cardRef.value?.decimal;
});
const integer = computed(() => {
  return cardRef.value?.integer;
});
const title = computed(() => {
  return cardRef.value?.title;
});
const showImg = computed(() => {
  return cardRef.value?.showImg;
});
const imgUrl = computed(() => {
  return cardRef.value?.imgUrl;
});
const isNotShowTop = computed(() => {
  return cardRef.value?.isNotShowTop;
});
const isAiPopupSwitch = computed(() => {
  return cardRef.value?.isAiPopupSwitch;
});
const exposeInfo = computed(() => {
  const statusInfoMin = props?.tileInfo?.currentStatus?.statusInfo?.value?.min;
  const integerValue = +integer.value ? integer.value : statusInfoMin;
  return {
    [modelFunction]: {
      functionCode: modelFunction,
      text: showText.value,
      integer: integerValue,
      decimal: decimal.value,
      unit: props?.tileInfo?.currentStatus?.statusInfo?.value?.unit,
      imgUrl: imgUrl.value,
      isNotShowTop: isNotShowTop?.value,
      isAiPopupSwitch: isAiPopupSwitch.value,
    },
  };
});
const clickCard = (index) => {
  emit('clickEvent', index, {
    ...(props.tileInfo || {}),
    title: title.value,
    modelFunction,
  });
};
defineExpose({
  exposeInfo,
});
</script>
<style lang="less" scoped>
.five-dimensional-card-container {
  width: 70px;
  height: 74px;
  margin: 0;
  border-radius: 11px;
  color: rgba(255, 255, 255, 1);

  .card-state {
    margin-top: 3px;
    text-align: center;
    position: relative;
    display: flex;
    justify-content: center;

    img {
      width: 24px;
      height: 24px;
      opacity: 1;
      display: block;
    }

    .card-text {
      height: 24px;
      display: flex;
      justify-content: center;
      align-items: baseline;
      font-family: @Oswald-Regular;

      .state-integer {
        font-size: 23px;
        font-weight: 400;
        width: 26px;
        text-align: right;
        height: 24px;
        line-height: 24px;
      }

      .state-integer-100 {
        width: 36px;
      }

      .state-decimal {
        font-size: 23px;
        width: auto;
        text-align: left;
      }

      .suffix {
        font-size: 12px;
        font-weight: 400;
        width: 10px;
        text-align: left;
        color: rgba(255, 255, 255, 0.8);
        margin-left: 2px;
      }
    }

    .card-text2 {
      height: 24px;
      line-height: 24px;
      font-size: 18px;
      letter-spacing: 0;
      text-align: center;
    }
  }

  .card-name {
    margin-top: 10px;
    height: 18.5px;
    line-height: 18.5px;
    font-size: 13px;
    text-align: center;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;

    &-text {
      margin-left: 8px;
    }

    .arrow {
      display: inline-block;
      vertical-align: middle;
      overflow: visible;
      height: 14px;
      width: 14px;

      img {
        width: 100%;
        height: 100%;
        display: block;
        margin-top: -0.3px;
      }
    }
  }
}

.card-img-text,
.card-text2,
.state-integer-100,
.state-integer,
.state-decimal,
.img-content {
  position: relative;
}

.img-content {
  width: 24px;
  height: 24px;
  position: relative;

  .ai-img {
    position: absolute;
    top: -3px;
    right: -15px;
  }
}

.active-icon {
  width: 24px;
  height: 24px;
  display: block;
}
</style>
