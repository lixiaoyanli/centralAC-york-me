export const Power = 'power';
export const Dehumidification = 'dehumidification';
export const POWER_CARD_BOTTOM_TEXT = '*该统计数据为空调机组整体的用电量。';

// 上线后地址
export const picUrlPath = window.APP_CONFIG.VUE_APP_STATIC_FILE_PATH;
// 测试地址
// export const picUrlPath = window.APP_CONFIG.VUE_APP_STATIC_TEST_FILE_PATH;

export const CHART_TEXT = {
  [Power]: {
    bottomTextList: ['1.用电量根据运行数据推算，与实际用电存在一定偏差，仅供参考。', '2.数据更新可能存在延迟。'],
    emptyText: '未获取到能耗数据',
  },
  [Dehumidification]: {
    bottomTextList: ['1.除湿量根据运行数据推算，与实际存在一定偏差，仅供参考。', '2.数据更新可能存在延迟。'],
    emptyText: '未获取到除湿量数据',
  },
};

export const SUGGESTION_LIST = [
  '1.制冷时将温度设定到25℃-27℃，制热时设定到22℃-25℃，更省电。',
  '2.定期清洁空调滤网、使用空调自清洁，有利于提升空调换热效率。',
  '3.调高风速有利于快速降温/升温。',
];

export const TAB_LIST = ['按周', '按月', '按年'];

// getLectricityStatisticsjiekou 接口参数,
// 1-只查询用电量，2-只查询除湿量，3全部查询
export const QUERY_TYPE_LIST = {
  [Power]: 1,
  [Dehumidification]: 2,
  all: 3,
};

export const DOWN_ARROW = picUrlPath + '/central-aircondition/images/statisticsFunction/down_arrow.png';
export const EMPTY_DATA = picUrlPath + '/central-aircondition/images/statisticsFunction/empty_data.png';
