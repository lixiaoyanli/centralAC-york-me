import dayjs from 'dayjs';

const state = {
  appStatus: {
    error: false,
    loading: true,
  },
  dateTime: {
    month: dayjs().month() + 1,
  },
  network: {
    connected: true,
    status: '1',
    wifiConnected: true,
    mobileDataConnected: false,
  },
  webViewInfo: {},
  // 设备信息
  deviceInfo: {
    detail: {},
  },
  // 编排数据
  deviceColumns: {},
  // 功能视图
  deviceFunctions: {},
  // 设备控制视图
  deviceControl: {},
  // 设备状态
  deviceStatus: {},
  // 天气
  weather: {},
  // 设备主页布局
  deviceHome: {
    layouts: {
      aiControl: {
        scrollTop: 0,
      },
    },
    currentTab: 1,
  },
  // 功能映射
  functionMap: {},
  // 状态映射
  stateMap: {},
  // 定时信息
  preTimerInfo: null,
  // 当前家庭信息
  currentHome: null,
  // 售后信息
  afterSale: null,
  // 移除设备ID
  removeDeviceId: null,
  // 地址服务
  addressServe: null,
  // PDF说明书代码
  pdfInstructionCode: null,
  // 快捷方式添加权限
  canShortAddShortcut: false,
  // 资源文件列表
  resourceFileList: [],
  // 云定时列表信息
  timedInfo: {},
  // 云定时全量列表缓存
  cloudTimerList: [],
  // 云定时24小时定时信息
  timedContent: {
    onTimed: {},
    offTimed: {},
  },
  // 故障信息
  faultInfo: null,
  // 快捷方式，内机集控器信息
  centerDeviceInfo: null,
  // ai是否是开机自启动，并且点击开机
  isAiGoodAirPowerOn: false,
  aiPopupInfo: {},
  // 云缓存数据
  allCloudCacheData: {},
};
export default state;
