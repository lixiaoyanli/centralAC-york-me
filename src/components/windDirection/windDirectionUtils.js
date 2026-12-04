import Wind3dOff from '@/assets/images/windDirection/3dWind/3dWind_white.png';
import Wind3dOn from '@/assets/images/windDirection/3dWind/3dWind.png';
import upDownWind from '@/assets/images/windDirection/upDownWind.png';
import LeftRightWindOff from '@/assets/images/modes/auto.png';
import LeftRightWindOn from '@/assets/images/modes/auto_white.png';

// 上下风和左右风卡片图标
import upDownWindBlack from '@/assets/images/windDirection/upDownWindlevel7/icon_up_down_black.png';
import upDownWindWhite from '@/assets/images/windDirection/upDownWindlevel7/icon_up_down_white.png';
import leftRightWindBlack from '@/assets/images/windDirection/LRImg_7/icon_left_right_black.png';
import leftRightWindWhite from '@/assets/images/windDirection/LRImg_7/icon_left_right_white.png';

// 上下风7段导入图片
import upDownAuto from '@/assets/images/windDirection/upDownWindlevel7/upDownAuto.png';
import upDown1 from '@/assets/images/windDirection/upDownWindlevel7/upDown1.png';
import upDown2 from '@/assets/images/windDirection/upDownWindlevel7/upDown2.png';
import upDown3 from '@/assets/images/windDirection/upDownWindlevel7/upDown3.png';
import upDown4 from '@/assets/images/windDirection/upDownWindlevel7/upDown4.png';
import upDown5 from '@/assets/images/windDirection/upDownWindlevel7/upDown5.png';
import upDown6 from '@/assets/images/windDirection/upDownWindlevel7/upDown6.png';
import upDown7 from '@/assets/images/windDirection/upDownWindlevel7/upDown7.png';

import upDownAutoActive from '@/assets/images/windDirection/upDownWindlevel7/upDownAutoActive.png';
import upDownActive1 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive1.png';
import upDownActive2 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive2.png';
import upDownActive3 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive3.png';
import upDownActive4 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive4.png';
import upDownActive5 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive5.png';
import upDownActive6 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive6.png';
import upDownActive7 from '@/assets/images/windDirection/upDownWindlevel7/upDownActive7.png';

import upDownActiveAutoW from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveAutoW.png';
import upDownActiveW1 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW1.png';
import upDownActiveW2 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW2.png';
import upDownActiveW3 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW3.png';
import upDownActiveW4 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW4.png';
import upDownActiveW5 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW5.png';
import upDownActiveW6 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW6.png';
import upDownActiveW7 from '@/assets/images/windDirection/upDownWindlevel7/upDownActiveW7.png';
// 上下风5段图标
import upDownAuto_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownAuto.png';
import upDown1_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDown1.png';
import upDown2_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDown2.png';
import upDown3_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDown3.png';
import upDown4_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDown4.png';
import upDown5_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDown5.png';

import upDownAutoActive_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownAutoActive.png';
import upDownActive1_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActive1.png';
import upDownActive2_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActive2.png';
import upDownActive3_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActive3.png';
import upDownActive4_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActive4.png';
import upDownActive5_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActive5.png';

import upDownActiveAutoW_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActiveAutoW.png';
import upDownActiveW1_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActiveW1.png';
import upDownActiveW2_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActiveW2.png';
import upDownActiveW3_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActiveW3.png';
import upDownActiveW4_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActiveW4.png';
import upDownActiveW5_leve5 from '@/assets/images/windDirection/upDownWindlevel5/upDownActiveW5.png';

// 上下风导入图片

import native from '@aiot-jhk/native';
import { getAIoTApiParams, getPayloadParams } from '@/utils/global';

export const WindDirectionTypeOfMap = {
  '3DWindSwitchOn': Wind3dOn,
  '3DWindSwitchOff': Wind3dOff,
  // 'windThrottleOn': UpDownWindOn,
  // 'windThrottleOff': UpDownWindOff,
  leftRightWindAngleOn: LeftRightWindOn,
  leftRightWindAngleOff: LeftRightWindOff,
  UpDownWin: upDownWind,
  // 上下风卡片图标
  upDownWindBlack: upDownWindBlack,
  upDownWindWhite: upDownWindWhite,
  // 左右风卡片图标
  leftRightWindBlack: leftRightWindBlack,
  leftRightWindWhite: leftRightWindWhite,
};
/**
 * 上下风图标
 * string : [默认图标，激活图标，激活白色图片]
 * 七段方向图标
 */
export const upDownWindIcon = {
  Auto: [upDownAuto, upDownAutoActive, upDownActiveAutoW],
  SweapAngle1: [upDown1, upDownActive1, upDownActiveW1],
  SweapAngle2: [upDown2, upDownActive2, upDownActiveW2],
  SweapAngle3: [upDown3, upDownActive3, upDownActiveW3],
  SweapAngle4: [upDown4, upDownActive4, upDownActiveW4],
  SweapAngle5: [upDown5, upDownActive5, upDownActiveW5],
  SweapAngle6: [upDown6, upDownActive6, upDownActiveW6],
  SweapAngle7: [upDown7, upDownActive7, upDownActiveW7],
};
// 五段方向图标
export const upDownWindIconLevel5 = {
  Auto: [upDownAuto_leve5, upDownAutoActive_leve5, upDownActiveAutoW_leve5],
  SweapAngle1: [upDown1_leve5, upDownActive1_leve5, upDownActiveW1_leve5],
  SweapAngle2: [upDown2_leve5, upDownActive2_leve5, upDownActiveW2_leve5],
  SweapAngle3: [upDown3_leve5, upDownActive3_leve5, upDownActiveW3_leve5],
  SweapAngle4: [upDown4_leve5, upDownActive4_leve5, upDownActiveW4_leve5],
  SweapAngle5: [upDown5_leve5, upDownActive5_leve5, upDownActiveW5_leve5],
};
// 上下风对应选项
const upDownWindModeCache = {};
// 获取产品的模式关联功能的详细参数配置
export function getModesFunctions(modeCode = '', functionCode = '') {
  if (upDownWindModeCache[modeCode]) {
    return Promise.resolve(upDownWindModeCache[modeCode]);
  }
  return getModesFunctionsFun([modeCode])
    .then(({ data }) => {
      if (data?.payload?.status === 'SUCCESS') {
        const functions = data?.payload?.modes?.[0]?.functions || [];
        const fun = functions.find((func) => func.code === functionCode);
        upDownWindModeCache[modeCode] = fun?.attributes?.[0]?.value;
        return upDownWindModeCache[modeCode];
      }
      return;
    })
    .catch((e) => {
      console.log(e);
      return;
    });
}

export function getModesFunctionsFun(modeCodes = []) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/function/getModesFunctions',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        ...getPayloadParams(),
        modeCodes,
      },
    },
  });
}
