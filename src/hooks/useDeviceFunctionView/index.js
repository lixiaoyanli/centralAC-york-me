/// <reference path="index.d.ts/" />
/**
 * 使用说明：http://wiki.hisensecloud.com/pages/viewpage.action?pageId=32292032
 * demo => ./index-demo.vue
 */

import { reduce as $LoReduce } from 'lodash-es';
import { useStore } from '../vueApi';
import useDeviceFunction from './useActionFunction';
import useBooleanAttribute from './useBooleanAttribute';
import useEnumAttribute from './useEnumAttribute';
import useRangeAttribute from './useRangeAttribute';

import { findAttributeInfo, findFunctionView, isBooleanAttribute, isEnumAttribute, isRangeAttribute } from './utils';

function useAttribute(attribute, stateCode) {
  if (isRangeAttribute(attribute)) {
    return useRangeAttribute(attribute, stateCode);
  }

  if (isEnumAttribute(attribute)) {
    return useEnumAttribute(attribute, stateCode);
  }

  if (isBooleanAttribute(attribute)) {
    return useBooleanAttribute(attribute, stateCode);
  }
}

function useStateInfo(stateInfo, functionView, actions) {
  const attributes = functionView.attributes;
  const attributeInfo = findAttributeInfo(attributes, stateInfo.attribute);

  if (!attributeInfo) {
    console.warn(`no such code ${stateInfo.attribute} in function view attributes`);
    console.log(JSON.stringify(attributes));
    return {
      support: false,
    };
  }

  const state = useAttribute(attributeInfo, stateInfo.code);
  return {
    state,
    actions: actions[stateInfo.code],
    attributeInfo,
    stateInfo,
  };
}

/**
 * 功能视图通用 hook
 * @param {string} functionCode 功能 code
 * @returns functionInfo
 * {
 *   support: 不支持这个 functionCode 时返回false
 *
 *   [stateCode]: {
 *
 *      support: 不支持这个 stateCode 时返回false
 *
 *      ! state 里第一层属性都是 vue 计算属性
 *      ! 具体使用时需要参照 vue 计算属性的使用方法
 *      ! 这里描述时均省略 vue 的计算属性的结构
 *
 *      state: {
 *
 *        ------枚举------
 *
 *        status
 *
 *        options
 *
 *        currentOptions;
 *
 *        ------布尔值------
 *
 *        status
 *
 *        options
 *
 *        currentOptions
 *
 *        truthyOption
 *
 *        falsyOption;
 *
 *        ------数值类型------
 *
 *        status 当前值注意这里转成数值了
 *
 *        statusInfo 返回数值范围等相关数据
 *
 *        statusInfo.value 同 status
 *
 *        statusInfo.unit 单位，可能为空字符串
 *
 *        statusInfo.max 最大值 包含
 *
 *        statusInfo.min 最小值 包含
 *
 *        statusInfo.step 最小步进 常用值 1 0.1 0.01
 *
 *        status.demicalLength 保留的小数位数 业务组件中基本用不到;
 *
 *      },
 *
 *      actions: {
 *
 *        support: 这个 functionCode 不支持 action 时返回false
 *
 *        changeStatus 修改状态函数
 *
 *      }
 *
 *   }
 *
 * }
 */
export default function useDeviceFunctionView(functionCode) {
  const store = useStore();
  const deviceFunctions = store.state.deviceFunctions;
  const functionView = findFunctionView(deviceFunctions, functionCode);

  if (!functionView) {
    console.warn(`no such code ${functionCode} in function views`);
    // console.log(JSON.stringify(deviceFunctions));
    return {
      support: false,
    };
  }

  const actions = useDeviceFunction(functionView, functionCode);

  const states = $LoReduce(
    functionView.states,
    (acc, stateInfo) => {
      acc[stateInfo.code] = useStateInfo(stateInfo, functionView, actions);
      return acc;
    },
    {},
  );
  // console.log(states);

  return {
    ...states,
    functionView,
  };
}
