import _global from '@/utils/global';
import { computed } from 'vue';
import { PRODUCTCODE } from './functionCode';
import { CATEGORY_CODE, isCentralController, isWaterModule } from './commonConstants';
import store from '@/store';

export const STORAGE_CLEAN_NAME = 'storage_clean_version';
const picUrlPath = window.APP_CONFIG.VUE_APP_STATIC_FILE_PATH;
const categoryCode = _global.data?.query?.categoryCode;
const productCode = _global.data?.query?.productCode;
const { nickname, room } = _global.data.deviceInfo.detail ?? {};
const getResourceUrls = _global?.data?.deviceInfo?.detail?.product?.smallIcon;
const defaultPic = picUrlPath + '/airconditioner/setting_icon.png';
const devFamilyName = computed(() => {
  return store.state?.homeDetail?.name;
});
// 设备图片、设备名称、所属家庭、所属房间
const { devName, devFamily, devRoom, icon, versions } = {
  devName: nickname,
  devFamily: devFamilyName.value,
  devRoom: room && room.name,
  icon: getResourceUrls || defaultPic,
  versions: window.APP_CONFIG.VUE_APP_VERSION,
};
const subTitle = devFamily + (devRoom ? ' | ' + devRoom : '');
// 所属设备
const deviceNum = _global.data.deviceInfo.detail?.comModuleId;

// 判断是否是空气盒子设备
const isAirBoxDevice = computed(() => store.getters.isAirBoxDevice);

// 空调滤网是否显示（空气盒子和水模块都不展示）
const isShowAirClean = computed(() => {
  return !isAirBoxDevice.value && !isWaterModule();
});

const isWireController = computed(() => {
  // 必须是线控器接入的设备，且支持指示灯/背光亮度/触摸音功能
  return !isCentralController();
});
const threePhaseCoupler = categoryCode === CATEGORY_CODE.threePhaseCoupler;
// 是否是虚拟设备
const isVirtualDevice = computed(() => store.getters.isVirtualDevice);
/**
 * 快捷方式展示条件
 * 1、canShortAddShortcut为true
 * 2、非虚拟设备（是否是虚拟设备 isVirtualDevice）
 */
const canShortAddShortcut = !store.state.canShortAddShortcut || isVirtualDevice.value;

// 判断是否展示IMEI码
const IMEIConfig = [
  {
    categoryCode: CATEGORY_CODE.centralAC_hitachi,
    productCode: '',
  },
  {
    categoryCode: CATEGORY_CODE.wifi_line_controller,
    productCode: '',
  },
  {
    categoryCode: CATEGORY_CODE.FRESHAIRSYSTEM,
    productCode: PRODUCTCODE.HITACHIDCFS,
  },
];
const isHideIMEI = IMEIConfig.some((i) => {
  if (i.productCode === '') {
    return i.categoryCode === categoryCode;
  } else {
    return i.categoryCode === categoryCode && i.productCode === productCode;
  }
});
const settings = {
  settingMenu: [
    {
      title: devName,
      subTitle: subTitle,
      isShowArrow: !isVirtualDevice.value,
      isHide: false,
      icon: icon,
      innerHeight: '100px',
      urlName: 'JumpToNative',
    },
  ],
  lineController: [
    {
      title: '控制器设置',
      isHide: !isWireController.value,
      isShowArrow: true,
      isRadiusAll: true,
      urlName: 'lineController',
      showRightArrow: true,
    },
  ],
  airClean: [
    {
      title: '空调滤网',
      isHide: !isShowAirClean.value,
      isShowArrow: true,
      urlName: 'FilterDetailPage',
      showRightArrow: true,
    },
  ],
  settingBottom: [
    // {
    //   title:
    //     categoryCode === CATEGORYCODE.FRESHAIRSYSTEM
    //       ? '新风机滤网'
    //       : '空调滤网',
    //   isHide: !isCleanStatus.value,
    //   isShowArrow: true,
    //   urlName: 'FilterDetailPage',
    // },
    {
      title: '所属设备IMEI码',
      isHide: isHideIMEI,
      isShowArrow: false,
      info: deviceNum,
      isRadiusBottom: true,
    },
    {
      title: '一键报修',
      isHide: threePhaseCoupler,
      isShowArrow: true,
      isRadiusTop: true,
      urlName: 'fixService',
    },
    {
      title: '添加快捷方式',
      isHide: canShortAddShortcut,
      urlName: 'shortcut',
    },
    {
      title: '智控页版本号',
      isHide: false,
      isShowArrow: false,
      info: versions,
      isRadiusBottom: true,
      className: STORAGE_CLEAN_NAME,
    },
  ],
  status: [
    picUrlPath + '/airconditioner/completed_normal.png',
    picUrlPath + '/airconditioner/warn_tip.png',
    picUrlPath + '/airconditioner/examing_fresh.png',
  ],
};

export default settings;
