import { STATE_CODE } from '@/constants/functionCode';

export const WIND_FOLLOW_CODE = {
  // 风吹人
  WindFollowPerson: 'WindFollowPerson',
  WindBlowPerson: 'WindBlowPerson', // 新协议命名
  // 风避人
  WindEludePerson: 'WindEludePerson',
  WindAvoidPerson: 'WindAvoidPerson', // 新协议命名
};

export const LOG_KEY_OPEN = {
  [WIND_FOLLOW_CODE.WindFollowPerson]: 'fcrk',
  [WIND_FOLLOW_CODE.WindEludePerson]: 'fbrk',
  [STATE_CODE.SENSESWITCH]: 'rggjk',
};

export const LOG_KEY_CLOSE = {
  [WIND_FOLLOW_CODE.WindFollowPerson]: 'fcrg',
  [WIND_FOLLOW_CODE.WindEludePerson]: 'fbrg',
  [STATE_CODE.SENSESWITCH]: 'rggjg',
};
