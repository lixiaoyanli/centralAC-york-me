import store from '@/store';
export function hasCommand(commandCode) {
  return store.state?.deviceFunctions?.functions?.some((fun) => fun.action?.command === commandCode);
}
export function getAttributes(functionCode) {
  return store.state?.deviceFunctions?.functions?.find((fun) => fun.code === functionCode)?.attributes?.[0]?.value;
}
