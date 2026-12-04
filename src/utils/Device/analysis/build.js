import Enumerable, { selectMany, toGroupArray, toObject } from '@/utils/enumerable';
import { ATTRIBUTE_VALUE_TYPES, isRangeAttribute } from '../model_things/constants';

export const UN_TRUST_VALUE = '--';
export function isValidStateValue(stateValue, stateKey, whitelist = []) {
  if (whitelist.includes(stateKey)) {
    return true;
  }
  return stateValue !== UN_TRUST_VALUE;
}
export function toNum(stateValue, defaultValue = 0) {
  if (isValidStateValue(stateValue) && ![null, undefined].includes(stateValue) && !Number.isNaN(stateValue)) {
    return +stateValue;
  }
  return defaultValue;
}
export function toToggle(stateValue) {
  const num = toNum(stateValue, 0);
  return `${+!num}`;
}
export const filterStatus = (states = {}, filter = isValidStateValue, whitelist = []) => {
  const result = {};
  Object.keys(states).forEach((key) => {
    const state = states[key];
    const isValid = filter(state, key, whitelist);
    if (isValid) {
      result[key] = state;
    }
  });
  return result;
};
/**
 * 将功能视图数组，转换为以function的code为键的map
 */
export const buildFunctionMap = (functions = []) => {
  if (functions[0]?.functions) {
    functions = selectMany(functions, (x) => x.functions);
  }
  const map = Enumerable(functions).toObject(
    (x) => x.code,
    (x) => x,
  ).value;
  return map;
};
/**
 * 创建功能视图中所有的属性名，也就是实际的状态和执行动作相关的数据
 * 后续所有功能都会从这里取数
 * @example
 * {
 *   powerStatus:{
 *     options:[{value:'1',code:'On',...}],
 *     optionMap:{On:'1',Off:'0'},
 *     optionType:'3'
 *     min:0,
 *     max:100,
 *     step:1,
 *     suffix:'',
 *     isRange:false,
 *     command:'connector.device.command.Power',
 *     attribute:'onAndOff',
 *     canIExecute:({enableAction:false,value:命令值})=>{返回当前指令能否执行,可以控制是否展示toast和其他action，默认静默},
 *     functionCode:'connector.device.function.PowerControl',
 *     getValue:()=>{返回状态当前值},
 *     getFunction:()=>{返回原来功能视图那一项},
 *     getFunctionMap:()=>{返回功能视图map},
 *     getAction:(value)=>{
 *        return {
 *          command:'connector.device.command.Power',
 *          params:{
 *            onAndOff:{
 *              value:'1'
 *            },
 *          },
 *        };
 *     },
 *     getTargetValue:()=>{返回适配当前数据类型的值},
 *     value:当前状态值,
 *     function:当前功能视图,
 *     action: 根据当前状态值组装出来的action,
 *     targetValue:适配当前数据类型的值,
 *     enabled:当前状态是否可以执行,
 *     disabled:当前状态是否不可以执行,
 *   },
 * },
 * ! 另外，对于functionMap，
 * 使用const func=functionMap[functionCode]获得功能视图对象时，
 * 还可以从func中获取 stateMap和stateMaps两个值
 * 分别是
 * stateMap - 与当前功能视图对应的 所有singleStateMap组成的映射对象
 * stateMaps - 与当前功能视图对应的 所有singleStateMap组成的数组
 */
