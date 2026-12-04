<template>
  <div
    :class="[
      'time-card',
      {
        'last-time-card': isLastCard,
      },
    ]"
  >
    <JHKBaseCard :baseCardInfo="timeBaseCardInfo" class="time-selected-card" multiple>
      <template #right>
        <div class="time-show-text" @click="onClick">
          {{ timeBaseCardInfo.time }}
        </div>
      </template>
    </JHKBaseCard>
    <van-datetime-picker
      v-if="showPicker"
      v-model="time"
      type="time"
      :min-hour="0"
      :max-hour="23"
      :visible-item-count="5"
      :item-height="48"
      :show-toolbar="false"
      @change="changeTime"
      class="card-time-picker timePicker"
    />
  </div>
</template>
<script setup>
import { JHKBaseCard } from '@/components/jhkui';
import { defineEmits, ref, computed } from 'vue';

const props = defineProps({
  baseCardInfo: {
    type: Object,
    default: () => ({
      // 时间
      rightInfo: '',
      // 标题
      title: '',
    }),
  },
  type: {
    type: String,
    default: '',
  },
  isLastCard: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['changeTime', 'timeBtnClick']);
const time = ref(props.baseCardInfo.time || 0);
const showPicker = ref(false);
const timeBaseCardInfo = computed(() => {
  return {
    title: props.baseCardInfo?.title,
    time: props.baseCardInfo?.rightInfo,
  };
});
const changeTime = () => {
  emit('changeTime', props.baseCardInfo, time.value);
};

const onClick = () => {
  showPicker.value = !showPicker.value;
  emit('timeBtnClick', showPicker.value, props.type);
};
</script>
<style scoped lang="less">
.time-card {
  &-title {
    display: flex;
    align-items: center;

    &-icon {
      height: 30px;
      width: 30px;
      margin-right: 5px;

      img {
        display: block;
        width: 100%;
      }
    }
  }
}

.time-card {
  overflow: hidden;
}

.time-show-text {
  background: rgba(204, 204, 204, 0.2);
  border-radius: 12.5px;
  padding: 0 10.5px;
  font-size: 16px;
  color: #13bdc0;
  letter-spacing: 0;
  text-align: center;
  font-weight: 400;
  // line-height: normal;
  display: flex;
  box-sizing: border-box;
  height: 25px;
  line-height: 25px;
}
.card-time-picker {
  background: #ffffff;

  /deep/.van-picker__columns {
    width: 313px;
    border-radius: 12px;
    padding: 14px;
  }
  /deep/.van-picker__mask {
    border-radius: 9px;
    // 固定使用Px,防止渐变错位
    // prettier-ignore
    background-size: 100% 110Px !important;
    background-image:
      linear-gradient(180deg, hsla(0, 0%, 100%, 0.9), hsla(0, 0%, 100%, 0.4)),
      linear-gradient(0deg, hsla(0, 0%, 100%, 0.9), hsla(0, 0%, 100%, 0.4));
  }
  /deep/.van-picker__frame {
    background: rgba(153, 153, 153, 0.1);
    border-radius: 9px;
    height: 48px !important;
  }
  /deep/.van-picker-column__item {
    color: #1a1a1a;
  }
}

/deep/.right-txt {
  display: flex;
  align-items: center;
  line-height: normal !important;
}

.time-selected-card {
  // padding: 14.68px 15px;
  border-radius: 0 !important;
}

.last-time-card {
  position: relative;
  border-radius: 0 0 12px 12px;
  overflow: hidden;
}
.last-time-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  background: rgba(235, 235, 235, 1);
  width: 100%;
  height: 1px;
  -webkit-transform: scaleY(0.5);
  transform: scaleY(0.5);
  -webkit-transform-origin: 0 0;
  transform-origin: 0 0;
  z-index: 2;
}

/deep/.van-picker__frame::before {
  content: '时';
  display: block;
  font-size: 16px;
  color: #1a1a1a;
  position: absolute;
  left: 91px;
  top: 0.5px;
  height: 48px;
  line-height: 48px;
}

/deep/.van-picker__frame::after {
  content: '分';
  display: block;
  font-size: 16px !important;
  color: #1a1a1a;
  position: absolute;
  left: 248px;
  top: 0.5px;
  height: 48px;
  line-height: 48px;
  font-weight: bold !important;
  transform: scale(1);
}
</style>
