<script setup>
import { defineProps, defineEmits } from 'vue';
import { Step, Steps } from 'vant';
import StepIcon from './StepIcon.vue';
const emit = defineEmits(['clickStep']);

// 当前支持的4种状态
const defaultIconType = {
  ACTIVE: 'actived',
  FINISH: 'finish',
  INACTIVE: 'inactive',
  ERROR: 'error',
  defaultColor: 'var(--component-system-high-light)',
};
defineProps({
  direction: {
    type: String,
    default: 'horizontal',
  },
  // 当前步骤对应的索引值
  active: {
    type: [String, Number],
    default: 0,
  },
  // 步骤列表
  stepsList: {
    type: Array,
    // value、label、index, uniqueByFinish
    default: () => [],
  },
  // 当前步骤和已完成步骤的颜色
  activeColor: {
    type: String,
    default: 'var(--component-system-high-light)',
  },
  // 已执行步骤的图标
  activedIcon: {
    type: String,
    required: false,
    default: '',
  },
  // 未执行的步骤图标
  inactiveIcon: {
    type: String,
    required: false,
    default: '',
  },
  // 已完成步骤的图标
  finishIcon: {
    type: String,
    required: false,
    default: '',
  },
  // 已取消步骤的图标
  errorIcon: {
    type: String,
    required: false,
    default: '',
  },
});

const clickStep = (index) => {
  emit('clickStep', index);
};
</script>

<template>
  <div class="jhk-steps-wrap">
    <Steps :direction="direction" :active="active" :active-color="activeColor" @click-step="clickStep">
      <Step v-for="(item, index) in stepsList" :key="index">
        {{ item.label }}
        <template #active-icon>
          <div v-if="activedIcon" class="icons">
            <img :src="activedIcon" alt="" />
          </div>
          <StepIcon v-else :type="defaultIconType.ACTIVE" />
        </template>
        <template #finish-icon>
          <div v-if="finishIcon || errorIcon" class="icons">
            <img :src="finishIcon || errorIcon" alt="" />
          </div>
          <StepIcon v-else :type="item.uniqueByFinish ? defaultIconType.ERROR : defaultIconType.FINISH" />
        </template>
        <template #inactive-icon>
          <div v-if="inactiveIcon" class="icons">
            <img :src="inactiveIcon" alt="" />
          </div>
          <StepIcon v-else :type="defaultIconType.INACTIVE" />
        </template>
      </Step>
    </Steps>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/JHKBrandThemeLess.less';
@import '../assets/css/JHKPublicLess.less';
/deep/.jhk-steps-wrap {
  .van-steps {
    overflow: unset;
    margin-top: -12px;
  }

  .van-steps__items {
    .van-step:first-of-type .van-step__title {
      transform: translateX(-50%);
    }

    .van-step:last-of-type .van-step__title {
      transform: translateX(50%);
    }

    .van-step__title {
      font-family: @PingFangSC-Regular;
      top: 42.5px;
      position: absolute;
      min-width: 57.5px;
      left: 0;
      font-size: 12px;
      font-weight: 400;
      letter-spacing: 0;
      color: #666666;
    }

    .van-step__line {
      background: transparent !important;
      border-bottom: 1px dashed rgba(204, 204, 204, 1);
      width: 52px;
    }

    .van-step--finish .van-step__line {
      background: @system-high-light-color !important;
      border: none;
    }
  }

  .van-step--finish {
    .van-step__title {
      color: #1a1a1a;
    }
  }

  .van-hairline {
    width: 52px !important;
  }

  .van-step__circle-container {
    padding: 0 6px;
  }

  .van-step--horizontal:last-child .van-step__circle-container,
  .van-step:last-child .van-step__line {
    width: 0 !important;
  }
}

/deep/.cancel-class {
  .van-steps__items {
    .van-step:last-of-type .van-step__title {
      transform: translateX(calc(50% + 4px));
    }
  }
}

.jhk-steps-vertical {
  /deep/.van-steps {
    padding-left: 23px;
    overflow: unset !important;

    .van-step--vertical::after {
      border: none !important;
    }

    .van-step--vertical {
      padding: 0;
      padding-bottom: 18px;
    }

    .van-step--vertical:last-of-type {
      padding: 0;
    }
  }
}

.icons {
  height: 8px;
  width: 8px;
  img {
    width: 100%;
  }
}
</style>
