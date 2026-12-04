export const TEMPLATES = {
  DEVICE_PICTURE: '5030',
  FIVE_DIMENSIONAL: '5033',
  COMMON_FUNCTIONS: '5034',
};

export const ONOFFLINE = {
  ON: 'Online',
  OFF: 'Offline',
};

// 数据类型
export const DATA_TYPE = {
  INTEGER: '1',
  FLOAT: '2',
  BOOLEAN: '3',
  ENUMERATION: '4',
  STRING: '5',
  JSON: '6',
};

export const STORE_MODELE_NAMESPACES = {
  DEVICE_FUNCTIONS: '_device_functions_',
  DEVICE_ATTRIBUTES: '_devic_attributes_',
};

export const AC_TYPE = {
  // 挂机
  ONHOOK: '0',
  // 柜机
  CABINET: '1',
};

// 新风管道扩展属性
export const PIPE_THICK_LABEL = {
  // 设备型号级别，是否支持新风粗细管，value:"1"为支持
  IS_VENTILATOR_PIPE_THICK: 'is_ventilator_pipe_thick',
  // 设备级别，对应设备的valueDef和值value，value:"0"为粗管
  VENTILATOR_PIPE_TYPE: 'ventilator_pipe_type',
  // 新风粗管系数
  VENTILATOR_PIPE_LINE: 'ventilator_pipeline',
};
// 主动售后
export const ACTIVE_AFTER_SALE = 'active_after_sale';
