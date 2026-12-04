import dayjs from 'dayjs';

/**
 * status: 运行状态
 * closeTime：关闭时间
 */
export const formatTimerStr = (status, closeTime) => {
  if (status) {
    return '使用中';
  }
  if (!closeTime) {
    return '';
  }
  const nowDate = dayjs();
  const lastDate = dayjs(closeTime);
  const diffminutes = nowDate.diff(lastDate, 'minutes');
  if (diffminutes < 1) {
    return '刚刚使用过';
  }
  if (diffminutes >= 1 && diffminutes < 60) {
    return `${diffminutes}分钟前使用过`;
  }
  const diffHour = nowDate.diff(lastDate, 'hour');
  if (diffminutes >= 60 && diffHour < 24) {
    return `${diffHour}小时前使用过`;
  }
  const diffDay = nowDate.diff(lastDate, 'day');
  if (diffHour >= 24 && diffDay < 30) {
    return `${diffDay}天前使用过`;
  }
  const diffMonth = nowDate.diff(lastDate, 'month');
  if (diffDay >= 30 && diffMonth < 12) {
    return `${diffMonth}个月前使用过`;
  }
  const diffYear = nowDate.diff(lastDate, 'year');
  if (diffMonth >= 12) {
    return `${diffYear}年前使用过`;
  }
};
