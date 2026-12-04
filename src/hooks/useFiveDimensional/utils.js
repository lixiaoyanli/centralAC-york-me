// 五维卡片图标
import SET_TEMPERATURE from '@/assets/images/fiveDimensional/setTemperature.png';
import WINDSPEED from '@/assets/images/fiveDimensional/windSpeed.png';
import HUMIDIFICATION from '@/assets/images/fiveDimensional/humidification.png';
import BG1_1 from '@/assets/images/fiveDimensional/BG1_1.svg';
import BG1_1_OFF from '@/assets/images/fiveDimensional/BG1_1_OFF.svg';
// 温度滑块
import TemperatureSlider from '@/components/fiveDimensional/TemperatureSlider.vue';
// 风速-有极
import WindSpeed from '@/components/fiveDimensional/WindSpeed.vue';
import { FUNCTION_CODE } from '@/constants/functionCode';
// 五维背景图-开机
import BG2_1 from '@/assets/images/fiveDimensionalBg/bg2_1.svg';
import BG2_2 from '@/assets/images/fiveDimensionalBg/bg2_2.svg';
import BG3_1 from '@/assets/images/fiveDimensionalBg/bg3_1.svg';
import BG3_2 from '@/assets/images/fiveDimensionalBg/bg3_2.svg';
import BG3_3 from '@/assets/images/fiveDimensionalBg/bg3_3.svg';
import BG4_1 from '@/assets/images/fiveDimensionalBg/bg4_1.svg';
import BG4_2 from '@/assets/images/fiveDimensionalBg/bg4_2.svg';
import BG4_3 from '@/assets/images/fiveDimensionalBg/bg4_3.svg';
import BG4_4 from '@/assets/images/fiveDimensionalBg/bg4_4.svg';
import BG5_1 from '@/assets/images/fiveDimensionalBg/bg5_1.svg';
import BG5_2 from '@/assets/images/fiveDimensionalBg/bg5_2.svg';
import BG5_3 from '@/assets/images/fiveDimensionalBg/bg5_3.svg';
import BG5_4 from '@/assets/images/fiveDimensionalBg/bg5_4.svg';
import BG5_5 from '@/assets/images/fiveDimensionalBg/bg5_5.svg';
// 五维背景图-关机
import BG2_1_OFF from '@/assets/images/fiveDimensionalBg/bg2_1_off.svg';
import BG2_2_OFF from '@/assets/images/fiveDimensionalBg/bg2_2_off.svg';
import BG3_1_OFF from '@/assets/images/fiveDimensionalBg/bg3_1_off.svg';
import BG3_2_OFF from '@/assets/images/fiveDimensionalBg/bg3_2_off.svg';
import BG3_3_OFF from '@/assets/images/fiveDimensionalBg/bg3_3_off.svg';
import BG4_1_OFF from '@/assets/images/fiveDimensionalBg/bg4_1_off.svg';
import BG4_2_OFF from '@/assets/images/fiveDimensionalBg/bg4_2_off.svg';
import BG4_3_OFF from '@/assets/images/fiveDimensionalBg/bg4_3_off.svg';
import BG4_4_OFF from '@/assets/images/fiveDimensionalBg/bg4_4_off.svg';
import BG5_1_OFF from '@/assets/images/fiveDimensionalBg/bg5_1_off.svg';
import BG5_2_OFF from '@/assets/images/fiveDimensionalBg/bg5_2_off.svg';
import BG5_3_OFF from '@/assets/images/fiveDimensionalBg/bg5_3_off.svg';
import BG5_4_OFF from '@/assets/images/fiveDimensionalBg/bg5_4_off.svg';
import BG5_5_OFF from '@/assets/images/fiveDimensionalBg/bg5_5_off.svg';
import VENTILATION_WINDSPEED from '@/assets/images/fiveDimensional/ventilationWindSpeed.png';
import CLOSE_VENTILATION from '@/assets/images/fiveDimensional/CloseVentilation.png';

export const BG_IMG = {
  BG1: [BG1_1],
  BG2: [BG2_1, BG2_2],
  BG3: [BG3_1, BG3_2, BG3_3],
  BG4: [BG4_1, BG4_2, BG4_3, BG4_4],
  BG5: [BG5_1, BG5_2, BG5_3, BG5_4, BG5_5],
  BG1_OFF: [BG1_1_OFF],
  BG2_OFF: [BG2_1_OFF, BG2_2_OFF],
  BG3_OFF: [BG3_1_OFF, BG3_2_OFF, BG3_3_OFF],
  BG4_OFF: [BG4_1_OFF, BG4_2_OFF, BG4_3_OFF, BG4_4_OFF],
  BG5_OFF: [BG5_1_OFF, BG5_2_OFF, BG5_3_OFF, BG5_4_OFF, BG5_5_OFF],
};
function reloadImg() {
  Object.keys(BG_IMG).forEach((v) => {
    const imgpreload = new Image();
    imgpreload.src = BG_IMG[v][0];
  });
}
// 预加载图片
reloadImg();
// 五维图片
export const FIVE_DIMENSIONAL_IMAGES = {
  setTemperature: SET_TEMPERATURE,
  windSpeed: WINDSPEED,
  windSpeedStepless: WINDSPEED,
  setHumidity: HUMIDIFICATION,
  humidificationSwitch: HUMIDIFICATION,
  ventilationWindSwitch: VENTILATION_WINDSPEED,
  closeVentilation: CLOSE_VENTILATION,
};

// 功能与组件对应关系
export const FUNCTIN_COMPONENTS_RELATIONSHIP = {
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES_2]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES_WATER]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES]: TemperatureSlider,
  [FUNCTION_CODE.TEMPERATURECONTROL_READONLY]: TemperatureSlider,
  [FUNCTION_CODE.WINDSPEED]: WindSpeed,
  [FUNCTION_CODE.WINDSPEED_READONLY]: WindSpeed,
};

export const WORKMODE_TYPE = {
  WIND: '0',
  HEAT: '1',
  COLD: '2',
  DEHUMI: '3',
  AUTO: '4',
};
export const WINDSPEED_TYPE = {
  SILENT: '1',
  LOW: '2',
  MEDIUM: '3',
  HIGH: '4',
};

export const WINDSPEED_CLASS = {
  // 有极风
  POLAR: 'POLAR',
  // 无极风
  APOLAR: 'APOLAR',
};
