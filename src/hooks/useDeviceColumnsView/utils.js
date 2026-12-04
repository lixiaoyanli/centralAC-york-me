import { find as $LoFind } from 'lodash-es';
// 5701-消息栏目组件
import NotifyPage from '@/components/notifyPage/NotifyPage.vue';
// 5702-顶部拟物图组件
import DevicePicture from '@/components/deviceStatus/DevicePicture.vue';
// 5703-设备状态组件
import DeviceStatus from '@/components/deviceStatus/DeviceStatus.vue';
// 5704-二维功能组件
import FiveDimensionalColumn from '@/components/fiveDimensional/FiveDimensionalColumn.vue';
// 5705-开关机栏目
import PowerStatusColumn from '@/components/powerStatus/PowerStatusColumn';
// 5706-模式栏目
import WorkModes from '@/components/workModes/WorkModes';
// 5707 风向设定
import WindDirectionColumn from '@/components/windDirection/WindDirectionColumn.vue';
// 5708 附加功能
import AdditionalFunction from '@/components/additionalFunction/AdditionalFunction.vue';
import DeviceOnlineStatus from '@/components/deviceStatus/DeviceOnlineStatus.vue';
// 5709 AI场景
import MoreService from '@/components/MoreService.vue';
// 5712 人感
import HumanPresence from '@/components/humanPresence/HumanPresence.vue';
// 5714 运行统计
import RunningStatus from '@/components/runningStatus/RunningStatus.vue';
// 7061 温度栏目
import TemperatureColumns from '@/components/temperatureSlider/TemperatureColumns.vue';
// 7130-york 空气盒子首页设置
import AirBoxSettingsColumn from '@/components/airBoxSettings/AirBoxSettingsColumn.vue';

/**
 * templateId:
 * 中央空调: 570x
 * 新风线控器：700x
 * 三相耦合器：597x
 * 户水WiFi线控器: 705x
 * 红焰： 7051~7058
 * 哈利总开关：不配置组件显示
 */

// 五维templateId, ！！增加五维栏目时，请同时增加到FIVE_DIMENSIONAL_COLUMNS中
export const FIVE_DIMENSIONAL_COLUMNS = ['5704', '7004', '7054', '7104', '7124'];
export const TEMPLATES = [
  //消息栏目
  {
    templateId: '5701',
    relatedComponent: NotifyPage,
  },
  {
    templateId: '7001',
    relatedComponent: NotifyPage,
  },
  {
    templateId: '7051',
    relatedComponent: NotifyPage,
  },
  {
    templateId: '7101',
    relatedComponent: NotifyPage,
  },
  {
    templateId: '7121',
    relatedComponent: NotifyPage,
  },
  // 顶部拟物图
  {
    templateId: '5702',
    relatedComponent: DevicePicture,
  },
  {
    templateId: '5971',
    relatedComponent: DevicePicture,
  },
  {
    templateId: '7002',
    relatedComponent: DevicePicture,
  },
  {
    templateId: '7052',
    relatedComponent: DevicePicture,
  },
  {
    templateId: '7102',
    relatedComponent: DevicePicture,
  },
  {
    templateId: '7122',
    relatedComponent: DevicePicture,
  },
  // 空调状态
  // {
  //   templateId: '5703',
  //   relatedComponent: DeviceStatus,
  // },
  {
    templateId: '5972',
    relatedComponent: DeviceOnlineStatus,
  },
  {
    templateId: '7003',
    relatedComponent: DeviceStatus,
  },
  // {
  //   templateId: '7053',
  //   relatedComponent: DeviceStatus,
  // },
  // {
  //   templateId: '7103',
  //   relatedComponent: DeviceStatus,
  // },
  // {
  //   templateId: '7123',
  //   relatedComponent: DeviceStatus,
  // },
  // 温度、风速
  {
    templateId: '5704',
    relatedComponent: FiveDimensionalColumn,
  },
  {
    templateId: '7004',
    relatedComponent: FiveDimensionalColumn,
  },
  {
    templateId: '7054',
    relatedComponent: FiveDimensionalColumn,
  },
  {
    templateId: '7104',
    relatedComponent: FiveDimensionalColumn,
  },
  {
    templateId: '7124',
    relatedComponent: FiveDimensionalColumn,
  },
  // 公共页面分割栏
  {
    templateId: '5039',
    relatedComponent: '',
  },
  // 开关机栏目
  {
    templateId: '5705',
    relatedComponent: PowerStatusColumn,
  },
  {
    templateId: '7005',
    relatedComponent: PowerStatusColumn,
  },
  {
    templateId: '7055',
    relatedComponent: PowerStatusColumn,
  },
  {
    templateId: '7105',
    relatedComponent: PowerStatusColumn,
  },
  {
    templateId: '7125',
    relatedComponent: PowerStatusColumn,
  },
  // 模式栏目
  {
    templateId: '5706',
    relatedComponent: WorkModes,
  },
  {
    templateId: '7006',
    relatedComponent: WorkModes,
  },
  {
    templateId: '7056',
    relatedComponent: WorkModes,
  },
  {
    templateId: '7106',
    relatedComponent: WorkModes,
  },
  {
    templateId: '7126-york',
    relatedComponent: WorkModes,
  },
  // 风向设定
  {
    templateId: '5707',
    relatedComponent: WindDirectionColumn,
  },
  {
    templateId: '7007',
    relatedComponent: WindDirectionColumn,
  },
  {
    templateId: '7057',
    relatedComponent: WindDirectionColumn,
  },
  {
    templateId: '7107',
    relatedComponent: WindDirectionColumn,
  },
  {
    templateId: '7127',
    relatedComponent: WindDirectionColumn,
  },
  // 人感
  {
    templateId: '5712',
    relatedComponent: HumanPresence,
  },
  // 运行统计
  {
    templateId: '5714',
    relatedComponent: RunningStatus,
  },
  // 附加功能
  {
    templateId: '5708',
    relatedComponent: AdditionalFunction,
  },
  {
    templateId: '7008',
    relatedComponent: AdditionalFunction,
  },
  // 空气盒子控制栏目（约克小方空气盒子）
  {
    templateId: '5754',
    relatedComponent: AirBoxSettingsColumn,
  },
  {
    templateId: '7058',
    relatedComponent: AdditionalFunction,
  },
  {
    templateId: '7108',
    relatedComponent: AdditionalFunction,
  },
  {
    templateId: '7128',
    relatedComponent: AdditionalFunction,
  },
  {
    // AI场景统一
    templateId: '5709',
    relatedComponent: MoreService,
  },
  {
    templateId: '7061',
    relatedComponent: TemperatureColumns,
  },
];

export const COLUMN_TYPE = {
  VIRTUAL_COLUMN: 1,
  REGULAR_COLUMN: 2,
  MIXED_COLUMN: 3,
};

export const TYPE_CODE = {
  MODEL_FUNCTION: 1,
  JUMP_LINK_URL: 2,
  TV_FUNCTION: 3,
  FUNCTION_ENUM: 7,
  FUNCTION_STATE: 6,
};
export function isSameAsString(val1, val2) {
  return String(val1).valueOf() === String(val2).valueOf();
}

export function findTemplateById(templateId) {
  return $LoFind(TEMPLATES, (TEMPLATE) => isSameAsString(TEMPLATE.templateId, templateId));
}

export function findFunctionView(functionViews, code) {
  return $LoFind(functionViews.functions, { code });
}
