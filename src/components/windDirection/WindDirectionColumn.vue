<template>
  <div class="common-functions-column" :style="opacityStyle">
    <div class="work-modes-ls">
      <div class="work-modes-ls-ul" :class="`ul-${totalItems}`">
        <ModeCard />
        <template v-for="(item, index) in tiles">
          <component
            :is="item.functionComponent"
            :show-info="item?.showInfo"
            :tile-info="item"
            :photo-info="WindDirectionTypeOfMap"
            :column-info="columnInfo?.tiles?.find((ele) => ele?.showInfo?.title == item?.showInfo.title)"
            :action-info="item?.actionInfo"
            :show-home-component-type="true"
            :key="item.id + index"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from '@/hooks/vueApi';
import useFiveDimensionalTiles from '@/hooks/useFiveDimensional';
import deviceFunctionAndComponents from '@/hooks/deviceFunctionAndComponents';
import { WindDirectionTypeOfMap } from './windDirectionUtils';
import ModeCard from './ModeCard';

const props = defineProps({
  columnInfo: {
    type: Object,
    default: null,
  },
});
const store = useStore();
const opacityStyle = computed(() => {
  return store.getters.opacityStyle;
});
const columnInfo = JSON.parse(JSON.stringify(props.columnInfo));
const tilesComponents = deviceFunctionAndComponents(props.columnInfo?.tiles);
const tiles = useFiveDimensionalTiles(tilesComponents);

// 一行元素总数（模式卡 + 风向卡）
const totalItems = computed(() => (tiles?.length || 0) + 1);
</script>

<style lang="less" scoped>
.common-functions-column {
  margin: 0 14px;
  padding: 0 0 10px;

  .work-modes-ls {
    // 卡片宽度与附加功能卡片一致，保证两行图片横向对齐
    width: 347px;
    height: 116px;
    border-radius: 20px;
    background: rgba(82, 89, 104, 0.2);
    border: 0.5px solid;
    color: #535f77;
    overflow: hidden;

    .work-modes-ls-ul {
      height: 100%;
      display: flex;
      // 左右间距与附加功能一行一致（12px）
      padding: 24px 6px 16px;
      box-sizing: border-box;

      > * {
        flex-shrink: 0;
        min-width: 0;
        width: 84px;

        &:last-child {
          margin-right: 0;
        }
      }

      // 4个元素：平铺显示，与附加功能一行4个分布一致（等宽 + 12px间距）
      &.ul-4 {
        overflow: hidden;

        > * {
          width: calc(100% / 4);
        }
      }

      // 5个元素：第5个显示一半，支持横向滑动
      &.ul-5 {
        overflow-x: auto;
        overflow-y: hidden;
        -webkit-overflow-scrolling: touch;

        // 隐藏滚动条
        &::-webkit-scrollbar {
          display: none;
        }
        -ms-overflow-style: none;
        scrollbar-width: none;

        > * {
          width: calc((100% + 6px) / 4.5);
        }
      }
    }
  }
}
</style>
