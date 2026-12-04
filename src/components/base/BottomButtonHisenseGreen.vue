<template>
  <div class="bottom-button">
    <div
      class="button-box"
      :class="{
        'disable-opacity': isDisable,
        'button-box-white': showWhiteColor,
      }"
      @click.stop="emit('bottomBtnClick')"
    >
      <div
        class="button-name"
        :class="{
          'button-name-black': showWhiteColor,
          'disable-opacity': isDisable,
        }"
      >
        {{ buttonName }}
      </div>
    </div>
    <div class="ios-safe-bottom" />
  </div>
</template>
<script setup>
defineProps({
  buttonName: {
    type: String,
    default: '',
  },
  isDisable: {
    type: Boolean,
    default: false,
  },
  showWhiteColor: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['bottomBtnClick']);
</script>
<style lang="less">
.bottom-button {
  padding: 10px 20px 20px;
}
.button-box {
  height: 50px;
  line-height: 50px;
  text-align: center;
  background-image: linear-gradient(-79deg, #13bdc0 0%, #22cacd 96%);
  box-shadow: 0px 11px 22px 0px rgba(24, 193, 194, 0.13);
  border-radius: 31px;
  border: 1px solid rgba(0, 0, 0, 0);
}
.button-name {
  font-family: @PingFangSC-Medium;
  font-size: 15px;
  color: #ffffff;
  letter-spacing: 0;
  font-weight: 500;
}
.disable-opacity {
  opacity: 0.5;
}
.button-box-white {
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(204, 204, 204, 1);
}
.button-name-black {
  color: #666666;
}
</style>
