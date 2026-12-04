<template>
  <div class="content">
    <div class="saofeng" />

    <div>
      <span>离线</span>
      <van-switch :value="onlineOnOff" :active-value="onlineOnOption.value" :inactive-value="onlineOffOption.value" />
      <span>在线</span>
    </div>

    <div>
      <span>关机</span>
      <van-switch
        :value="powerOnOff"
        :active-value="powerOnOption.value"
        :inactive-value="powerOffOption.value"
        @change="changePowerOnOff"
      />
      <span>开机</span>
    </div>

    <p>运行模式: {{ currentMode.name }}</p>
    <van-radio-group :value="workMode">
      <van-radio
        v-for="workModeOption in workModeOptions"
        :key="workModeOption.value"
        :name="workModeOption.value"
        @click="changeWorkMode(workModeOption.value)"
      >
        {{ workModeOption.name }}
      </van-radio>
    </van-radio-group>

    <p>设置温度: {{ setTemperature }}{{ setTemperatureInfo.unit }}</p>
    <van-slider
      :value="setTemperature"
      :max="setTemperatureInfo.max"
      :min="setTemperatureInfo.min"
      :step="setTemperatureInfo.step"
      @change="changeTemperature"
    />
  </div>
</template>
<script setup>
import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';

const {
  onlineStatus: {
    state: { status: onlineOnOff, truthyOption: onlineOnOption, falsyOption: onlineOffOption },
  },
} = useDeviceFunctionView('connector.device.function.Online');
console.log('计算属性 onlineOnOff', onlineOnOff);
console.log('计算属性 onlineOnOption', onlineOnOption);
console.log('计算属性 onlineOffOption', onlineOffOption);

const {
  powerStatus: {
    state: { status: powerOnOff, truthyOption: powerOnOption, falsyOption: powerOffOption },
    actions: { changeStatus: changePowerOnOff },
  },
} = useDeviceFunctionView('connector.device.function.PowerControl');
console.log('计算属性 powerOnOff', powerOnOff);
console.log('计算属性 powerOnOption', powerOnOption);
console.log('计算属性 powerOffOption', powerOffOption);

const {
  workMode: {
    state: { status: workMode, currentOption: currentMode, options: workModeOptions },
    actions: { changeStatus: changeWorkMode },
  },
} = useDeviceFunctionView('connector.device.function.Modes');
console.log('计算属性 workMode', workMode);
console.log('计算属性 currentMode', currentMode);
console.log('计算属性 workModeOptions', workModeOptions);

const {
  setTemperature: {
    state: { status: setTemperature, statusInfo: setTemperatureInfo },
    actions: { changeStatus: changeTemperature },
  },
} = useDeviceFunctionView('connector.device.function.TemperatureControl');
console.log('计算属性 setTemperature', setTemperature);
console.log('计算属性 setTemperatureInfo', setTemperatureInfo);

// 计算动画
console.log(
  new Array(36).fill(0).reduce((acc, _item, index) => {
    const idx = index;
    const p = parseFloat(((100 / 36) * index).toFixed(2));
    const tp = `${p}% {background-position-x: ${375 * idx}px;}`;
    return acc + tp;
  }, ''),
);
</script>
<style lang="less" scoped>
.saofeng {
  width: 375px;
  height: 250px;
  background-image: url('~@/assets/images/sprite_saofeng.png');
  animation: sao-feng 2s steps(1) 0s infinite alternate;
  background-size: 13500px 250px;
  background-position: 0 0;
}

@keyframes sao-feng {
  0% {
    background-position-x: 0px;
  }
  2.78% {
    background-position-x: 375px;
  }
  5.56% {
    background-position-x: 750px;
  }
  8.33% {
    background-position-x: 1125px;
  }
  11.11% {
    background-position-x: 1500px;
  }
  13.89% {
    background-position-x: 1875px;
  }
  16.67% {
    background-position-x: 2250px;
  }
  19.44% {
    background-position-x: 2625px;
  }
  22.22% {
    background-position-x: 3000px;
  }
  25% {
    background-position-x: 3375px;
  }
  27.78% {
    background-position-x: 3750px;
  }
  30.56% {
    background-position-x: 4125px;
  }
  33.33% {
    background-position-x: 4500px;
  }
  36.11% {
    background-position-x: 4875px;
  }
  38.89% {
    background-position-x: 5250px;
  }
  41.67% {
    background-position-x: 5625px;
  }
  44.44% {
    background-position-x: 6000px;
  }
  47.22% {
    background-position-x: 6375px;
  }
  50% {
    background-position-x: 6750px;
  }
  52.78% {
    background-position-x: 7125px;
  }
  55.56% {
    background-position-x: 7500px;
  }
  58.33% {
    background-position-x: 7875px;
  }
  61.11% {
    background-position-x: 8250px;
  }
  63.89% {
    background-position-x: 8625px;
  }
  66.67% {
    background-position-x: 9000px;
  }
  69.44% {
    background-position-x: 9375px;
  }
  72.22% {
    background-position-x: 9750px;
  }
  75% {
    background-position-x: 10125px;
  }
  77.78% {
    background-position-x: 10500px;
  }
  80.56% {
    background-position-x: 10875px;
  }
  83.33% {
    background-position-x: 11250px;
  }
  86.11% {
    background-position-x: 11625px;
  }
  88.89% {
    background-position-x: 12000px;
  }
  91.67% {
    background-position-x: 12375px;
  }
  94.44% {
    background-position-x: 12750px;
  }
  97.22% {
    background-position-x: 13125px;
  }
}
</style>
