// 属性值类型 / 名称 / 定义格式 / 示例
// 1 整数 整数取值范围 "[18,32]"
// 2 浮点数 浮点数取值范围，小数点后位数表示精度 "[18.00,32.00]"
// 3 布尔 与枚举类似，Json 格式
//   [{"value":"0","code":"Offline","name":"离线",...},{"value":"1","code":"Online",...}]
// 4 枚举 使用 Json 格式表示
//   [{"value":"0","code":"Smart","name":"智能",...},{"value":"2","code":"QuickFrozen",...}]
// 5 字符串 使用一个整数表示字符串最大长度 "[64]"
// 6 Json 只约束是对象还是数组 "object" / "array"
export const ATTRIBUTE_VALUE_TYPES = {
  INT: '1',
  FLOAT: '2',
  BOOLEAN: '3',
  ENUM: '4',
  STRING: '5',
  JSON: '6',
};
export const ATTRIBUTE_JSON_TYPES = {
  OBJECT: 'object',
  ARRAY: 'array',
};
export function isBooleanAttribute(attribute) {
  return attribute.type === ATTRIBUTE_VALUE_TYPES.BOOLEAN;
}

export function isEnumAttribute(attribute) {
  return attribute.type === ATTRIBUTE_VALUE_TYPES.ENUM;
}

export function isRangeAttribute(attribute) {
  return attribute.type === ATTRIBUTE_VALUE_TYPES.INT || attribute.type === ATTRIBUTE_VALUE_TYPES.FLOAT;
}
