import { round } from '@/utils/math';

export const formatDateString = (dateString) => {
  const parts = dateString.split('/');
  let month = parts[0];
  let day = parts[1];
  month = month.padStart(2, '0');
  day = day.padStart(2, '0');
  return month + '-' + day;
};

export const formatDecimal = ({ number, fixedNumber = 2, isCurrent }) => {
  if (typeof number === 'number') {
    const decimalRegex = /(\.\d*?[1-9])0*$/; // 匹配非零的小数位
    const zeroRegex = /\.0+$/; // 匹配小数位都为0
    const result = round(Number(number), fixedNumber)
      .toFixed(fixedNumber)
      .replace(decimalRegex, '$1')
      .replace(zeroRegex, '');
    return result;
  } else {
    return isCurrent ? '--' : '0';
  }
};
export const toFixedDecimal = ({ number, fixedNumber = 2, isCurrent }) => {
  return number || number == '0' ? formatDecimal({ number, fixedNumber, isCurrent }) : isCurrent ? '--' : '0';
};
