<template>
  <div class="additional-function-sort">
    <!-- 顶部导航栏 -->
    <NavBar>
      功能排序
      <template #right>
        <span class="save-btn" @click="handleSave">保存</span>
      </template>
    </NavBar>

    <!-- 功能卡片网格区域 -->
    <div v-if="sortedTiles.length === 0" class="empty-state">暂无功能数据</div>
    <draggable
      v-else
      v-model="sortedTiles"
      class="function-grid"
      ghost-class="ghost-card"
      chosen-class="chosen-card"
      drag-class="drag-card"
      animation="200"
      @start="onDragStart"
      @end="onDragEnd"
    >
      <div v-for="(item, index) in sortedTiles" :key="item.id || index" class="work-modes-ls-item">
        <!-- 右上角拖拽把手 -->
        <div class="drag-handle">
          <img :src="funcSortIcon" alt="" />
        </div>
        <div class="bg-color">
          <img class="bg-color-img" :src="item.showInfo?.defaultPicUrl" alt="" />
        </div>
        <span class="work-modes-ls-item-name">{{ item.showInfo.title }}</span>
      </div>
    </draggable>

    <!-- 底部提示 -->
    <div class="footer-tip">长按拖动调整顺序</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useStore, useRouter } from '@/hooks/vueApi';
import { JHKToast } from '@/components/jhkui';
import NavBar from '@/components/base/NavBar.vue';
import draggable from 'vuedraggable';
import funcSortIcon from '@/assets/images/common/func_sort.png';
import {
  BUSSINESS_DATA_TYPE,
  getSortedFunctionList,
  updateFunctionList,
  getFinalFunctionsBySortedList,
} from '@/api/sortFunctionList';

const store = useStore();
const router = useRouter();

// 数据相关
const sortedTiles = ref([]);
const isDragging = ref(false);

onMounted(() => {
  loadTiles();
});

// 加载功能卡片数据
const loadTiles = async () => {
  const templateId = router.currentRoute.query?.templateId;

  if (!templateId) {
    sortedTiles.value = [];
    return;
  }

  const columns = store.state.deviceColumns?.columns || [];

  // 查找附加功能栏目
  const columnInfo = columns.find((col) => col.templateId === templateId);

  if (columnInfo?.tiles && columnInfo.tiles.length > 0) {
    // 过滤并映射附加功能数据
    const defaultTiles = columnInfo.tiles
      .map((tile) => {
        // 获取对应的功能详情
        const functionItem = store.state.deviceFunctions?.functions?.find(
          (func) => func.code === tile.actionInfo?.modelFunction,
        );

        if (!functionItem) {
          console.warn('No functionItem found for tile:', tile);
          return null;
        }

        return {
          ...tile,
          id: tile.id || functionItem.code,
          code: functionItem.code,
          name: functionItem.name,
          actionInfo: tile.actionInfo, // 保留完整的 actionInfo,用于保存时识别
        };
      })
      .filter(Boolean); // 过滤掉 null 值

    // 优先从云缓存读取排序
    const bussinessType = BUSSINESS_DATA_TYPE.additionalFunction;
    const cacheData = store.state?.allCloudCacheData?.[bussinessType];

    if (cacheData) {
      // 使用缓存数据排序
      sortedTiles.value = getFinalFunctionsBySortedList(cacheData, defaultTiles);
      return;
    }

    // 如果没有缓存，调用接口获取
    try {
      const { data } = await getSortedFunctionList([bussinessType]);
      if (data?.payload?.status === 'SUCCESS') {
        const businessDatas = data?.payload?.businessDatas;
        if (businessDatas && businessDatas.length > 0 && businessDatas[0]?.businessData) {
          const sortedData = JSON.parse(businessDatas[0]?.businessData);
          sortedTiles.value = getFinalFunctionsBySortedList(sortedData, defaultTiles);
          return;
        }
      }
    } catch (err) {
      console.warn('[AdditionalFunctionSort] 获取云端排序失败，使用默认顺序', err);
    }

    // 接口失败时使用默认顺序
    sortedTiles.value = defaultTiles;
  } else {
    console.warn('[AdditionalFunctionSort] 未找到附加功能数据');
    sortedTiles.value = [];
  }
};

const onDragStart = () => {
  isDragging.value = true;
};

