import { JHKToast } from '@/components/jhkui';
import { errorCodeMap } from './controlErrCodeDes';

export function handleControlErrorCodeToast(errorCode) {
  const code = Number(errorCode).valueOf();
  if (errorCodeMap.has(code)) {
    JHKToast({ brandTheme: 'york', message: errorCodeMap.get(code) });
    return;
  }
  JHKToast({ brandTheme: 'york', message: '系统繁忙，请重试' });
}

export function handleControlErrorToast(error) {
  const message = '系统繁忙，请重试';
  console.log(error?.message);
  console.log(error?.errorDesc);
  if (message) {
    JHKToast({ brandTheme: 'york', message });
  }
}
