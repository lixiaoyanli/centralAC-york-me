<!-- 规范part09 数据卡片 -->
<template>
  <div :class="{ android: isAndroid, ios: isIOS }">
    <div class="flex-container">
      <div v-for="(item, index) in reportList" :key="index" class="flex-item" @click="clickCard(item?.key)">
        <div class="item-content">
          <div class="item-content-value flex-center-center">
            <div
              class="item-content-label-value flex-center-center"
              v-for="(label, labelIndex) in item.labelValue"
              :key="labelIndex"
            >
              <div v-if="isNumeric(label?.value)" class="value overflow-ellipsis">
                {{ label?.value }}
              </div>
              <div v-else class="number-and-chinese-value overflow-ellipsis">
                <!-- 兼容中文和数字组合的情况，规范中中文用苹方字体，数字用Oswald字体 -->
                <div
                  v-for="(char, index) in label.value"
                  :key="index"
                  :class="{
                    'number-font-family': isNumeric(char),
                    'chinese-font-family': !isNumeric(char),
                  }"
                >
                  <span>{{ char }}</span>
                </div>
              </div>
              <div class="unit" v-if="label?.unit">{{ label?.unit }}</div>
            </div>
          </div>
          <div class="item-content-label flex-center-center overflow-ellipsis">
            {{ item?.label }}
          </div>
        </div>
        <div class="split-line" v-show="index < reportList?.length - 1" />
      </div>
    </div>
  </div>
</template>
<script setup>
import native from '@aiot-jhk/native';
const { isIOS } = native;
const isAndroid = !isIOS;

defineProps({
  /*
   * 数据数组，当只有一对数据和单位时，labelValue数组只需要传一个数据
   * key: 非必传，唯一名称做为key使用,主要用来映射点击区域。
   * label: 数据名称
   * labelValue: 数据值数组
   * 例如：[{key: '唯一名称', label: '数据名称', labelValue: [{value: '值', unit: '单位'},{value: '值', unit: '单位'}]
   **/
  reportList: {
    type: Array,
    default: () => [],
  },
  // 主题类型默认为空，
  // 'asko'：ASKO设备，'gorenje':gorenje设备
  brandTheme: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['clickCard']);
const clickCard = (key) => {
  emit('clickCard', key);
};

// 判断是否为数字类型包括整数和浮点数
const isNumeric = (str) => {
  const reg = /^[-+]?[0-9]*\.?[0-9]+$/;
  return reg.test(str);
};
</script>
<style lang="less" scoped>
@import '../assets/css/JHKPublicLess.less';

.flex-container {
  width: 100%;
  height: 92px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  font-family: @PingFangSC-Regular;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  margin: 0 auto;
  padding: 18px 6px;
}

.flex-item {
  flex: 1 0 20%; // 这里的 20% 是每个项目的基础宽度，你可以根据需要调整
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.item-content {
  flex: 1;
  &-label {
    height: 20px;
    font-size: 12px;
    line-height: normal;
    color: rgba(26, 26, 26, 0.9);
    letter-spacing: 0;
    font-weight: 400;
  }
  &-label-value {
    height: 36px;
    .value {
      font-size: 23px;
      line-height: 23px;
      font-family: @Oswald-Regular;
      // 与初霖确认数字也用1A1A1A颜色
      color: #1a1a1a;
      letter-spacing: 0;
      text-align: center;
      font-weight: 400;
    }
    .unit {
      height: 16px;
      line-height: 16px;
      font-family: @PingFangSC-Semibold;
      font-size: 11px;
      color: #666666;
      letter-spacing: 0;
      text-align: center;
      font-weight: 600;
      margin: 15px 3px 5px;
    }
  }
}
.number-and-chinese-value {
  font-size: 23px;
  color: #1a1a1a;
  height: 23px;
  line-height: 23px;
  display: flex;
  align-items: center;
}
.number-font-family {
  font-family: @Oswald-Regular;
  letter-spacing: 0;
  text-align: center;
  font-weight: 400;
}
.ios .chinese-font-family {
  padding-top: 2px;
  font-family: @PingFangSC-Medium;
  font-size: 21px;
  letter-spacing: 0;
  text-align: center;
  font-weight: 500;
}

.android .chinese-font-family {
  padding-top: 3px;
  font-size: 21px;
  letter-spacing: 0;
  text-align: center;
  font-weight: bold;
}

.split-line {
  height: 28px;
  width: 1px;
  background: rgba(0, 0, 0, 0.1);
}

.overflow-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
}

.flex-center-center {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
