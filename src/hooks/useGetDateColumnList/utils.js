export const FUNCTION_ON_OFF = {
  ON: '1',
  OFF: '0',
};

export const DATE_TYPE_LIST = [
  {
    value: 'week',
    text: '近7天',
    duration: 6,
    unit: 'day',
  },
  {
    value: 'month',
    text: '近30天',
    duration: 29,
    unit: 'day',
  },
  {
    value: 'year',
    text: '近12个月',
    duration: 11,
    unit: 'month',
  },
];

export const DATE_TYPES = {
  WEEK: 'week',
  MONTH: 'month',
  YEAR: 'year',
};

/**
 * 耗电量查询类型
 * 1表示按自然周；
 * 2表示自然月；
 * 3表示自然年；
 * 4表示按起止日期查询天维度；
 * 5表示按起止日期查询月维度
 * */
export const QUERY_TYPE = {
  WEEK: 1,
  MONTH: 2,
  YEAR: 3,
  DAY_DIMENSION: 4,
  MONTH_DIMENSION: 5,
};
