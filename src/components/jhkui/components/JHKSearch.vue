<template>
  <div>
    <van-search
      class="top"
      ref="search"
      v-model="searchValue"
      shape="round"
      :show-action="showAction"
      :clearable="false"
      :placeholder="placeholder"
      @focus="onFocus"
      @search="onSearch"
      @input="onInput"
      @blur="onBlur"
      @cancel="onCancel"
    >
      <template #left-icon>
        <img class="search-img" :src="searchImg" alt="" />
      </template>
      <template #right-icon>
        <img v-if="searchValue" class="clear-img" @click="onClear" :src="clearImg" alt="" />
      </template>
      <template #action>
        <slot name="action" />
      </template>
    </van-search>
  </div>
</template>
<script setup>
import { useRefs } from '../hooks/vueApi.js';
import SEARCH_PNG from '../assets/images/search.png';
import SEARCH_PNG_DEFAULT from '../assets/images/default/search.png';
import SEARCH_PNG_TRESOR from '../assets/images/tresor/search.png';
import CLEAR_PNG from '../assets/images/search-clear.png';
import CLEAR_PNG_DEFAULT from '../assets/images/default/search-clear.png';
import CLEAR_PNG_TRESOR from '../assets/images/tresor/search-clear.png';
import { setImage } from '../hooks/use-remote-images';
import { onMounted, ref, computed } from 'vue';

const props = defineProps({
  // 搜索框内容
  value: {
    type: String,
    default: '',
  },
  // 是否在搜索框右侧展示取消按钮
  showAction: {
    type: Boolean,
    default: true,
  },
  // 是否自动聚焦
  autofocus: {
    type: Boolean,
    default: true,
  },
  // 占位提示文字
  placeholder: {
    type: String,
    default: '',
  },
  // 是否支持换肤
  supportedSkin: {
    type: Boolean,
    default: false,
  },
});

const THEME_ICON_MAP = {
  'images/default/search-clear.png': CLEAR_PNG_DEFAULT,
  'images/tresor/search-clear.png': CLEAR_PNG_TRESOR,
  'images/default/search.png': SEARCH_PNG_DEFAULT,
  'images/tresor/search.png': SEARCH_PNG_TRESOR,
};
const CLEAR_ICON_PATH = setImage('images/{theme}/search-clear.png', props.supportedSkin);
const SEARCH_ICON_PATH = setImage('images/{theme}/search.png', props.supportedSkin);
const clearImg = computed(() => {
  if (!props.supportedSkin) {
    return CLEAR_PNG;
  }
  return THEME_ICON_MAP[CLEAR_ICON_PATH.value] || CLEAR_PNG_DEFAULT;
});
const searchImg = computed(() => {
  if (!props.supportedSkin) {
    return SEARCH_PNG;
  }
  return THEME_ICON_MAP[SEARCH_ICON_PATH.value] || SEARCH_PNG_DEFAULT;
});
const searchValue = ref(props.value);
// 搜索
const refs = useRefs();
const emit = defineEmits(['input', 'search', 'focus', 'blur', 'clear', 'cancel']);
// 取消按钮
const onCancel = () => {
  searchValue.value = '';
  emit('cancel');
};
// 清空搜索项
const onClear = () => {
  searchValue.value = '';
  emit('clear');
};
// 聚焦
const onFocus = (event) => {
  emit('focus', event);
};
// 搜索
const onSearch = (value) => {
  searchValue.value = value;
  emit('search', value);
};
// 输入
const onInput = (value) => {
  searchValue.value = value;
  emit('input', value);
};
// 失焦
const onBlur = (event) => {
  emit('blur', event, searchValue.value);
};
onMounted(() => {
  // 获取焦点
  if (props.autofocus) {
    refs['search'].querySelector('input').focus();
  }
});
</script>
<style lang="less" scoped>
.top {
  padding-top: 15.5px;
  padding-bottom: 20px;
}

/deep/ .van-search .van-cell {
  height: 38px;
  display: flex;
  align-items: center;
  padding-top: 5px;
  padding-bottom: 5px;
}

/deep/ .van-field__left-icon {
  height: 38px;
}

/deep/ ::-webkit-input-placeholder {
  font-size: 13px;
  color: #999999;
  letter-spacing: 0;
  font-weight: 400;
}

.search-img {
  width: 16px;
  height: 16px;
  margin: 11px 8px 11px 0;
}

.clear-img {
  width: 20px;
  height: 20px;
  margin-top: 6px;
}

/deep/.van-search__action {
  padding: 0px 14px 0 20px;
  line-height: normal;
  display: flex;
  align-items: center;
}
/deep/.van-field__control {
  caret-color: var(--component-dialog-field-caret-color);
  color: var(--component-text-first);
}
</style>
