<template>
  <div class="operation-content" :style="navbarStyle" v-if="+state.status && state.option.length">
    <div class="PingFangSC-Medium operation-title font-bold">家电周边</div>
    <div class="warp">
      <div
        v-if="state.blankType === 3"
        class="list-warp"
        :class="{
          'is-three': state.option.length === 3,
          'less-three': state.option.length < 3,
          'morethan-three': state.option.length > 3,
        }"
      >
        <div
          v-for="(item, index) in state.option"
          :key="index"
          class="list-item"
          :class="{ 'last-item': index === state.option.length - 1 }"
          @click="toDetail(item)"
        >
          <div class="img-box">
            <img class="item-img" :src="item.coverImageLink" alt="" />
          </div>
          <div class="item-title text-ellipsis" :class="item.sellingPrice ? '' : 'text-ellipsis-two'">
            {{ item.productDisplayName }}
          </div>
          <div class="item-price">
            <div v-if="item.sellingPrice" class="item-price-sell">
              <span class="item-price-text">¥ {{ +item.sellingPrice }}</span>
              <span v-if="item.showPriceMore" class="price-next">起</span>
            </div>
            <div v-if="item.costPrice" class="item-cost-price">¥ {{ +item.costPrice }}</div>
          </div>
        </div>
        <div v-if="state.option.length > 3" class="spacer" />
      </div>
      <van-swipe v-else :autoplay="3000">
        <van-swipe-item v-for="(item, index) in state.option" :key="index">
          <img class="cover-img" :src="item.coverImageLink" @click="toDetail(item)" alt="" />
        </van-swipe-item>
      </van-swipe>
      <!-- 轮播图才需要背景色 -->
      <div v-if="state.blankType === 2" class="back-in" />
    </div>
  </div>
</template>

