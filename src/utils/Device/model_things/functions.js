// 属性值类型 / 名称 / 定义格式 / 示例
// 1 整数 整数取值范围 "[18,32]"
// 2 浮点数 浮点数取值范围，小数点后位数表示精度 "[18.00,32.00]"
// 3 布尔 与枚举类似，Json 格式
//   [{"value":"0","code":"Offline","name":"离线",...},{"value":"1","code":"Online",...}]
// 4 枚举 使用 Json 格式表示
//   [{"value":"0","code":"Smart","name":"智能",...},{"value":"2","code":"QuickFrozen",...}]
// 5 字符串 使用一个整数表示字符串最大长度 "[64]"
// 6 Json 只约束是对象还是数组 "object" / "array"
const ATTRIBUTE_VALUE_TYPES = {
  INT: '1',
  FLOAT: '2',
  BOOLEAN: '3',
  ENUM: '4',
  STRING: '5',
  JSON: '6',
};
// const ATTRIBUTE_JSON_TYPES = {
//   OBJECT: 'object',
//   ARRAY: 'array',
// };
function isBooleanAttribute(attribute) {
  return attribute.type === ATTRIBUTE_VALUE_TYPES.BOOLEAN;
}

function isEnumAttribute(attribute) {
  return attribute.type === ATTRIBUTE_VALUE_TYPES.ENUM;
}

function isRangeAttribute(attribute) {
  return attribute.type === ATTRIBUTE_VALUE_TYPES.INT || attribute.type === ATTRIBUTE_VALUE_TYPES.FLOAT;
}

// function isJsonAttribute(attribute) {
//   return attribute.type === ATTRIBUTE_VALUE_TYPES.JSON;
// }

function parseRange(attribute) {
  // "value": "[10.00,100.00]",
  const ranges = attribute.value.slice(1, -1).split(',');
  let decimalLength = 0;
  if (ranges[0] && ranges[0].indexOf('.') > -1) {
    const [, decimal] = ranges[0].split('.');
    decimalLength = decimal.length;
  }
  const [min, max] = ranges.map((r) => parseFloat(r));
  if (decimalLength) {
    const stepDECIMAL = '1'.padStart(decimalLength, '0');
    return {
      min,
      max,
      step: parseFloat(`0.${stepDECIMAL}`),
      decimalLength,
      float: true,
    };
  }
  return {
    min,
    max,
    step: 1,
    decimalLength: 0,
    int: true,
  };
}

function parseEnum(attribute) {
  return {
    optionsMap: toMapByCode(attribute.value),
    options: attribute.value,
    bool: attribute.type === ATTRIBUTE_VALUE_TYPES.BOOLEAN,
    boolean: attribute.type === ATTRIBUTE_VALUE_TYPES.BOOLEAN,
    enum: attribute.type === ATTRIBUTE_VALUE_TYPES.ENUM,
  };
}

function toMap(list, getKey) {
  return list.reduce((obj, item) => {
    obj[getKey(item)] = item;
    return obj;
  }, {});
}
function toMapByCode(list) {
  return toMap(list, (item) => item.code);
}
function toMapByKey(list) {
  return toMap(list, (item) => item.key);
}

function parseAttribute(attribute) {
  if (isBooleanAttribute(attribute) || isEnumAttribute(attribute)) {
    return parseEnum(attribute);
  }
  if (isRangeAttribute(attribute)) {
    return parseRange(attribute);
  }
  return {};
}

export function parseModelFunctions(functionViews) {
  const statesRefs = {};
  functionViews.forEach((functionView) => {
    const attributesMap = toMap(functionView.attributes, (item) => item.code);
    functionView.states?.forEach((functionViewState) => {
      if (statesRefs[functionViewState.code]) {
        console.warn(`statesRefs[${functionViewState.code}] is existed, please check`);
      }
      const originAttribute = attributesMap[functionViewState.attribute];
      const originAction = functionView.action;
      statesRefs[functionViewState.code] = {
        origin: {
          state: functionViewState,
          attribute: originAttribute,
          action: originAction,
        },
        code: functionViewState.code,
        attribute: parseAttribute(originAttribute),
      };
    });
  });
  return statesRefs;
}

export function parseDeviceDetail(detail) {
  return {
    detail,
    labels: toMapByKey(detail.labels),
  };
}
