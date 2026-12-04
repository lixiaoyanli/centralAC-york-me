<template>
  <div class="base-slider-polar">
    <div
      class="wrapper-range"
      :class="{
        'bg-color-3': windList.length === 3,
        'bg-color-4': windList.length === 4,
        'bg-color-5': windList.length === 5,
      }"
    >
      <input type="range" :min="0" :max="max" v-model="currentIndex" />
    </div>
    <div class="wrapper-text flex-spacebetween-center">
      <div v-for="(item, index) in windList" :key="index" @click="clickName(index)" class="wrapper-text-name">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { findIndex as $LoFindIndex } from 'lodash-es';

const props = defineProps({
  windList: {
    type: Array,
  },
  value: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['updateValue']);
const currentIndex = computed({
  get() {
    const matchIndex = $LoFindIndex(props.windList, { value: props.value });
    return matchIndex !== -1 ? matchIndex : 0;
  },
  set(newV) {
    emit('updateValue', props.windList[newV].value, props.windList[newV].code);
  },
});
const max = computed(() => {
  return props.windList.length ? props.windList.length - 1 : 0;
});
const clickName = (index) => {
  emit('updateValue', props.windList[index].value, props.windList[index].code);
};
</script>
<style lang="less" scoped>
.base-slider-polar {
  width: 317px;
  height: 54px;
  padding: 0 15px;
  background-color: #ffffff;
  .wrapper-range {
    width: 317px;
    /*去掉边框*/
    input[type='range']:focus {
      outline: none;
      border: none;
    }
    /*去除系统默认的滑动条样式，主要针对基于webkit的浏览器*/
    input[type='range'] {
      -webkit-appearance: none;
      background: linear-gradient(90deg, #b2eff0 0%, #b2eff0 33%, #6adde0 33%, #6adde0 66%, #00babf 66%, #00babf 100%);
      width: 100%;
      height: 6px;
      border-radius: 50px;
    }
    /*自定义滑动控件的滑块*/
    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 17px;
      height: 56.7px;
      background: url('@/assets/images/common/slider_bar_2.png') center no-repeat;
      background-size: 100% 30%;
      border: none;
      box-shadow: none;
    }
  }
  .bg-color-3 {
    input[type='range'] {
      background: linear-gradient(90deg, #6adde0 0%, #6adde0 50%, #00babf 50%, #00babf 100%);
    }
  }
  .bg-color-4 {
    input[type='range'] {
      background: linear-gradient(90deg, #b2eff0 0%, #b2eff0 33%, #6adde0 33%, #6adde0 66%, #00babf 66%, #00babf 100%);
    }
  }
  .bg-color-5 {
    input[type='range'] {
      background: linear-gradient(
        90deg,
        #b2eff0 0%,
        #b2eff0 25%,
        #6adde0 25%,
        #6adde0 50%,
        #00babf 50%,
        #00babf 75%,
        #009599 75%,
        #009599 100%
      );
    }
  }
  .wrapper-text {
    margin: 10px 0 18px;
    font-family: @PingFangTC-Regular;
    font-size: 12px;
    color: #666666;
    letter-spacing: 0;
    text-align: center;
    font-weight: 400;
    &-name {
      width: 40px;
    }
  }
}
</style>
