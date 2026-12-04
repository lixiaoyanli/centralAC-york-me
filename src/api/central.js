import native from '@aiot-jhk/native';
import { getAIoTApiParams } from '@/utils/global';
import _global from '@/utils/global';
// 获取故障码查询详情
export function getFaultDetail(faultCode) {
  return native.webBaseApi.request({
    url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/1.0/iot/service/center/common/fault/category/code/detail',
    method: native.webBaseApi.RequestMethod.POST,
    requestSignType: native.webBaseApi.RequestSignType.GW,
    data: {
      ...getAIoTApiParams(),
      payload: {
        defectCode: faultCode,
        iotCategoryCode: _global.data.deviceInfo.detail.categoryCode,
        brandCode: _global.data.deviceInfo.detail.brand.code || 'Hisense',
        partnerId: _global.data.deviceInfo.partnerId,
        productCode: _global.data?.query.productCode,
      },
    },
  });
}