export const buildStateMap = (
  functionMap = {},
  { getStates = () => {}, canIExecute = () => {}, useStateCodeAsCommand = false, stateCodeAttributeMap = {} } = {},
) => {
  const result = {};
  Object.keys(functionMap).forEach((functionCode) => {
    const func = functionMap[functionCode];
    const { states = [], action: { command, params = [] } = {}, attributes = [] } = func;
    // 预置与当前功能视图关联的stateMap
    func.stateMap = {};
    // 当前功能视图可以执行的状态对应
    let canExecuteAttributeMap = toObject(
      params,
      (x) => x.attribute,
      // eslint-disable-next-line no-unused-vars
      (x) => 1,
    );
    const stateMaps = states.map((state) => {
      const { code, attribute } = state;
      const singleStateMap = buildSingleStateMap({
        attribute,
        canExecuteAttributeMap,
        command,
        attributes,
        code,
        functionCode,
        getStates,
        func,
        functionMap,
        useStateCodeAsCommand,
        canIExecute,
        stateCodeAttributeMap,
      });
      result[code] = singleStateMap;
      // 追加map
      func.stateMap[code] = singleStateMap;
      return singleStateMap;
    });
    canExecuteAttributeMap = null;
    // 注入获取状态列表
    func.stateMaps = stateMaps;
  });
  functionMap.stateMap = result;
  return result;
};
function buildSingleStateMap({
  attribute,
  canExecuteAttributeMap,
  command,
  attributes,
  code,
  functionCode,
  getStates,
  func,
  functionMap,
  useStateCodeAsCommand,
  canIExecute,
  stateCodeAttributeMap,
}) {
  // 构建需要根据attribute动态变化的选项
  const dynamicOptions = buildAttributeRelateProps({
    stateCodeAttributeMap,
    code,
    attribute,
    getStates,
    canExecuteAttributeMap,
    command,
    attributes,
  });
  // 构建不需要根据attribute动态变化的选项
  const staticProps = getStaticProps({
    code,
    functionCode,
    getStates,
    func,
    functionMap,
    getIns: () => dynamicOptions,
    useStateCodeAsCommand,
    canIExecute,
  });
  // 合并，以动态属性实例为主
  Object.assign(dynamicOptions, staticProps);
  // 注入优化属性
  buildStaticGetterProps({
    getIns: () => dynamicOptions,
    base: dynamicOptions,
  });
  return dynamicOptions;
}
// 构造对静态方法优化访问效果的属性
const buildStaticGetterProps = ({ getIns, base } = {}) => {
  buildSyncBlockResult({
    base,
    clearOnAsync: true,
    setting: {
      value: () => {
        const ins = getIns();
        return ins.getValue();
      },
      function: () => {
        const ins = getIns();
        return ins.getFunction();
      },
      functionMap: () => {
        const ins = getIns();
        return ins.getFunctionMap();
      },
      action: () => {
        const ins = getIns();
        return ins.getAction(ins.value);
      },
      targetValue: () => {
        const ins = getIns();
        return ins.getTargetValue();
      },
      enabled: () => {
        const ins = getIns();
        return ins.canIExecute({
          enableAction: false,
          value: ins.value,
        });
      },
      disabled: () => {
        const ins = getIns();
        return !ins.enabled;
      },
    },
  });
};
function getStaticProps({
  code,
  functionCode,
  getStates,
  func,
  functionMap,
  useStateCodeAsCommand,
  canIExecute,
  getIns = () => {},
}) {
  return {
    code,
    functionCode,
    getValue: () => {
      const result = getStaticValue({ getStates, code });
      return result;
    },
    getFunction: () => func,
    getFunctionMap: () => functionMap,
    getAction: (value) => {
      const result = getStaticAction({ getIns, value });
      return result;
    },
    getTargetValue: () => {
      const result = getStaticTargetValue({ getIns });
      return result;
    },
    canIExecute: ({ enableAction = false, command, value, states, ...extra } = {}) => {
      let result;
      ({ result, command, value } = getStaticCanIExecute({
        getIns,
        command,
        useStateCodeAsCommand,
        code,
        value,
        states,
        canIExecute,
        enableAction,
        getStates,
        extra,
      }));
      return result;
    },
  };
}

