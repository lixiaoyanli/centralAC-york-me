/**
 * 独立控制配置工具
 * 用于从功能视图中提取配置信息，避免硬编码
 */

// 功能码转换规则常量
const FUNCTION_CODE_TRANSFORM_RULES = {
  // 上下风向：统一控制 -> 独立控制
  UPDOWN_WIND_DIRECTION_TO_ANGLE: {
    from: 'UpDownWind.Direction',
    to: 'UpDownWindAngle',
  },
};

/**
 * 从功能码中提取控制器类型信息
 * @param {string} functionCode - 功能码，如 'connector.device.function.UpDownWind.Direction.Hitachi3'
 * @returns {Object} - { type: 'Hitachi1' | 'Hitachi2' | 'Hitachi3', deflectorCount: number }
 */
export function parseControllerType(functionCode) {
  if (!functionCode) {
    return { type: 'Hitachi1', deflectorCount: 1 };
  }

  // 从功能码中提取类型
  if (functionCode.includes('Hitachi3')) {
    return { type: 'Hitachi3', deflectorCount: 4 };
  }
  if (functionCode.includes('Hitachi2')) {
    return { type: 'Hitachi2', deflectorCount: 2 };
  }
  if (functionCode.includes('Hitachi1')) {
    return { type: 'Hitachi1', deflectorCount: 1 };
  }

  // 默认返回
  return { type: 'Hitachi1', deflectorCount: 1 };
}

/**
 * 构建独立控制功能码
 * @param {string} unifiedFunctionCode - 统一控制功能码
 * @returns {string} - 独立控制功能码
 */
export function buildIndependentFunctionCode(unifiedFunctionCode) {
  if (!unifiedFunctionCode) {
    return null;
  }

  // 如果已经是独立控制功能码，直接返回
  if (unifiedFunctionCode.includes('Independent')) {
    return unifiedFunctionCode;
  }

  // 应用转换规则：
  // 规则1: 'UpDownWind.Direction' -> 'UpDownWindAngle'
  const { UPDOWN_WIND_DIRECTION_TO_ANGLE } = FUNCTION_CODE_TRANSFORM_RULES;

  let result = unifiedFunctionCode.replace(UPDOWN_WIND_DIRECTION_TO_ANGLE.from, UPDOWN_WIND_DIRECTION_TO_ANGLE.to);
  if (/\.Hitachi[123]$/.test(result)) {
    result = result + '.Independent';
  }

  return result;
}

/**
 * 从功能视图中获取导风板属性列表
 * @param {Object} functionView - 独立控制功能视图
 * @returns {Array} - 导风板属性列表，如 ['independentWindAngle1', 'independentWindAngle2', ...]
 */
export function getDeflectorAttributes(functionView) {
  if (!functionView || !functionView.states) {
    return [];
  }

  // 从 states 中提取所有 independentWindAngle 相关的属性
  const attributes = functionView.states
    .map((state) => state.code)
    .filter((code) => code && code.startsWith('independentWindAngle'))
    .sort(); // 按字母顺序排序，确保顺序一致

  return attributes;
}

/**
 * 根据导风板索引获取对应的属性名
 * @param {number} deflectorIndex - 导风板索引（0-based）
 * @param {Array} attributes - 导风板属性列表
 * @returns {string} - 属性名
 */
export function getAttributeByIndex(deflectorIndex, attributes) {
  if (!attributes || attributes.length === 0) {
    // 兜底：使用默认映射
    return `independentWindAngle${deflectorIndex + 1}`;
  }

  // 从属性列表中获取对应索引的属性
  return attributes[deflectorIndex] || attributes[0] || `independentWindAngle${deflectorIndex + 1}`;
}

/**
 * 检查是否应该显示独立控制切换按钮
 * @param {number} deflectorCount - 导风板数量
 * @param {Object} independentFunctionView - 独立控制功能视图
 * @returns {boolean} - 是否显示切换按钮
 */
export function shouldShowIndependentControl(deflectorCount, independentFunctionView) {
  // 只有1个导风板时，单独调整和统一调整效果相同，不显示切换按钮
  if (deflectorCount <= 1) {
    return false;
  }

  // 检查是否存在独立控制功能视图
  if (!independentFunctionView) {
    return false;
  }

  // 2个或以上导风板，且存在独立控制功能，则显示切换按钮
  return true;
}

/**
 * 构建独立控制下发参数
 * @param {string} attribute - 属性名，如 'independentWindAngle1'
 * @param {string} value - 档位值
 * @returns {Object} - 下发参数对象
 */
export function buildControlParams(attribute, value) {
  return {
    [attribute]: {
      value: value,
    },
  };
}

/**
 * 生成导风板列表
 * @param {number} count - 导风板数量
 * @returns {Array} - 导风板列表，如 [{ name: '导风板1', index: 0 }, ...]
 */
export function generateDeflectorList(count) {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push({
      name: `导风板${i + 1}`,
      index: i,
    });
  }
  return list;
}

/**
 * 从设备状态中获取独立控制的当前值
 * @param {Object} deviceState - 设备状态对象
 * @param {string} attribute - 属性名
 * @param {string} defaultValue - 默认值
 * @returns {string} - 当前值
 */
export function getCurrentValue(deviceState, attribute, defaultValue = '0') {
  if (!deviceState || !attribute) {
    return defaultValue;
  }

  const value = deviceState[attribute];
  return value !== undefined && value !== null ? String(value) : defaultValue;
}
