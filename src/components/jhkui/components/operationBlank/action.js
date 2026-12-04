import native from '@aiot-jhk/native';

const HOME = 'home';
const CHANNEL_ID = 'JHK20231220HXAJAPP0101';
// 获取运营位
const getOperationBlank = async (params) => {
  const { appVersionName } = await native.webBaseApi.getAppBaseInfo();

  return native.webBaseApi.request({
    url: 'https://mobile-aiot.hismarttv.com/vodapptv/5.14/getRecData',
    method: native.webBaseApi.RequestMethod.GET,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    params: {
      channelId: CHANNEL_ID,
      channelType: 0,
      appVersion: appVersionName,
      ...params,
    },
  });
};

export const compare = (property) => {
  return function (a, b) {
    const value1 = a[property];
    const value2 = b[property];
    return value1 - value2;
  };
};
const preLoad = (option) => {
  const list = [];
  try {
    const needPreLoad = option.filter((ele) => ele.positionCode !== HOME);
    needPreLoad?.map((ele) => {
      const temp = ele?.data?.blankContent?.contentDetailList || [];
      temp.sort(compare('order'));
      if ([1, 2].includes(ele?.data?.blankType)) {
        list.push(temp[0]?.coverImageLink);
      }
      if (ele?.data?.blankType === 3) {
        temp.forEach((ls, index) => {
          index <= 2 && list.push(ls.coverImageLink);
        });
      }
    });
    list.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  } catch (err) {
    console.log(err);
  }
};
export const loadData = async (deviceInfo, optionInit, serviceTime, noCache = 1) => {
  try {
    const { featureCode, deviceId, origin, deviceCategoryCode, provinceName, cityName } = deviceInfo;
    const sn = deviceId?.split(':')[1].slice(0, 12);
    const res = await getOperationBlank({
      origin,
      deviceCategoryCode,
      featureCode: featureCode || sn,
      provinceName,
      cityName,
      serviceTime,
      noCache, // 是否使用缓存，1不使用,0使用
    });
    if (res.data?.resultCode === 0) {
      const option = res.data.recData[0][`${origin}Config`];
      preLoad(option);
      return option;
    } else {
      preLoad(optionInit);
      return optionInit;
    }
  } catch (e) {
    console.log(e);
  }
};