function getStaticCanIExecute({
  getIns,
  command,
  useStateCodeAsCommand,
  code,
  value,
  states,
  canIExecute,
  enableAction,
  getStates,
  extra,
}) {
  const ins = getIns();
  command = command === undefined ? (useStateCodeAsCommand ? code : ins.command) : command;
  value = value === undefined ? ins.getValue() : value;
  const result =
    command &&
    canIExecute({
      command,
      value,
      enableAction,
      states: states || getStates(),
      ...extra,
    });
  return { result, command, value };
}

function getStaticTargetValue({ getIns }) {
  let result;
  const ins = getIns();
  const val = ins.getValue();
  const { isMulti } = ins;
  if (!isMulti) {
    result = getSingleStaticTargetValue({ item: ins, result, val });
  } else {
    // 复杂数据返回数组
    const multiVal = val?.split(',') ?? [];
    const { attributes = [] } = ins;
    result = multiVal.map((x, i) => {
      return getSingleStaticTargetValue({
        item: attributes[i],
        result,
        val: x,
      });
    });
  }
  return result;
}

function getSingleStaticTargetValue({ item, result, val }) {
  if (item.optionType === ATTRIBUTE_VALUE_TYPES.BOOLEAN) {
    result = !!+val;
  } else if (item.isRange) {
    result = +val;
  } else {
    result = val;
  }
  return result;
}

function getStaticAction({ getIns, value }) {
  const ins = getIns();
  // 分两种情况，一种是单个属性，一种是多个属性
  const { isMulti } = ins;
  let result;
  if (!isMulti) {
    result = {
      command: ins.command,
      params: {
        [ins.attribute]: { value },
      },
    };
  } else {
    const { attributes = [] } = ins;
    const multiVal = value?.split(',') ?? [];
    result = {
      command: ins.command,
      params: {},
    };
    attributes.forEach((x, i) => {
      result.params[x.attribute] = { value: multiVal[i] };
    });
  }
  return result;
}

function getStaticValue({ getStates, code }) {
  let result;
  const val = getStates()?.[code];
  if (isValidStateValue(val, code)) {
    result = val;
  }
  return result;
}
const attributeRelatePropKeys = [
  'options',
  'optionMap',
  'optionType',
  'min',
  'max',
  'step',
  'decimalLength',
  'suffix',
  'isRange',
];
const dynamicPropKeys = ['attribute', 'command', 'isMulti', 'attributeMap', 'attributes', ...attributeRelatePropKeys];
function buildAttributeRelateProps({
  stateCodeAttributeMap,
  code,
  attribute,
  getStates,
  canExecuteAttributeMap,
  command,
  attributes,
} = {}) {
  const getTargetAttributeKey = stateCodeAttributeMap[code] || (() => attribute);
  const { getDynamicAttribute, getOneDynamicProp } = buildOneDynamicProp({
    getTargetAttributeKey,
    getStates,
    canExecuteAttributeMap,
    command,
    attributes,
    attribute,
  });
  const dynamicProps = { command };
  dynamicPropKeys.forEach((key) => {
    Object.defineProperty(dynamicProps, key, {
      get() {
        getDynamicAttribute();
        return getOneDynamicProp()[key];
      },
    });
  });
  return dynamicProps;
}
function buildOneDynamicProp({
  getTargetAttributeKey,
  getStates,
  canExecuteAttributeMap,
  command,
  attributes,
  attribute,
}) {
  const resultMap = {};
  let _attribute;
  let syncLock = false;
  let oneDynamicProp = {};
  const getDynamicAttribute = () => {
    if (syncLock) {
      return _attribute;
    }
    syncLock = true;
    _attribute = getTargetAttributeKey({
      states: getStates(),
      attribute,
      attributes,
    });
    oneDynamicProp =
      resultMap[_attribute] ||
      buildOneDynamicPropsByRealAttribute({
        realAttribute: _attribute,
        canExecuteAttributeMap,
        command,
        attributes,
      });
    resultMap[_attribute] = oneDynamicProp;
    Promise.resolve().then(() => {
      syncLock = false;
    });
    return _attribute;
  };
  return { getDynamicAttribute, getOneDynamicProp: () => oneDynamicProp };
}
/**
 * 定义一堆属性，在同步调用的时候，只能返回一次结果,从而获得和computed一样的体验
 * 传入一个对象，key是需要创建的属性，value是一个方法，返回对应的值
 * 向base对象注入每个key的get方法，返回对应的值
 */
