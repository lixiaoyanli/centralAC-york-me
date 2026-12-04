<template>
  <Button :class="['common-button', isPopupCard ? 'popup-card-btn' : '']" @click="clickBtn">
    <div
      class="windspeed-div"
      :class="{
        'close-color': btnValue,
        'btn-bg-off': !powerOnOff,
      }"
    >
      <img class="btn-img" :src="btnImg" />
    </div>

    <div class="btn-text" :class="{ 'btn-text-active': !btnValue }">
      {{ btnText }}
    </div>
  </Button>
</template>
<script setup>
defineProps({
  powerOnOff: {
    type: Boolean,
    default: true,
  },
  btnValue: {
    type: Boolean,
    default: true,
  },
  btnText: {
    type: String,
    default: '',
  },
  btnImg: {
    type: String,
    default: '',
  },
  isPopupCard: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['clickBtn']);
const clickBtn = () => {
  emit('clickBtn');
};
</script>
<style lang="less" scoped>
.common-button {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  .windspeed-div {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: linear-gradient(180deg, #f2c585 0%, #d19744 100%);
    .btn-img {
      width: 30px;
      height: 30px;
    }
  }
  .btn-text {
    height: 16px;
    line-height: 16px;
    margin-top: 5px;
    font-family: @PingFangSC-Regular;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.9);
    letter-spacing: 0;
    text-align: center;
    font-weight: 400;

    &.btn-text-active {
      color: #fff;
    }
  }
  .close-color,
  .btn-bg-off {
    background: rgba(255, 255, 255, 0.05);
    border: none;
  }
}

.popup-card-btn {
  .btn-text {
    color: #666666;
  }

  .close-color,
  .btn-bg-off {
    background: #ffffff;
  }

  .windspeed-div {
    box-shadow: 0px 6px 10px 0px rgba(0, 0, 0, 0.1);
  }
}
</style>
