import { find as $LoFind } from 'lodash-es';
import { matchFunctionAndComponent } from './utils';
import { FUNCTION_CODE } from '@/constants/functionCode';

import store from '@/store';

export default function deviceFunctionAndComponents(tiles = []) {
  if (!tiles || tiles.length === 0) {
    return [];
  }

  const functionAndComponentList = [];
  let resultModelFunction = '';
  // const modelFunctionList = [];

  tiles.forEach((ele) => {
    const modelFunctionStr = ele?.actionInfo?.modelFunction;
    const modelFunctionList = modelFunctionStr ? modelFunctionStr.split(',') : [];

    // 如果包含多个 modelFunction，为每个匹配的 function view 生成 tile
    if (modelFunctionList.length > 1) {
      modelFunctionList.forEach((singleModelFunction) => {
        const functionView = findFunctionViewWithModelFunctionList(singleModelFunction);
        if (!functionView) {
          return;
        }
        // 如果风速值只有一个且只读不可控，隐藏功能
        if (functionView?.code == FUNCTION_CODE.WINDSPEED_READONLY) {
          const functionInfo = functionView?.attributes
            ?.find((item) => {
              return item?.code == 'windSpeed';
            })
            ?.value?.filter((i) => i.code !== 'Auto');
          if (!functionInfo || functionInfo?.length <= 1) {
            return;
          }
        }
        const tileClone = { ...ele };
        tileClone.actionInfo = { ...ele.actionInfo, modelFunction: functionView?.code ?? singleModelFunction };
        if (
          tileClone.actionInfo.modelFunction === FUNCTION_CODE.WINDSPEED ||
          tileClone.actionInfo.modelFunction === FUNCTION_CODE.WINDSPEED_READONLY
        ) {
          const reuslt = matchFunctionAndComponent(tileClone, functionView?.attributes[3] ?? '');
          functionAndComponentList.push(reuslt);
        } else {
          const reuslt = matchFunctionAndComponent(tileClone, functionView?.attributes[0] ?? '');
          functionAndComponentList.push(reuslt);
        }
      });
      return;
    }

    // 单个 modelFunction 的原有逻辑
    const functionView = findFunctionViewWithModelFunctionList(modelFunctionStr);
    if (!functionView) {
      return;
    }
    // 如果风速值只有一个且只读不可控，隐藏功能
    if (functionView?.code == FUNCTION_CODE.WINDSPEED_READONLY) {
      const functionInfo = functionView?.attributes
        ?.find((item) => {
          return item?.code == 'windSpeed';
        })
        ?.value?.filter((i) => i.code !== 'Auto');
      if (!functionInfo || functionInfo?.length <= 1) {
        return;
      }
    }
    // 重置modelFunction为单个code
    ele.actionInfo.modelFunction = functionView?.code ?? ele?.actionInfo?.modelFunction;
    if (
      ele.actionInfo.modelFunction === FUNCTION_CODE.WINDSPEED ||
      ele.actionInfo.modelFunction === FUNCTION_CODE.WINDSPEED_READONLY
    ) {
      const reuslt = matchFunctionAndComponent(ele, functionView?.attributes[3] ?? '');
      functionAndComponentList.push(reuslt);
      resultModelFunction = reuslt?.resultModelFunction;
    } else {
      const reuslt = matchFunctionAndComponent(ele, functionView?.attributes[0] ?? '');
      functionAndComponentList.push(reuslt);
      resultModelFunction = reuslt?.resultModelFunction;
    }
    if (resultModelFunction) {
      modelFunctionList.push(resultModelFunction);
    }
  });

  return functionAndComponentList;
}
// 通过多个modelFunction查询对应视图
function findFunctionViewWithModelFunctionList(modelFunction) {
  const deviceFunctions = store.state.deviceFunctions;
  const modelFunctionList = modelFunction.split(',');

  // 先尝试精确匹配
  let result = $LoFind(deviceFunctions.functions, (ele) => {
    return modelFunctionList.includes(ele.code);
  });

  if (result) {
    return result;
  }

  result = $LoFind(deviceFunctions.functions, (ele) => {
    return modelFunctionList.some((configCode) => {
      if (configCode.includes('UpDownWind') && ele.code?.includes('UpDownWindAngle')) {
        const configHitachiVersion = configCode.match(/Hitachi\d/)?.[0];
        const deviceHitachiVersion = ele.code.match(/Hitachi\d/)?.[0];
        const matched = configHitachiVersion && deviceHitachiVersion && configHitachiVersion === deviceHitachiVersion;
        return matched;
      }
      if (configCode.includes('LeftRightWindAngle') && ele.code?.includes('LeftRightWindAngle')) {
        const configHitachiVersion = configCode.match(/Hitachi\d/)?.[0];
        const deviceHitachiVersion = ele.code.match(/Hitachi\d/)?.[0];
        const matched = configHitachiVersion && deviceHitachiVersion && configHitachiVersion === deviceHitachiVersion;
        return matched;
      }
      return false;
    });
  });

  if (result) {
    console.log('[findFunctionView] 模糊匹配成功:', modelFunction, '->', result.code);
  } else {
    console.log('[findFunctionView] 模糊匹配也失败');
  }

  return result;
}
