/* 从一个集合中，获取属性中的集合项，并合并为新数组返回,此方法用于将复杂的集合结构抹平
 */
export const selectMany = function (array, selector) {
  let tmpAttr = [];
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    const value = selector(item);
    if (value !== null && value !== undefined) {
      if (value instanceof Array) {
        tmpAttr = tmpAttr.concat(value);
      } else {
        tmpAttr.push(value);
      }
    }
  }
  return tmpAttr;
};
// eslint-disable-next-line no-unused-vars
const __sort_default_result_selector__ = (resultArray, key) => {
  return resultArray;
};
// 数组排序(根据指定的属性排序)
const _orderBy = function (
  array,
  { selector = (x) => x, resultSelector = __sort_default_result_selector__ },
  asc = true,
) {
  const selectFieldArray = [];
  const map = {};
  let isNumber = false;
  array.forEach((item) => {
    // 这里的selectValue只能是字符串、数字或布尔值
    const selectValue = selector(item);
    if (typeof selectValue === 'number') {
      // 只要有一个排序字段是数字，就认为是数字排序，数字排序要按照数字升序排列，否则1和10是相邻的
      isNumber = true;
    }
    if (selectFieldArray.indexOf(selectValue) === -1) {
      selectFieldArray.push(selectValue);
    }
    map[selectValue] = map[selectValue] === undefined ? [] : map[selectValue];
    map[selectValue].push(item);
  });
  // 默认按照字符规则排序，如果是数字，需要指定isNumber=true
  if (asc) {
    selectFieldArray.sort(isNumber ? (x, y) => x - y : undefined);
  } else if (isNumber) {
    // 倒序的数字排列
    selectFieldArray.sort((x, y) => y - x);
  } else {
    // 其他数据类型排列：Unicode
    selectFieldArray
      .sort((a, b) => {
        const a1 = a?.toString() || a;
        const b1 = b?.toString() || b;
        return a1.localeCompare(b1);
      })
      .reverse();
  }
  // 返回新数组
  let newArr = [];
  for (let i = 0; i < selectFieldArray.length; i++) {
    const key = selectFieldArray[i];
    const innerArray = resultSelector(map[key], key);
    newArr = newArr.concat(innerArray);
  }
  return newArr;
};
/**
 * 数组排序(根据指定的属性正序排序)
 * @param {array} array - 需要排序的数组
 * @param {func} 指定需要排序的字段或数据
 * @param {func} 对排序分组的每个子列表进行深层处理排序的方法
 */
export const orderBy = function (array, selector = (x) => x, resultSelector = __sort_default_result_selector__) {
  return _orderBy(array, { selector, resultSelector }, true);
};
/**
 * 数组排序(根据指定的属性倒序排序)
 * @param {array} array - 需要排序的数组
 * @param {func} 指定需要排序的字段或数据
 * @param {func} 对排序分组的每个子列表进行深层处理排序的方法
 */
export const orderByDesc = function (array, selector = (x) => x, resultSelector = __sort_default_result_selector__) {
  return _orderBy(array, { selector, resultSelector }, false);
};
// eslint-disable-next-line camelcase
const _groupBy_default_resullt_selector = ({ key, value }) => ({ key, value });
/* 数组GroupBy,按照某个键值分组为一个对象键值对
[{key:'a',value:2},{key:'b',value:3},{key:'a',value:4}]
=>
{
  a:[2,4],
  b:[3],
}
 @param {array} array - 预备分组的数组
 @param {function} keySelector - 分组的键值选择器
 @param {function} elementSelector - 分组的元素选择器
 @param {function} resultSelector - 分组后的结果选择器 ，要求固定的传入和返回值格式 {key,value}
*/
export const groupBy = function (
  array,
  keySelector = (x) => x,
  elementSelector = (x) => x,
  // eslint-disable-next-line camelcase
  resultSelector = _groupBy_default_resullt_selector,
) {
  const result = {};
  // 调用toGroupArray方法，然后转换为对象
  const groupArray = toGroupArray(array, keySelector, elementSelector, resultSelector);
  groupArray.forEach((item) => {
    result[item.key] = item.value;
  });
  return result;
};
/**
 * 对元素进行分组，获得分组列表，用于wx:for
 * {key:xx,value:[xxx,xxx]}
 */
