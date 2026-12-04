<template>
  <JHKDialog
    :show="showPopup"
    confirmButtonText="我知道了"
    :show-cancel-button="false"
    :title="title"
    brandTheme="york"
    @confirm="confirm"
  >
    <template #default>
      <div class="content">
        {{ message }}
      </div>
      <div class="tips-dialog" @click="tipsConfirm">
        <div
          :class="[
            'tips-img',
            {
              'tips-img-no-checked': !isSelected,
              'tips-img-checked': isSelected,
            },
          ]"
        />
        <div class="tips-option">
          <span>不再提醒</span>
        </div>
      </div>
    </template>
  </JHKDialog>
</template>
<script setup>
import { ref, watch } from 'vue';
import { JHKDialog } from '@/components/jhkui';
import { setStorage, removeStorage } from '@/utils/handleStorage.js';

const props = defineProps({
  showPopup: {
    type: Boolean,
    default: false,
  },
  message: {
    type: String,
    default: '',
  },
  workMode: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  localStorageKey: {
    type: String,
    default: 'work_mode_tip',
  },
});

const isSelected = ref(false);
watch(
  () => props.showPopup,
  (val) => {
    if (val) {
      isSelected.value = false;
    }
  },
);
const tipsConfirm = () => {
  isSelected.value = !isSelected.value;
  const key = `${props.localStorageKey}${props.workMode}`;
  if (isSelected.value) {
    setStorage(key, key);
    return;
  }
  removeStorage(key);
};

const emit = defineEmits(['confirm']);
const confirm = () => {
  emit('confirm');
};
</script>
<style lang="less" scoped>
.tips-dialog {
  display: flex;
  margin-top: 15px;
  justify-content: center;
  align-items: center;
  .tips-img {
    width: 15px;
    height: 15px;
    margin-right: 6px;
    background-position: center;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 50%;
  }

  .tips-img-no-checked {
    background-color: #dfdee0;
  }

  .tips-img-checked {
    background-image: url('~@/assets/images/timed/selected.png');
  }
}
</style>