const buildSyncBlockResult = ({ base, setting = {}, clearOnAsync = true }) => {
  let resultMap = {};
  let syncLock = false;
  const unlock = () => {
    syncLock = false;
    clearOnAsync && (resultMap = {});
  };
  Object.keys(setting).forEach((key) => {
    Object.defineProperty(base, key, {
      get() {
        const needRegGC = syncLock === false;
        if (syncLock && key in resultMap) {
          return resultMap[key];
        }
        syncLock = true;
        resultMap[key] = setting[key]();
        needRegGC && Promise.resolve().then(unlock);
        return resultMap[key];
      },
    });
  });
};
function buildOneDynamicPropsByRealAttribute({ realAttribute, canExecuteAttributeMap, command, attributes }) {
  let stateCanExecute = realAttribute in canExecuteAttributeMap;
  const realAttributes = realAttribute?.split(',') ?? [];
  if (!stateCanExecute && realAttribute?.indexOf(',') !== -1) {
    stateCanExecute = realAttributes.every((x) => x in canExecuteAttributeMap);
  }
  const stateCommand = stateCanExecute ? command : undefined;
  const {
    options,
    optionMap,
    optionType,
    min,
    max,
    step,
    decimalLength,
    suffix,
    isRange,
    attributeMap,
    attributes: finalAttributes,
  } = buildAttributeProps({ attributes, realAttribute, realAttributes });
  return {
    attribute: realAttribute,
    attributeMap,
    attributes: finalAttributes,
    isMulti: realAttributes.length > 1,
    command: stateCommand,
    options,
    optionMap,
    optionType,
    min,
    max,
    step,
    decimalLength,
    suffix,
    isRange,
  };
}

function buildAttributeProps({ attributes, realAttributes: splitAttributes }) {
  const attributeMap = toObject(
    attributes,
    (x) => x.code,
    (x) => x,
  );
  // 如果是多个属性，则遍历Map，将输出字段的每个值包装成数组
  const realAttributes = splitAttributes.map((key) => {
    return buildSingleAttributeProps(attributeMap, key);
  });
  const realAttributeMap = toObject(
    realAttributes,
    (x) => x.attribute,
    (x) => x,
  );
  if (realAttributes.length === 1) {
    return {
      ...realAttributes[0],
      attributeMap: realAttributeMap,
      attributes: realAttributes,
    };
  }
  const result = { attributeMap: realAttributeMap, attributes: realAttributes };
  attributeRelatePropKeys.forEach((key) => {
    result[key] = realAttributes.map((x) => x[key]);
  });
  return result;
}

function buildSingleAttributeProps(attributeMap, key) {
  const targetAttribute = {
    ...(attributeMap[key] || {}),
  };
  const hasOptions = targetAttribute.value instanceof Array;
  targetAttribute.value = (hasOptions ? targetAttribute.value : [targetAttribute.value]).filter((x) => x !== undefined);
  const options = targetAttribute.value || [];
  let optionMap = {};
  if (hasOptions) {
    optionMap = toObject(
      options,
      (x) => x.code,
      (x) => x.value,
    );
  }
  let max = 0;
  let min = 0;
  let step = 0;
  let suffix = '';
  let isRange = false;
  let decimalLength = 0;
  const optionType = targetAttribute.type;
  ({ min, max, decimalLength, step, suffix, isRange } = buildRangeOption({
    targetAttribute,
    min,
    max,
    decimalLength,
    step,
    optionType,
    suffix,
    isRange,
  }));
  return {
    attribute: key,
    options,
    optionMap,
    optionType,
    min,
    max,
    step,
    decimalLength,
    suffix,
    isRange,
  };
}

