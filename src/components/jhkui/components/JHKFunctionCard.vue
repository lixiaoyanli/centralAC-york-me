<template>
  <div class="function-card" :class="{ 'function-card-swipe': isSwipe }">
    <!-- 滑动式 -->
    <div v-if="!isSwipe || functionList.length <= 4" class="function-list" :class="getClass">
      <JHKFunctionItem
        v-for="(item, index) in functionList"
        :key="index"
        :functionItem="item"
        :isLargeIcon="isLargeIcon"
        :supportedSkin="supportedSkin"
        @clickItem="clickItem"
      />
    </div>
    <!-- 翻页式 -->
    <div v-else class="function-list-swipe">
      <van-swipe>
        <van-swipe-item v-for="(page, index) in Math.ceil(functionList.length / 4)" :key="index">
          <div class="function-list function-list-4">
            <JHKFunctionItem
              v-for="(item, itemIndex) in functionList.slice(4 * page - 4, page * 4)"
              :key="itemIndex"
              :functionItem="item"
              :isLargeIcon="isLargeIcon"
              :supportedSkin="supportedSkin"
              @clickItem="clickItem"
            />
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>
  </div>
</template>

<script setup>
import JHKFunctionItem from './JHKFunctionItem.vue';
import { computed, nextTick } from 'vue';
const props = defineProps({
  // functionList: [{ name, isActive, icon, iconActive, disabled}]，以及其他必要参数，如：code、value等，会通过emit回传
  functionList: {
    type: Array,
    default: () => [],
  },
  // 是否支持翻页
  isSwipe: {
    type: Boolean,
    default: false,
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
  // 大图标
  isLargeIcon: {
    type: Boolean,
    default: true,
  },
});
const emit = defineEmits(['clickItem']);
const clickItem = (item) => {
  emit('clickItem', item);
};
const getClass = computed(() => {
  if (props.functionList.length > 4) {
    return 'function-list-5';
  }
  return '';
});
nextTick(() => {
  if (!props.supportedSkin) {
    document.querySelectorAll('.function-card').forEach((element) => {
      element.setAttribute('data-theme', 'default');
    });
  }
});
</script>

<style lang="less" scoped>
.function-card {
  box-sizing: border-box;
  margin: 0 auto;
  padding: 14px 0px 12px;
  width: 343px;
  height: 92.5px;
  background: var(--component-functioncard-bg);
  border-radius: 20px;

  .function-list {
    height: 66.5px;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    padding: 0 6px;
    overflow-x: auto;
    overflow-y: hidden;
  }
  .function-list-4,
  .function-list-5 {
    justify-content: start;
  }
  /deep/ .function-list-4 .item {
    width: 82.75px;
  }
  /deep/ .function-list-5 .item {
    width: 75px;
  }
  /deep/ .function-list-swipe .van-swipe {
    height: 94px;
  }
  /deep/ .function-list-swipe .van-swipe__indicators {
    bottom: 10px;
  }
  /deep/ .function-list-swipe .van-swipe__indicator {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.3);
  }
  /deep/ .function-list-swipe .van-swipe__indicator--active {
    width: 8px;
    height: 4px;
    border-radius: 2px;
    background: rgba(0, 0, 0, 0.5);
  }
}

.function-card-swipe {
  height: 108px;
}
</style>