const onDragEnd = () => {
  isDragging.value = false;
};

// 是否接口保存中
const isLoading = ref(false);

// 保存排序
const handleSave = async () => {
  // 防止重复点击
  if (isLoading.value) {
    return;
  }

  isLoading.value = true;

  try {
    // 提取排序后的 ID 列表，使用 modelFunction 作为唯一标识
    const orderedIds = sortedTiles.value.map((tile) => {
      // 优先使用 actionInfo.modelFunction，这是智控页识别的唯一标识
      return tile.actionInfo?.modelFunction || tile.code || tile.id;
    });

    // 保存到云端
    const bussinessType = BUSSINESS_DATA_TYPE.additionalFunction;
    const postData = JSON.stringify(orderedIds);

    const { data } = await updateFunctionList(bussinessType, postData);

    if (data?.payload?.status === 'SUCCESS') {
      // 保存成功后更新 Vuex 缓存
      store.commit('setCloudCacheData', {
        ...store.state.allCloudCacheData,
        [bussinessType]: orderedIds,
      });

      // 提示保存成功
      JHKToast({ brandTheme: 'york', message: '保存成功' });

      // 延迟返回，让用户看到提示
      setTimeout(() => {
        router.back();
      }, 300);
    } else {
      throw new Error('保存失败');
    }
  } catch (error) {
    console.error('[AdditionalFunctionSort] 保存失败:', error);

    if (store.getters.isNetDisconnected) {
      JHKToast({ brandTheme: 'york', message: '网络异常，请检查网络' });
    } else {
      JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="less" scoped>
.additional-function-sort {
  min-height: 100vh;
  background: #222426;
  padding-bottom: 60px;
  box-sizing: border-box;

  // 保存按钮样式
  .save-btn {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.6);
    cursor: pointer;
    font-weight: 400;
    margin-right: 5px;
    transition: color 0.3s ease;

    &:active {
      opacity: 0.7;
    }
  }

  // 空状态
  .empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 15px 16px;
    width: 347px;
    height: 300px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.4);
    background: rgba(82, 89, 104, 0.2);
    border-radius: 20px;
    backdrop-filter: blur(30.68px);
  }

  // 功能卡片网格
  .function-grid {
    display: flex;
    flex-wrap: wrap;
    padding: 20px;
    margin: 10px 16px 12px;
    width: 347px;
    background: rgba(82, 89, 104, 0.2);
    border-radius: 20px;
    backdrop-filter: blur(30.68px);
    box-sizing: border-box;
  }

  // 功能卡片
  .work-modes-ls-item {
    position: relative;
    width: calc((100% - 36px) / 4);
    margin-right: 12px;
    margin-top: 20px;
    cursor: move;
    touch-action: none;
    user-select: none;
    display: flex;
    flex-direction: column;
    align-items: center;

    // 每行第4个不要右边距
    &:nth-child(4n) {
      margin-right: 0;
    }

    // 第一行不要上边距
    &:nth-child(-n + 4) {
      margin-top: 0;
    }

    // 拖拽把手
    .drag-handle {
      position: absolute;
      top: -2px;
      right: 10px;
      width: 17px;
      height: 17px;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;

      img {
        width: 100%;
        height: 100%;
      }
    }

    .bg-color {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: rgba(82, 89, 104, 0.15);
      backdrop-filter: blur(30.68px);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;

      .bg-color-img {
        width: 24px;
        height: 24px;
      }
    }

    .work-modes-ls-item-name {
      font-size: 13px;
      color: rgba(255, 255, 255);
      text-align: center;
      margin-top: 6px;
      line-height: 18.5px;
      font-family: @PingFangSC-Regular;
      padding: 0 4px;
      box-sizing: border-box;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  // 拖拽中的样式
  .chosen-card {
    opacity: 0.8;

    .bg-color {
      transform: scale(1.05);
    }
  }

  .drag-card {
    opacity: 0.9;

    .bg-color {
      transform: scale(1.1);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
    }
  }

  .ghost-card {
    opacity: 0.3;

    .bg-color {
      background: rgba(255, 255, 255, 0.05);
    }
  }

  // 底部提示
  .footer-tip {
    left: 0;
    right: 0;
    text-align: center;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.3);
    padding: 0 16px;
  }
}
</style>