function buildRangeOption({ targetAttribute, min, max, decimalLength, step, optionType, suffix, isRange }) {
  if (isRangeAttribute(targetAttribute)) {
    // 如果是范围型数据
    [min = 0, max = 0] = (targetAttribute.value[0] || '')
      .replace(/\[|\]/g, '')
      .split(',')
      .map((x) => {
        const [, decimal = ''] = x.split('.');
        if (!decimalLength) {
          decimalLength = decimal?.length ?? 0;
        }
        return parseFloat(x);
      });
    step = targetAttribute.step;
    if (['', null, undefined].includes(step)) {
      step = optionType === ATTRIBUTE_VALUE_TYPES.INT ? 1 : 0.1;
    } else {
      step = +step;
    }
    suffix = targetAttribute.suffix;
    isRange = true;
  }
  return { min, max, decimalLength, step, suffix, isRange };
}
export const buildActionsByStatesAndStateMap = function (states, stateMap, config = {}) {
  const actions = [];
  states = filterStatus(states, isValidStateValue, config?.validStateWhitelist ?? []);
  Object.keys(states).forEach((key) => {
    const singleStateMap = stateMap[key];
    if (!singleStateMap) {
      return;
    }
    const val = states[key];
    const action = singleStateMap.getAction(val);
    if (!action.command) {
      return;
    }
    actions.push(action);
  });
  const actionGroup = Enumerable(actions)
    .toGroupArray((x) => x.command)
    .map((x) => {
      const { key, value = [] } = x;
      const res = {
        command: key,
        params: {},
      };
      value.forEach((item) => {
        const { params = {} } = item;
        Object.keys(params).forEach((key) => {
          res.params[key] = params[key];
        });
      });
      return res;
    }).value;
  // console.log('当前动作数组', actionGroup);
  return actionGroup;
};
export const revertActionsToStatesByFunctionMap = function (actions = [], functionMap = {}) {
  const states = {};
  const { stateMap = {} } = functionMap;
  const attributeMap = {};
  Object.keys(stateMap).forEach((key) => {
    const { attributes, command } = stateMap[key];
    attributes.forEach((attr) => {
      attributeMap[`${command},${attr.attribute}`] = stateMap[key];
    });
  });
  const multiStates = [];
  buildBasicAttributeValues({ actions, attributeMap, states, multiStates });
  fillMultiValStates({ multiStates, stateMap, states });
  return states;
};
function fillMultiValStates({ multiStates, stateMap, states }) {
  toGroupArray(multiStates, (x) => x.stateCode).forEach((x) => {
    const { key: stateCode, value: stateAttributes = [] } = x;
    const singleStateMap = stateMap[stateCode];
    const attrValMap = toObject(
      stateAttributes,
      (x) => x.attribute,
      (x) => x.value,
    );
    const { attributes, targetValue } = singleStateMap;
    const newVal = attributes
      .map((attr, index) => {
        const oldVal = targetValue[index];
        return attrValMap[attr.attribute] ?? oldVal ?? '';
      })
      .join(',');
    states[stateCode] = newVal;
  });
}

function buildBasicAttributeValues({ actions, attributeMap, states, multiStates }) {
  actions.forEach((action) => {
    const { params = {}, command } = action;
    Object.keys(params).forEach((attribute) => {
      const { value } = params[attribute] ?? {};
      const singleStateMap = attributeMap[`${command},${attribute}`];
      const stateCode = singleStateMap?.code;
      if (singleStateMap) {
        if (!singleStateMap.isMulti) {
          states[stateCode] = value;
        } else {
          states[stateCode] = null;
          multiStates.push({ attribute, value, stateCode });
        }
      }
    });
  });
}