export const toGroupArray = function (
  array,
  keySelector = (x) => x,
  elementSelector = (x) => x,
  resultSelector = _groupBy_default_resullt_selector,
) {
  const _groupArray = [];
  const keyIndexMap = {};
  array.forEach((item) => {
    const key = keySelector(item);
    const value = elementSelector(item);
    if (!(key in keyIndexMap)) {
      keyIndexMap[key] = _groupArray.length;
      _groupArray.push({ key, value: [value] });
    } else {
      _groupArray[keyIndexMap[key]].value.push(value);
    }
  });
  // 如果不需要结果选择器，则直接返回结果
  // eslint-disable-next-line camelcase
  if (resultSelector === _groupBy_default_resullt_selector) {
    return _groupArray;
  }
  // 有结果选择器的，需要对每个分组的数组进行处理
  Object.keys(keyIndexMap).forEach((key) => {
    const { key: newKey, value: newValue } = resultSelector(_groupArray[keyIndexMap[key]]);
    _groupArray[keyIndexMap[key]] = { key: newKey, value: newValue };
  });
  return _groupArray;
};
/**
 * 数组 取得映射关系对象,
 * 将数据按key转成对象,适用于key不重复的数据
 * 如果遇上key相同的数据，以最后一条为准，最新数据覆盖之前的数据
 * @example
 * [{key:'a',value:2},{key:'b',value:3},{key:'a',value:1}]=>{a:1,b:3}
 */
export const toObject = function (array = [], keySelector = (x) => x, elementSelector = (x) => x, accept = () => true) {
  const result = {};
  array.forEach((item, index) => {
    const key = keySelector(item, index);
    const value = elementSelector(item, index);
    if (!(key in result) || accept(value)) {
      /**
       * 如果key不存在，则无条件覆盖
       * 如果key存在，则需要满足条件才能覆盖
       */
      result[key] = value;
    }
  });
  return result;
};
/**
 * 数组 取得映射关系对象,
 * 将数据按key转成对象,适用于key不重复的数据
 * 但如果遇上key相同的数据，以第一条为准，不会覆盖
 * 可以通过accept方法决定是否接受第一条数据，不接受就不会被当做第一条
 * @example
 * [{key:'a',value:2},{key:'b',value:3},{key:'a',value:1}]=>{a:2,b:3}
 */
export const toConflictObject = function (
  array = [],
  keySelector = (x) => x,
  elementSelector = (x) => x,
  accept = () => true,
) {
  const result = {};
  array.forEach((item, index) => {
    const key = keySelector(item, index);
    const value = elementSelector(item, index);
    if (!(key in result) && accept(value)) {
      /**
       * 要求key不存在并且满足条件
       */
      result[key] = value;
    }
  });
  return result;
};
/**
 * 取数组第一个元素，如果没有，使用默认值
 */
export const firstOrDefault = function (array = [], defaultValue) {
  if (array.length === 0) {
    return defaultValue;
  }
  return array[0];
};
/**
 * 取数组最后一个元素，如果没有，使用默认值
 */
export const lastOrDefault = function (array = [], defaultValue) {
  if (array.length === 0) {
    return defaultValue;
  }
  return array[array.length - 1];
};
/**
 * 数组数据去除重复项,用于id列表去重,仿照C#的linq去重规则
 */
export const distinct = function (array, selector = (x) => x) {
  const newArr = [];
  const keyMap = {};
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    const key = selector(item);
    if (!(key in keyMap)) {
      keyMap[key] = 1;
      newArr.push(item);
    }
  }
  return newArr;
};
/**
 * 两个数组取交集,按第一个数组的数据格式返回
 * @param {Array} baseArray 需要取交集的数组
 * @param {Array} compareArray 用来比较的数组
 * @param {func} baseItemSelector 比较值时对baseArray项使用的对象选择器
 * @param {func} compareItemSelector 比较值时对compareArray项使用的对象选择器
 */
const intersect = (baseArray = [], compareArray = [], baseItemSelector = (x) => x, compareItemSelector = (x) => x) => {
  // 使用箭头函数包装，避免将选择器直接作为 .map 回调引用
  const compareKeys = compareArray.map((item) => compareItemSelector(item));
  return baseArray.filter((x) => compareKeys.indexOf(baseItemSelector(x)) !== -1);
};
/**
 * 从第一个数组中排除掉另一个数组中的数据
 * @param {Array} baseArray 需要排除数据的数组
 * @param {Array} compareArray 用来比较的数组
 * @param {func} baseItemSelector 比较值时对baseArray项使用的对象选择器
 * @param {func} compareItemSelector 比较值时对compareArray项使用的对象选择器
 */
const except = (baseArray = [], compareArray = [], baseItemSelector = (x) => x, compareItemSelector = (x) => x) => {
  // 使用箭头函数包装，避免将选择器直接作为 .map 回调引用
  const compareKeys = compareArray.map((item) => compareItemSelector(item));
  return baseArray.filter((x) => compareKeys.indexOf(baseItemSelector(x)) === -1);
};
/**
 * 取对象数组中的某个属性的和
 */
