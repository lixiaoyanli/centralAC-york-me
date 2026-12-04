import { DATE_TYPE_LIST, DATE_TYPES, QUERY_TYPE } from './utils';
import { map as $LoMap } from 'lodash-es';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
dayjs.extend(isoWeek);
const minDate = dayjs('2025-07-01');
const maxDate = dayjs();
// 区域设置本地化，确保周时间从周一开始
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');
import weekOfYear from 'dayjs/plugin/weekOfYear';
dayjs.extend(weekOfYear);
export default function useGetDateColumnList() {
  // 根据周、月、年获取时间列表
  function getDateColumnList() {
    const dateColumnList = $LoMap(DATE_TYPE_LIST, (dateItem) => {
      const { dateList, newDateList } = getDateList(dateItem);
      return {
        dataInfo: dateItem,
        columns: dateList,
        currentDate: newDateList,
        defaultIndex: dateList.length - 1,
      };
    });
    return dateColumnList;
  }

  function getMonthsOfYear(year) {
    const months = [];
    for (let month = 1; month <= 12; month++) {
      const date = dayjs(`${year}-${month < 10 ? '0' + month : month}-01`);
      months.push(date.format('YYYY-MM'));
    }
    return months;
  }

  const getAllDatesInRange = (startDate, endDate, type) => {
    // 计算两个日期之间的天数差，并加1以包括结束日期
    const diffInDays = endDate.diff(startDate, type === DATE_TYPES.YEAR ? 'month' : 'day') + 1;
    // 创建一个具有相应长度的数组，并使用map填充日期字符串
    return Array.from({ length: diffInDays }, (_, index) => {
      // 使用add方法为每个索引添加相应的天数，并格式化为字符串
      return startDate
        .clone()
        .add(index, type === DATE_TYPES.YEAR ? 'month' : 'day')
        .format(type === DATE_TYPES.YEAR ? 'YYYY-MM' : 'YYYY-MM-DD');
    });
  };
  function getDateList(dateType) {
    let diffNumber = maxDate.diff(minDate, dateType.value, true);
    const dateList = [];
    const newDateList = [];
    if (dateType.value === DATE_TYPES.WEEK && maxDate.day() === 1) {
      // 判断当天为周一，年周数需加1，修复周一计算年周数错误问题
      diffNumber += 1;
    }
    if (dateType.value === DATE_TYPES.YEAR) {
      // 若计算年，则先把最小时间置为最小时间的当前年的第一天来计算
      diffNumber = maxDate.diff(minDate.startOf('year'), dateType.value, true);
    }
    for (let i = 0; i <= diffNumber; i++) {
      if (dateType.value === DATE_TYPES.WEEK) {
        const startWeekDay = minDate.startOf('isoWeek').add(i, dateType.value);
        const endWeekDay = minDate.endOf('isoWeek').add(i, dateType.value);
        // 年周数
        // const weekNum = startWeekDay.week();
        // 使用iso周数，解决跨年bug
        const weekNumISO = startWeekDay.isoWeek();
        const weekYearISO = startWeekDay.isoWeekYear();
        dateList.push({
          text: `${startWeekDay.format('YYYY-')}${startWeekDay.format('MM-DD')}至${endWeekDay.format('MM-DD')}`,
          value: `${weekYearISO}${weekNumISO < 10 ? `0${weekNumISO}` : weekNumISO}`,
          queryType: QUERY_TYPE.WEEK,
          index: i,
        });
        newDateList.push(getAllDatesInRange(startWeekDay, endWeekDay, DATE_TYPES.WEEK));
      } else if (dateType.value === DATE_TYPES.MONTH) {
        // 月份
        dateList.push({
          text: minDate.add(i, dateType.value).format('YYYY-MM'),
          value: minDate.add(i, dateType.value).format('YYYYMM'),
          queryType: QUERY_TYPE.MONTH,
          index: i,
        });
        const startDay = minDate.add(i, dateType.value).startOf(dateType.value);
        const endDay = minDate.add(i, dateType.value).endOf(dateType.value);
        newDateList.push(getAllDatesInRange(startDay, endDay, DATE_TYPES.MONTH));
      } else if (dateType.value === DATE_TYPES.YEAR) {
        // 年份
        dateList.push({
          text: `${minDate.year() + i}`,
          value: minDate.year() + i,
          queryType: QUERY_TYPE.YEAR,
          index: i,
        });
        newDateList.push(getMonthsOfYear(minDate.year() + i));
      }
    }

    const startDate = maxDate.subtract(dateType.duration, dateType.unit).format('YYYYMMDD');
    // 最近XX天 value：起始日期
    dateList.push({
      text: dateType.text,
      value: startDate,
      queryType: dateType.value === DATE_TYPES.YEAR ? QUERY_TYPE.MONTH_DIMENSION : QUERY_TYPE.DAY_DIMENSION,
      index: dateList.length,
    });
    newDateList.push(getAllDatesInRange(maxDate.subtract(dateType.duration, dateType.unit), dayjs(), dateType.value));
    return {
      dateList,
      newDateList,
    };
  }
  return { getDateColumnList };
}
