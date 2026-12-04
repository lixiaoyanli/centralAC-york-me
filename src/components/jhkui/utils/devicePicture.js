import { find as $LoFind } from 'lodash-es';

// 资源类型
export const RESOURCE_TYPE = {
  PICTURE: 1,
  ANIMATION: 2,
  VIDEO: 3,
  TEXT: 4,
};
// 精灵图类型
export const SPRITE_TYPE = {
  IS_SPRITE: 1,
  NOT_SPRITE: 2,
};
/**
 * 资源url获取
 * @param { resourceList, resourceCodeValue, resourceType }
 * resourceList：资源列表，Array
 * resourceCodeValue：资源维度信息，Object ，例如：{ acType: '1', actionPic: '2', workMode: '2' }
 * resourceType: 资源类型，Number，1-图片，2-动图，3-视频，4-文本
 * @returns resourceUrl: 资源url，String
 * @OP配置说明 以空调为例
 * 1. 静图：根据acType、powerStatus两个资源维度，比如：柜机关机（"resourceCode": "acType,powerStatus","resourceValue": "1,0",）
 * 2. 精灵图：根据acType、actionPic、workMode三个资源维度，比如：
 * 柜机制冷静图（"resourceCode": "acType,actionPic,workMode","resourceValue": "1,2,2",）
 * 柜机制冷精灵图（"resourceCode": "acType,actionPic,workMode","resourceValue": "1,1,2",）
 * 3. 资源维度按照key值升序排列
 */
export default function getResourceUrl({ resourceList, resourceCodeValue, resourceType }) {
  let resourceCode = '';
  let resourceValue = '';
  Object.keys(resourceCodeValue)
    .sort((a, b) => a.localeCompare(b))
    .forEach((key) => {
      if (key && resourceCodeValue[key]) {
        resourceCode += resourceCode ? `,${key}` : key;
        resourceValue += resourceValue ? `,${resourceCodeValue[key]}` : resourceCodeValue[key];
      }
    });
  if (!resourceCode || !resourceValue) {
    return;
  }
  const resourceUrlList = $LoFind(resourceList, (ele) => {
    return (
      ele?.resourceCode === resourceCode &&
      ele?.resourceValue?.split('|')?.includes(resourceValue.toString()) &&
      ele?.resourceType === (Number(resourceType) || RESOURCE_TYPE.PICTURE)
    );
  })?.resourceUrlList;
  const resourceUrl = resourceUrlList?.[0] || '';
  return resourceUrl;
}