<script setup>
import { getRealPixel } from '../../utils/tools';
import { setAttributeDefault } from '../../utils/theme';
import { onMounted, reactive, computed } from 'vue';
import native from '@aiot-jhk/native';
import { loadData, compare } from './action';
const props = defineProps({
  // 运营位位置
  positionCode: {
    type: String,
    default: '',
  },
  // 品类信息，包括deviceId、featureCode、deviceCategoryCode、origin
  // origin:品类，冰箱:fridge，洗衣机：washer，空调：aircondition，预约安装/维修：service
  deviceInfo: {
    type: Object,
    default: () => ({}),
  },
  // 剩余使用寿命
  residueLife: {
    type: String,
    default: '',
  },
  optionInit: {
    type: Array,
    default: () => [],
  },
  // 是否使用传入的数据
  isUseInitData: {
    type: Boolean,
    default: true,
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});
const state = reactive({
  // 上下线状态 1：上线，0: 下线
  status: '0',
  // 运营位类型1：图片 2：轮播图 3：图片列表
  blankType: 1,
  option: [],
  recCode: '',
  contentTitle: '',
});
const navbarStyle = computed(() => {
  const value = state.blankType === 3 ? 0 : getRealPixel(15);
  return {
    marginRight: value + 'px',
  };
});

setAttributeDefault(props.supportedSkin, '.operation-content');

const BASE_PATH = 'https://public-wxtv.hismarttv.com/weixintv/web/shopping.html';
const toDetail = async (product) => {
  // jumpType为1：跳商品详情 为2：跳运营内容聚合页
  try {
    let url = '';
    const featureCode = props.deviceInfo.featureCode;
    const deviceCategoryCode = props.deviceInfo.deviceCategoryCode;
    const jumpPageNameMap = {
      // 商品详情页
      1: 'goodsDetail',
      // 商品聚合页
      2: 'goodsList',
      // 内容文章页
      3: 'articlePage',
    };

    const objectname = [state.recCode, state.contentTitle, product.productDisplayName].join('-');
    emit('clickEventLog', objectname);
    const targetCode = decodeURIComponent(decodeURIComponent(product.targetCode || ''));
    if (state.recCode.indexOf('jxg_') > -1) {
      // 跳转聚享购商品
      if (+product.jumpType === 1) {
        // 聚享购商品详情页
        url = `${BASE_PATH}?showNavBar=auto&transHeader=1&targetCode=${targetCode}#/jxgProductDetail?from=native`;
        await native.webBaseApi.launchPage({
          url: url,
          config: {
            replace: false,
            hideNavigation: true,
            hideBottomToolBar: true,
            hideCloseButton: 1,
            addTopSafePadding: false,
            addBottomSafePadding: false,
          },
        });
      } else if (+product.jumpType === 2) {
        // H5链接跳转
        native.webBaseApi.launchPage({
          url: targetCode,
          config: {
            replace: false,
            hideBottomToolBar: true,
            addBottomSafePadding: false,
            addCommonQueryParams: false,
            hideTitle: false,
            hideCloseButton: true,
          },
        });
      }
      return;
    }
    const path = jumpPageNameMap[product.jumpType];
    // 拼接运营位跳转 H5 地址
    const query = [
      'showNavBar=auto',
      `recCode=${state.recCode}`,
      'transHeader=1',
      `deviceCategoryCode=${deviceCategoryCode}`,
      `featureCode=${featureCode}`,
      `targetCode=${targetCode}`,
    ].join('&');
    url = `${BASE_PATH}?${query}#/${path}`;
    await native.webBaseApi.launchPage({
      url: url,
      config: {
        replace: false,
        hideNavigation: true,
        hideBottomToolBar: true,
        hideCloseButton: 1,
        addTopSafePadding: false,
        addBottomSafePadding: false,
      },
    });
  } catch (e) {
    console.log(e);
  }
};
const emit = defineEmits(['setOption', 'clickEventLog']);
const updateData = (optionAll) => {
  const data = optionAll?.find((item) => item.positionCode === props.positionCode);
  state.status = data?.status || '0';
  state.blankType = data?.data?.blankType;
  state.recCode = data?.recCode;
  state.contentTitle = data?.data?.blankContent?.contentTitle;
  // 按照order字段排序
  state.option = data?.data?.blankContent?.contentDetailList?.sort(compare('order')) || [];
  state.option?.forEach((item) => {
    const attrList = item?.goodsAttributes || [];
    item.showPriceMore = attrList.some((attribute) => attribute?.attrValue?.some((attr) => attr?.attrPrice > 0));
  });
};
onMounted(async () => {
  try {
    updateData(props.optionInit);
    if (props.isUseInitData && props.optionInit.length > 0) {
      return;
    }
    const optionAll = await loadData(props.deviceInfo, props.optionInit, props.residueLife);
    emit('setOption', optionAll);
    updateData(optionAll);
  } catch (e) {
    console.log(e);
  }
});
</script>

<style lang="less" scoped>
.operation-content {
  margin: 0 0 0 14px;
  overflow: hidden;
}

.operation-title {
  margin: 20px 0 12px;
  font-size: 15px;
  color: var(--component-operation-blank-color);
  font-weight: 500;
}
.van-swipe {
  width: 100%;
  height: 135px;
  border-radius: 13px;
}

.cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.list-warp {
  display: flex;
  overflow: auto;

  // 公共的列表项样式
  .list-item {
    margin-right: 11.5px;
  }
  .last-item {
    margin-right: 0;
  }
}

//  3 个元素：等宽 + 正方形 + 撑满父级
.list-warp.is-three {
  flex-wrap: nowrap;
  margin-right: 14px;

  .list-item {
    flex: 1 1 0; /* 等宽关键 */
    min-width: 0; /* 允许压缩，防止文本撑破 */

    .img-box {
      position: relative;
      width: 100%;
      height: 0;
      padding-top: 100%; /* 1:1 */
      border-radius: 13px;
      overflow: hidden;
    }

    .item-img {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .item-title,
    .item-price {
      width: 100% !important;
    }
  }
}

//  >3 个元素：固定 96×96 图片 + 固定文字宽度
.list-warp.morethan-three {
  .list-item {
    flex: none; /* 不拉伸 */

    .item-img {
      width: 96px;
      height: 96px;
      border-radius: 13px;
      object-fit: cover;
    }
    .item-title {
      width: 96px;
    }
    .item-price {
      width: 96px;
    }
  }
  .last-item {
    margin-right: 14px;
  }
}

//  <3 个元素：固定 108×108 图片 + 固定文字宽度
.list-warp.less-three {
  .list-item {
    flex: none; /* 不拉伸 */

    .item-img {
      width: 108px;
      height: 108px;
      border-radius: 13px;
      object-fit: cover;
    }
    .item-title {
      width: 108px;
    }
    .item-price {
      width: 108px;
    }
  }
}

.item-title {
  font-size: 13px;
  color: var(--component-operation-blank-color);
  margin: 6px 0 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-price {
  font-size: 12px;
  color: var(--component-operation-blank-color);
  display: flex;
  align-items: baseline;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  .item-cost-price {
    font-size: 11px;
    opacity: 0.6;
    margin-left: 6px;
    text-decoration: line-through;
  }
}

/deep/ .van-swipe__indicator {
  background: #ffffff;
  opacity: 0.5;
  border-radius: 2.25px;
  width: 4.5px;
  height: 4.5px;
}

/deep/ .van-swipe__indicator--active {
  width: 9px;
  height: 4.5px;
  opacity: 1;
}
.warp {
  position: relative;
}
.back-in {
  background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.3) 92%);
  border-radius: 0px 0px 13px 13px;
  width: 100%;
  height: 43px;
  position: absolute;
  bottom: 0;
}
/* 多行省略号（可选） */
.text-ellipsis-two {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
}
.price-next {
  font-size: 12px;
}
.item-price-sell {
  display: flex;
  align-items: flex-end;
}
.spacer {
  flex: 0 0 1px;
  height: 1px;
  visibility: hidden; /* 不干扰视觉 */
}
</style>
