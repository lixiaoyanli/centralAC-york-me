<template>
  <div class="flex-spacearound-center box-switch-container" v-if="!isPopupCard">
    <div v-for="(item, index) in windList" :key="index">
      <div
        class="box-img"
        :class="{
          'box-img-selected': item.active && !disabled,
          'box-img-off': !powerOnOff,
        }"
        @click="selectWind(item.code, item.value)"
      >
        <img :src="FIVE_DIMENSIONAL_IMAGES[`${item?.code}`]" />
      </div>
      <p class="box-name text-ellipsis">{{ item.name }}</p>
    </div>
  </div>
  <div v-else class="popup-card-box-switch">
    <JHKBaseCard
      v-for="item in windList"
      multiple
      :baseCardInfo="{ title: item?.name }"
      :key="item.code"
      @click-item="selectWind(item.code, item.value)"
    >
      <template #right>
        <div class="selected-icon" v-show="item.active">
          <img alt="" src="@/assets/images/scene/isSelected.png" />
        </div>
      </template>
    </JHKBaseCard>
  </div>
</template>
<script setup>
import { FIVE_DIMENSIONAL_IMAGES } from '@/hooks/useFiveDimensional/utils';
import { JHKBaseCard } from '@/components/jhkui';

defineProps({
  windList: {
    type: Array,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  powerOnOff: {
    type: Boolean,
    default: true,
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['selectWind']);
const selectWind = (code, value) => {
  emit('selectWind', code, value);
};
</script>
<style lang="less" scoped>
.box-switch-container {
  height: 90px;
  padding-top: 20px;
  .box-img {
    width: 39px;
    height: 39px;
    background: rgba(0, 0, 0, 0.14);
    border-radius: 50%;
    img {
      margin: 4.5px;
      width: 30px;
      height: 30px;
    }
  }
  .box-img-off {
    background: @icon-background-poweroff;
  }
  .box-img-selected {
    background: #13bdc0;
  }
  .box-name {
    width: 39px;
    font-family: @PingFangSC-Regular;
    font-size: 12px;
    color: #ffffff;
    text-align: center;
    font-weight: 400;
    line-height: 17px;
    margin: 6px 0 0 0;
  }
}

.selected-icon {
  height: 20px;
  width: 20px;

  img {
    display: block;
    width: 100%;
  }
}
</style>