export const sum = function (array, selector = (x) => x) {
  let res = 0;
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    const val = selector(item);
    res += val;
  }
  return res;
};
const createDelayProxy = function ({ originIns, proxyFunc = () => {}, newKeys = [], exceptKeys = [] }) {
  const newResult = {};
  Object.keys(originIns)
    .filter((x) => !exceptKeys.includes(x))
    .concat(newKeys)
    .forEach((key) => {
      proxyFunc({ base: originIns, key, target: newResult });
    });
  return newResult;
};
const orderByNewKeys = ['thenBy', 'thenByDesc'];
const orderByExceptKeys = ['orderBy', 'orderByDesc'];
const orderByNewKeysFuncMap = {
  [orderByNewKeys[0]]: orderBy,
  [orderByNewKeys[1]]: orderByDesc,
};
const createEnumerableDelayProxy = function ({
  originIns,
  runFunc = () => {},
  newKeys = [],
  exceptKeys = [],
  delayActions = [],
  actionMap = {},
}) {
  return createDelayProxy({
    originIns,
    newKeys,
    exceptKeys,
    proxyFunc: ({ base, key, target }) => {
      if (key === 'value') {
        Object.defineProperty(target, key, {
          enumerable: true,
          get() {
            runFunc(delayActions);
            return base.value;
          },
          set(val) {
            base.value = val;
          },
        });
      }
      const funcIndex = newKeys.indexOf(key);
      if (funcIndex !== -1) {
        target[key] = function (...args) {
          delayActions.push([actionMap[key], undefined, ...args]);
          return createEnumerableDelayProxy({
            originIns,
            runFunc,
            newKeys,
            exceptKeys,
            delayActions,
            actionMap,
          });
        };
        return;
      }
      target[key] = function (...args) {
        runFunc(delayActions);
        return base[key](...args);
      };
    },
  });
};
const createOrderDelayProxy = function (originIns, delayActions) {
  return createEnumerableDelayProxy({
    originIns,
    runFunc: (actions = []) => {
      let action = actions.pop();
      let lastResultSelector = __sort_default_result_selector__;
      while (action !== undefined) {
        const [method, array, itemSelector, itemResultSelector = __sort_default_result_selector__] = action;
        if (array === undefined) {
          if (lastResultSelector === __sort_default_result_selector__) {
            lastResultSelector = (resultArray) => {
              return method(resultArray, itemSelector, itemResultSelector);
            };
          } else {
            const deepLastResultSelector = lastResultSelector;
            lastResultSelector = (resultArray) => {
              return method(resultArray, itemSelector, (rArray, rKey) => {
                return itemResultSelector(deepLastResultSelector(rArray), rKey);
              });
            };
          }
        } else {
          originIns.value = method(array, itemSelector, (resultArray, key) => {
            return itemResultSelector(lastResultSelector(resultArray), key);
          });
        }
        action = actions.pop();
      }
    },
    newKeys: orderByNewKeys,
    exceptKeys: orderByExceptKeys,
    delayActions,
    actionMap: orderByNewKeysFuncMap,
  });
};
/**
 * 针对数组的相关方法进行链式调用
 * @param {array} array
 */
const Enumerable = function (array = []) {
  let current = array;
  const result = {
    get value() {
      return current;
    },
    set value(val) {
      current = val;
    },
    groupBy: (...args) => {
      current = groupBy(current, ...args);
      return result;
    },
    toGroupArray: (...args) => {
      current = toGroupArray(current, ...args);
      return result;
    },
    toObject: (...args) => {
      current = toObject(current, ...args);
      return result;
    },
    toConflictObject: (...args) => {
      current = toConflictObject(current, ...args);
      return result;
    },
    firstOrDefault: (...args) => {
      current = firstOrDefault(current, ...args);
      return result;
    },
    lastOrDefault: (...args) => {
      current = lastOrDefault(current, ...args);
      return result;
    },
    sum: (...args) => {
      current = sum(current, ...args);
      return result;
    },
    selectMany: (...args) => {
      current = selectMany(current, ...args);
      return result;
    },
    orderBy: (...args) => {
      return createOrderDelayProxy(result, [[orderBy, current, ...args]]);
    },
    orderByDesc: (...args) => {
      return createOrderDelayProxy(result, [[orderByDesc, current, ...args]]);
    },
    filter: (...args) => {
      current = current.filter(...args);
      return result;
    },
    reverse: () => {
      current = current.reverse();
      return result;
    },
    map: (...args) => {
      current = current.map(...args);
      return result;
    },
    distinct: (...args) => {
      current = distinct(current, ...args);
      return result;
    },
    intersect: (...args) => {
      current = intersect(current, ...args);
      return result;
    },
    except: (...args) => {
      current = except(current, ...args);
      return result;
    },
  };
  return result;
};
export default Enumerable;
