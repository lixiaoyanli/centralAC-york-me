<template>
  <JHKBaseCard @click-item="onClick" :baseCardInfo="baseCardInfo" :multiple="multiple" />
</template>
<script setup>
import { JHKBaseCard } from '@/components/jhkui';
import { defineEmits } from 'vue';
import { addShortcut } from '@/utils/native/interface';

const INFO_DEFAULT = {
  deviceName: '', // 必传，设备名称
  deviceId: '', // 必传，设备id
  // 如果是本地图片，先处理
  deviceImageUrl: '', // 必传，设备图片地址
  customerId: '', // 必传，用户Id
  productCode: '', // 必传
  categoryCode: '', // 必传
};
const props = defineProps({
  shortcutInfo: {
    type: Object,
    default: () => ({
      deviceName: '', // 必传，设备名称
      deviceId: '', // 必传，设备id
      deviceImageUrl: '', // 必传，设备图片地址
      customerId: '', // 必传，用户Id
      serialNumber: '', // 非必传
      productCode: '', // 必传
      categoryCode: '', // 必传
    }),
  },
  baseCardInfo: {
    type: Object,
    default: () => ({
      title: '添加桌面快捷方式',
      showRightArrow: true,
    }),
  },
  multiple: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['click-log']);
const onClick = async () => {
  try {
    emit('click-log');
    const isMissingField = Object.keys(INFO_DEFAULT).some((i) => {
      return !props.shortcutInfo?.[i];
    });
    if (isMissingField) {
      console.error('字段缺少');
      return;
    }
    console.log(props.shortcutInfo, '==props.shortcutInfo');
    addShortcut(props.shortcutInfo);
  } catch (e) {
    console.log('接口失败', e);
  }
};
</script>
