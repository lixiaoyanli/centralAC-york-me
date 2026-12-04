<template>
  <div class="pop-up-container">
    <van-popup
      class="pop-gateway"
      :key="popKey"
      :closeable="closeable"
      round
      :close-icon="iconClose"
      position="top"
      v-model="state.showPop"
      :overlay-style="{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }"
      @click-overlay="onClickOverlay"
      @click-close-icon="onClickOverlay"
      :get-container="getContainer"
    >
      <div class="top" @click="showName">
        <img class="icon" :src="`${reName}`" alt="" />
        <span>机组重命名</span>
      </div>
      <div class="divider" />

      <div v-if="showSearchButton">
        <div class="bottom" @click="showSearch">
          <img class="icon" :src="`${search}`" alt="" />
          <span>重新搜索</span>
        </div>
      </div>
    </van-popup>
    <!-- 弹框 -->
    <RenameDialog
      v-if="store.state.showNameDialog"
      :nickname="sendName"
      @cancel="cancel"
      @confirm="confirm"
    />
    <JHKDialog
      :show="state.showDialog"
      :contentText="'请确保每台室内机通电，即将删除全部空调内机信息，重新进行搜索绑定，是否继续？'"
      @cancel="state.showDialog = false"
      @confirm="searchConfirm"
    />
  </div>
</template>
<script setup>
import { reactive, watch, computed } from 'vue';
import iconClose from '@/assets/images/common/popover-close.png';
import reName from '@/assets/images/gateway/rename.png';
import search from '@/assets/images/gateway/search.png';
import RenameDialog from '@/components/gateWayPage/RenameDialog.vue';
import JHKDialog from '@/components/base/JHKDialog.vue';
import { useStore } from '@/hooks/vueApi.js';
import { openDeviceSearch } from '@/utils/native/interface';
import _global from '@/utils/global';
import { controlLockStatus } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
const store = useStore();

const props = defineProps({
  showPopUp: {
    type: Boolean,
    default: false,
  },
  functionName: {
    type: String,
    default: '',
  },
  popKey: {
    type: String,
    default: '1',
  },
  closeable: {
    type: Boolean,
    default: false,
  },
  isDefinedTop: {
    type: Boolean,
    default: false,
  },
  getContainer: {
    type: String,
    default: '#app',
  },
  showBottom: {
    type: Boolean,
    default: false,
  },
  showSearchButton: {
    type: Boolean,
    default: true,
  },
  nickname: {
    type: String,
    default: '',
  },
});
const state = reactive({
  showPop: false,
  showDialog: false,
  isRename: false,
  isSearch: false,
});

//显示重命名弹框
const showName = () => {
  emit('onClickClose');
  store.commit('setShowNameDialog', true);
};
const confirm = () => {
  store.commit('setShowNameDialog', false);
  emit('onClickClose');
};
const cancel = () => {
  store.commit('setShowNameDialog', false);
  emit('onClickClose');
};
const showSearch = () => {
  if (controlLockStatus()) {
    return;
  }
  state.showDialog = true;
  emit('onClickClose');
};
//确认重新搜索后操作
const searchConfirm = () => {
  state.showDialog = false;
  //跳往原生界面
  const params = {
    imei: _global.data?.deviceInfo?.deviceId,
    categoryCode: _global.data?.deviceInfo?.detail?.categoryCode,
    productCode: _global.data?.deviceInfo?.productCode,
    searchType: 1,
    homeId: _global.data?.deviceInfo?.detail?.homeId,
  };
  openDeviceSearch(params);
};
watch(
  () => props.showPopUp,
  (newVal) => {
    state.showPop = newVal;
  },
);
const emit = defineEmits(['onClickClose', 'offPop']);
const onClickOverlay = () => {
  emit('onClickClose');
};
const sendName = computed(() => {
  return store.state.deviceInfo?.detail?.nickname;
});
</script>
<style lang="less" scoped>
.van-popup {
  width: 122px;
  position: fixed;
  top: 50px;
  left: 201px;
  background: #ffffff;
  box-shadow: 0px 2px 18px 0px rgba(0, 0, 0, 0.14);
  border-radius: 12px;
  padding: 0 16px;
}
.pop-gateway {
  transition: none;
}
.divider {
  height: 1px;
  width: 100%;
  background: #ccc;
}
.top,
.bottom {
  width: 100%;
  display: flex;
  align-items: center;
  .icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    margin: 0 8px 2.5px 2.5px;
  }
  span {
    height: 21px;
    font-size: 15px;
    color: #1a1a1a;
    font-weight: 400;
    letter-spacing: 0;
    text-align: center;
    line-height: 21px;
  }
}
.top {
  padding: 17.5px 0 12px 0;
}
.bottom {
  padding: 12px 0 17.5px 0;
}
</style>
