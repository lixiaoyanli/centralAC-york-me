import { map as $LoMap, padStart as $LoPadStart } from 'lodash-es';
import dayjs from 'dayjs';
import { COMMAND } from '@/constants/functionCode';
function parseRange(range) {
  const ranges = range.slice(1, -1).split(','); //    "value": "[10.00,100.0]",
  let demicalLength = 0;
  if (ranges[0] && ranges[0].indexOf('.') > -1) {
    const [, demical] = ranges[0].split('.');
    demicalLength = demical.length;
  }
  const [min, max] = $LoMap(ranges, (r) => parseFloat(r));
  if (demicalLength) {
    const stepDemical = $LoPadStart('1', demicalLength, '0');
    return {
      min,
      max,
      step: parseFloat(`0.${stepDemical}`),
      demicalLength,
    };
  }
  return {
    min,
    max,
    step: 1,
    demicalLength: 0,
  };
}
function getCurrentTime() {
  const now = dayjs().format('HH:mm');
  return now;
}
const POWERINFO = [
  {
    leftValue: '定时开机',
    isTop: true,
    rightType: 2,
    status: '1',
  },
  {
    leftValue: '定时关机',
    rightType: 2,
    status: '2',
  },
  {
    leftValue: '定时开关机',
    isBottom: true,
    rightType: 2,
    status: '3',
  },
];
const EXECUTEINFO = [
  {
    rightValue: '请选择',
    isTop: true,
    rightType: 1,
  },
  {
    rightValue: '请选择',
    leftValue: '定时关机',
    rightType: 1,
  },
  {
    rightValue: '请选择',
    isBottom: true,
    rightType: 1,
  },
];
const REPEATCHOISE = [
  {
    leftValue: '仅一次',
    isTop: true,
    rightType: 2,
    status: '1',
  },
  {
    leftValue: '每天',
    rightType: 2,
    status: '2',
    value: '1,2,3,4,5,6,7',
  },
  {
    leftValue: '工作日',
    rightType: 2,
    status: '3',
    value: '1,2,3,4,5',
  },
  {
    leftValue: '周末',
    rightType: 2,
    status: '4',
    value: '6,7',
  },
  {
    leftValue: '自定义',
    isBottom: true,
    rightType: 2,
    status: '5',
  },
];
// 快捷定时显示的字段
const POWER_ON_OFF = {
  0: '定时关机',
  1: '定时开机',
};
const DAILYTYPE = {
  ALLWEEK: '1,2,3,4,5,6,7',
  WORKDAY: '1,2,3,4,5',
  RESTDAY: '6,7',
};
const REPEATTYPE = {
  ONLYONE: '1',
  EVERYDAY: '2',
  WORKDAY: '3',
  RESTDAT: '4',
  CUSTOM: '5',
};
const TIME_SELECT_COLUMNS = ['请选择'];
const POWERSTATUS = {
  OPEN: '1',
  CLOSE: '2',
  MIX: '3',
};
const WEEKLIST = ['一', '二', '三', '四', '五', '六', '日'];
const WEEKINFO = WEEKLIST.map((ele, index) => {
  return {
    name: ele,
    isSelect: false,
    id: index,
  };
});
const FUNCTIONCPDE = {
  POWER: 'connector.device.command.Power',
};
const EXECUTECOMMOND = [
  {
    name: '空调',
    code: COMMAND.SetTemperature,
    isShow: true, //是否展示根据接口返回
    isSelect: true, //是否选中
    relatedInfo: {}, //关联的指令信息
    logName: 'dstemp',
    realtedCode: [COMMAND.SetTemperature], //关联的指令command
  },
  {
    name: '新风',
    code: COMMAND.SetVentilationWindSwitch,
    isSelect: false,
    isShow: true,
    relatedInfo: {},
    logName: 'dsxffs',
    realtedCode: [COMMAND.SetVentilationWindSpeed, COMMAND.SetVentilationWindSpeedStepless],
  },
  {
    name: '净化',
    code: COMMAND.SetCleanerPower,
    isSelect: false,
    isShow: true,
    relatedInfo: {},
    logName: 'dsjhfs',
    realtedCode: [COMMAND.SetCleanerWindSpeed, COMMAND.SetCleanerWindSpeedLess],
  },
];
export {
  DAILYTYPE,
  POWERINFO,
  POWER_ON_OFF,
  TIME_SELECT_COLUMNS,
  WEEKINFO,
  EXECUTEINFO,
  REPEATCHOISE,
  parseRange,
  getCurrentTime,
  REPEATTYPE,
  POWERSTATUS,
  FUNCTIONCPDE,
  EXECUTECOMMOND,
  COMMAND,
};
