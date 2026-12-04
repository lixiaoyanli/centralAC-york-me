import useDeviceFunctionView from '@/hooks/useDeviceFunctionView';
import functionCode from '@/constants/functionCode.js';
const {
  Stepless,
  WindSpeed,
  PrevDirectBlowDirectionLR,
  UDZoneWindSpeed,
  UDZoneUpWindThrottle,
  UDZoneDownWindThrottle,
  PrevDirectBlowDirection,
  LRZoneUDWindSpeed,
  LRZoneUDWindLeftThrottle,
  LRZoneUDWindRightThrottle,
  LRZoneLRWindSpeed,
  LRZoneLRWindLeftAngle,
  LRZoneLRWindRightAngle,
  HeatExchangerTime,
  FilterScreenTime,
} = functionCode;
//风量
export function getWindSpeed() {
  const { windSpeed: fv, autoWind: fs } = useDeviceFunctionView(WindSpeed);
  if (fv && fv.support !== false && fs && fs.support !== false) {
    const {
      state: { status: speedValue },
      actions: { changeStatus: changeWindSpeed },
    } = fv;
    const {
      state: { status: autoWindValue },
      actions: { changeStatus: changeAutoSpeed },
    } = fs;
    return {
      speedValue,
      autoWindValue,
      changeWindSpeed,
      changeAutoSpeed,
    };
  }
  return {};
}
//上下防直吹
export function getPrevDirectBlowDirection() {
  const { prevDirectBlowDirection: fv } = useDeviceFunctionView(PrevDirectBlowDirection);
  if (fv && fv.support !== false) {
    const {
      state: { status: directValue },
    } = fv;
    return {
      directValue,
    };
  }
  return {};
}
//左右防直吹
export function getPrevDirectBlowDirectionLR() {
  const { prevDirectBlowDirectionLR: fv } = useDeviceFunctionView(PrevDirectBlowDirectionLR);
  if (fv && fv.support !== false) {
    const {
      state: { status: directValue },
    } = fv;
    return {
      directValue,
    };
  }
  return {};
}
//上下风tab风速
export function getLRZoneUDWindSpeed() {
  const { lrZoneudWindSpeed: fv } = useDeviceFunctionView(LRZoneUDWindSpeed);
  if (fv && fv.support !== false) {
    const {
      state: { status: speedValue },
      actions: { changeStatus: changeWindSpeed },
    } = fv;
    return {
      speedValue,
      changeWindSpeed,
    };
  }
  return {};
}
//无极风
export function useWindSpeedStepless() {
  const { windSpeedStepless: fv, autoWind: fs } = useDeviceFunctionView(Stepless);
  if (fv && fv.support !== false && fs && fs.support !== false) {
    const {
      state: { status: speedValue },
      actions: { changeStatusThro: changeWindSpeed },
    } = fv;
    const {
      state: { status: autoWindValue },
      actions: { changeStatusThro: changeAutoSpeed },
    } = fs;
    return {
      speedValue,
      autoWindValue,
      changeWindSpeed,
      changeAutoSpeed,
    };
  }
  return {};
}
//上下风tab 左侧
export function getLRZoneUDWindLeftThrottle() {
  const { lrZoneudWindleftThrottle: fv } = useDeviceFunctionView(LRZoneUDWindLeftThrottle);
  if (fv && fv.support !== false) {
    const {
      state: { status: leftVaule },
      actions: { changeStatusThro: changeLeftVaule },
    } = fv;
    return {
      leftVaule,
      changeLeftVaule,
    };
  }
  return {};
}
//上下风tab 右侧

export function getLRZoneUDWindRightThrottle() {
  const { lrZoneudWindRightThrottle: fv } = useDeviceFunctionView(LRZoneUDWindRightThrottle);
  if (fv && fv.support !== false) {
    const {
      state: { status: rightVaule },
      actions: { changeStatusThro: changeRightVaule },
    } = fv;
    return {
      rightVaule,
      changeRightVaule,
    };
  }
  return {};
}
//左右tab风速
export function getLRZoneLRWindSpeed() {
  const { lrZonelrWindSpeed: fv } = useDeviceFunctionView(LRZoneLRWindSpeed);
  if (fv && fv.support !== false) {
    const {
      state: { status: speedValue },
      actions: { changeStatus: changeWindSpeed },
    } = fv;
    return {
      speedValue,
      changeWindSpeed,
    };
  }
  return {};
}
//左右风tab 左侧
export function getLRZoneLRWindLeftAngle() {
  const { lrZonelrWindLeftAngle: fv } = useDeviceFunctionView(LRZoneLRWindLeftAngle);
  if (fv && fv.support !== false) {
    const {
      state: { status: leftVaule },
      actions: { changeStatusThro: changeLeftVaule },
    } = fv;
    return {
      leftVaule,
      changeLeftVaule,
    };
  }
  return {};
}
//左右风tab 右侧

export function getLRZoneLRWindRightAngle() {
  const { lrZonelrWindRightAngle: fv } = useDeviceFunctionView(LRZoneLRWindRightAngle);
  if (fv && fv.support !== false) {
    const {
      state: { status: rightVaule },
      actions: { changeStatusThro: changeRightVaule },
    } = fv;
    return {
      rightVaule,
      changeRightVaule,
    };
  }
  return {};
}
//lw风速
export function getUDZoneWindSpeed() {
  const { udZoneWindSpeed: fv } = useDeviceFunctionView(UDZoneWindSpeed);
  if (fv && fv.support !== false) {
    const {
      state: { status: speedValue },
      actions: { changeStatusThro: changeWindSpeed },
    } = fv;
    return {
      speedValue,
      changeWindSpeed,
    };
  }
  return {};
}
//lw上
export function getUDZoneUpWindThrottle() {
  const { udZoneupWindThrottle: fv } = useDeviceFunctionView(UDZoneUpWindThrottle);
  if (fv && fv.support !== false) {
    const {
      state: { status: windValueTop },
      actions: { changeStatusThro: changeWindSpeedTop },
    } = fv;
    return {
      windValueTop,
      changeWindSpeedTop,
    };
  }
  return {};
}
//lw下
export function getUDZoneDownWindThrottle() {
  const { udZonedownWindThrottle: fv } = useDeviceFunctionView(UDZoneDownWindThrottle);
  if (fv && fv.support !== false) {
    const {
      state: { status: windValueBottom },
      actions: { changeStatusThro: changeWindSpeedBottom },
    } = fv;
    return {
      windValueBottom,
      changeWindSpeedBottom,
    };
  }
  return {};
}
//换热器时间
export function getHeatExchangerResetTime() {
  const { heatExchangerTime: fv } = useDeviceFunctionView(HeatExchangerTime);
  if (fv && fv.support !== false) {
    const {
      state: { status: heatTime },
    } = fv;
    return {
      heatTime,
    };
  }
  return {};
}

//滤网时间
export function getAirTime() {
  const { filterScreenTime: fv } = useDeviceFunctionView(FilterScreenTime);
  if (fv && fv.support !== false) {
    const {
      state: { status: airTime },
    } = fv;
    return {
      airTime,
    };
  }
  return {};
}
