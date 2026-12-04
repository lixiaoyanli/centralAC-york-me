<template>
  <van-popup
    :value="showPicker"
    round
    position="bottom"
    @click-overlay="onCancel"
    class="picker-popup"
    :class="brandTheme"
  >
    <van-picker
      ref="pickerRef"
      class="picker-container"
      :title="title"
      show-toolbar
      :swipe-duration="500"
      :columns="columns"
      v-model="data.firstTitle"
      :default-index="defaultIndex"
      :visible-item-count="visibleItemCount"
      :confirm-button-text="confirmButtonText"
      :cancel-button-text="cancelButtonText"
      @change="onChange"
      @cancel="onCancel"
      @confirm="onConfirm"
    >
      <template #columns-top>
        <slot name="columnsTop" />
      </template>
    </van-picker>
  </van-popup>
</template>
<script setup>
import { reactive, watch, ref, nextTick } from 'vue';
import { debounce as $LoDebounce } from 'lodash-es';

const props = defineProps({
  showPicker: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  firstTitle: {
    type: String,
    default: '',
  },
  columns: {
    type: Array,
  },
  defaultIndex: {
    type: Number,
    default: 0,
  },
  visibleItemCount: {
    type: Number,
    default: 5,
  },
  confirmButtonText: {
    type: String,
    default: '确定',
  },
  cancelButtonText: {
    type: String,
    default: '取消',
  },
  brandTheme: {
    type: String,
    default: 'york',
  },
});
const data = reactive({
  firstTitle: '',
});
const pickerRef = ref(null);

watch(
  () => props.firstTitle,
  (newVal) => {
    data.firstTitle = newVal;
  },
);

watch(
  () => props.showPicker,
  (val) => {
    if (val) {
      nextTick(() => {
        updateItemFontSize();
      });
    }
  },
);

const emit = defineEmits(['onCancel', 'onConfirm', 'onChange']);
const onConfirm = (value, index) => {
  emit('onConfirm', value, index);
};
const onCancel = () => {
  emit('onCancel');
};

const onChange = (picker, value, index) => {
  emit('onChange', value, index);
  // 滚动结束后更新字体大小
  debouncedUpdateFontSize();
};

/**
 * 更新picker item的字体大小，根据距离选中项的距离递减
 * 选中项：20px
 * 相邻项：16px
 * 再相邻项：14px
 * 依次递减，最小14px
 */
const updateItemFontSize = () => {
  if (!pickerRef.value) return;

  const columns = pickerRef.value.$el.querySelectorAll('.van-picker-column');
  columns.forEach((column) => {
    const items = column.querySelectorAll('.van-picker-column__item');
    const selectedIndex = Array.from(items).findIndex((item) =>
      item.classList.contains('van-picker-column__item--selected'),
    );

    if (selectedIndex === -1) return;

    items.forEach((item, index) => {
      const distance = Math.abs(index - selectedIndex);
      let fontSize;

      if (distance === 0) {
        fontSize = 20; // 选中项
      } else if (distance === 1) {
        fontSize = 16; // 相邻项
      } else {
        fontSize = 14; // 其他项都是14px
      }

      item.style.fontSize = fontSize + 'px';
    });
  });
};

// 使用 debounce 避免滚动时频繁更新
const debouncedUpdateFontSize = $LoDebounce(() => {
  nextTick(() => {
    updateItemFontSize();
  });
}, 100);
</script>
<style lang="less" scoped>
@import '@/components/jhkui/assets/css/JHKBrandThemeLess.less';

.picker-popup {
  background: @background-color;
  border-radius: 20px 20px 0 0;
}

.picker-container {
  width: 375px;
  height: 365px;
  background-color: @background-color;
  border-radius: 20px 20px 0 0;

  /deep/ .van-picker__title {
    font-family: @PingFangSC-Medium;
    font-size: 16px;
    color: @first-level-text-color;
    line-height: 25.5px;
    font-weight: 500;
  }
  /deep/ .van-picker__cancel {
    font-family: @PingFangSC-Regular;
    font-size: 16px;
    color: @cancel-button-color;
    line-height: 25.5px;
    font-weight: 400;
    padding: 0px 20px;
  }
  /deep/ .van-picker__confirm {
    font-family: @PingFangSC-Medium;
    text-shadow: 0 0 0 #000;
    font-size: 16px;
    line-height: 25.5px;
    font-weight: 500;
    color: @confirm-button-color;
    padding: 0px 20px;
  }
  /deep/ .van-picker-column__item {
    font-family: @PingFangSC-Regular;
    text-shadow: 0 0 0 #000;
    font-size: 16px;
    color: @second-level-text-color;
    font-weight: 400;
  }
  /deep/ .van-picker-column__item--selected {
    font-family: @PingFangSC-Medium;
    color: @first-level-text-color;
    font-size: 20px;
    height: 44px;
    border-radius: 20px;
    margin-left: auto;
    margin-right: auto;
    font-weight: 500;
  }
  /deep/.van-picker__toolbar {
    height: 55px;
  }
  /deep/.van-picker__columns {
    width: 343px;
    margin: 0 auto 0px;
    background: @system-background-color;
    border-radius: 20px;
    padding: 5px 0;
  }

  /deep/.van-picker__mask {
    display: none;
  }

  /deep/.van-picker__mask {
    border-radius: 12px;
  }
  //选中区域固定展示
  /deep/.van-picker__frame {
    background: @picker-frame-background-color;
    border-radius: 20px;
    height: 48px !important;
    border: 0.5px solid;
  }

  // 选中区域去掉线条
  /deep/.van-hairline-unset--top-bottom::after {
    border-width: 0px;
  }
}

.android .picker-container {
  /deep/ .van-picker-column__item--selected {
    font-weight: bold !important;
  }
}

.york {
  background: @york-background-color;
  .picker-container {
    background-color: @york-background-color;

    /deep/ .van-picker__title {
      color: @york-first-level-text-color;
    }
    /deep/ .van-picker__cancel {
      color: @york-cancel-button-color;
    }
    /deep/ .van-picker__confirm {
      color: @york-confirm-button-color;
    }
    /deep/ .van-picker-column__item {
      color: @york-second-level-text-color;
    }
    /deep/ .van-picker-column__item--selected {
      color: @york-first-level-text-color;
    }
    /deep/.van-picker__columns {
      background: @york-system-background-color;
    }
    /deep/.van-picker__frame {
      background: @york-picker-frame-background-color;
    }
  }
}
</style>
