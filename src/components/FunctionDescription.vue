<template>
  <div>
    <div class="function-description">
      <div class="title font-bold">{{ title }}</div>
      <slot name="titleCenter" />
      <img class="model-tip" :src="modelTip" @click="onClick" alt="" v-if="showTip && functionsListInfo.length" />
      <div class="sort-text" @click="onSortClick" v-if="showSortIcon">
        {{ sortText }}
        <img class="arrow-icon" :src="arrowIcon" alt="" />
      </div>
    </div>
  </div>
</template>
<script setup>
import modelTip from '@/assets/images/model-tip.svg';
import arrowIcon from '@/assets/images/common/arrow.png';
import { defineProps, computed } from 'vue';
import { useStore } from '@/hooks/vueApi';
import { JHKDialogCmd } from '@/components/jhkui';
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  titles: {
    type: Array,
    default: () => [],
  },
  showTip: {
    type: Boolean,
    default: true,
  },
  showSortIcon: {
    type: Boolean,
    default: false,
  },
  sortText: {
    type: String,
    default: '',
  },
});
const functionsListInfo = computed(() => {
  return (
    props?.titles.filter((item) => {
      return item.showInfo?.briefIntro?.trim();
    }) || []
  );
});
const dialogContentList = computed(() => {
  const list = [];
  functionsListInfo.value.forEach((item) => {
    list.push({
      icon: item.showInfo.defaultPicUrl,
      label: item.showInfo.title,
      desc: item.showInfo.briefIntro,
    });
  });
  return list;
});
const $store = useStore();
const onClick = () => {
  if ($store.getters.onlineStatus && !$store.getters.defaultStatus) {
    JHKDialogCmd.confirm({
      title: props.title,
      dialogContentList: dialogContentList.value,
      showCancelButton: false,
      confirmButtonText: '我知道了',
      brandTheme: 'york',
      className: 'mode-tip-dialog',
    });
  }
};
const emit = defineEmits(['sort-click']);
const onSortClick = () => {
  emit('sort-click');
};
</script>
<style scoped lang="less">
.function-description {
  display: flex;
  align-items: center;
  margin: 11px 0 12px 0;
  .title {
    display: block;
    height: 21px;
    line-height: 21px;
    margin-left: 7px;
    font-size: 15px;
    font-family: PingFangSC-Medium, Helvetica, Arial, Verdana, Tahoma, sans-serif;
    color: #ffffff;
    font-weight: 500;
  }
}
.model-tip {
  width: 18px;
  height: 18px;
  margin-left: 3px;
  object-fit: contain;
}
.sort-text {
  display: flex;
  align-items: center;
  margin-left: auto;
  margin-right: 7px;
  font-size: 13px;
  line-height: 16px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: color 0.3s ease;
  .arrow-icon {
    width: 16px;
    object-fit: contain;
  }

  &:hover {
    color: rgba(255, 255, 255, 0.9);
  }
}
</style>
