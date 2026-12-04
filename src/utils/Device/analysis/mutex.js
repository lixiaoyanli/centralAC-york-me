import { JHKToast } from '@/components/jhkui';
/**
 * 互斥状态配置管理器
 * 用于精简配置的数量
 * @param {string} code 互斥状态code, 传入逗号分割会生成多个配置项
 * @param {string|Array[string]|Array[Array[string]]} value 互斥状态值
 * 如果code只配置了1个，value 可以是单个值（0、1、xxx），也可以是数组（[0,1]）
 * 如果code配置了多个，value必须是嵌套数组，如[[1],[2,1],[2,1,3]],数组内值的顺序和code的顺序一一对应
 * @param {string|Array[string]} selfValue 自身状态值,可以是单个值，也可以是数组
 * @param action 互斥状态触发的动作
 */
const multiAction = (code = '', value, selfValue, action = () => 0) => {
  const codes = code.split(',');
  selfValue = selfValue instanceof Array ? selfValue : [selfValue];
  const result = [];
  selfValue.forEach((selfValueItem) => {
    codes.forEach((singleCode, index) => {
      let codeValue = value?.[index];
      const isWrongSetting = !(codeValue instanceof Array);
      if (isWrongSetting) {
        codeValue = value;
      }
      if (codeValue instanceof Array) {
        codeValue.forEach((singleVal) => {
          result.push(action(singleCode, singleVal, selfValueItem));
        });
      } else {
        result.push(action(singleCode, codeValue, selfValueItem));
      }
    });
  });
  return result;
};
const defaultCheck = () => true;
// global.multiAction = multiAction;
export class MutexObjectManager {
  mutexKey = 'mutex';
  stateCodeKey = 'stateCode';
  valueKey = 'value';
  selfValueKey = 'selfValue';
  toastMsgKey = 'toastMsg';

  // 最终输出的结果
  instance = {};
  constructor({ mutexKey, stateCodeKey, valueKey, toastMsgKey, selfValueKey } = {}) {
    mutexKey && (this.mutexKey = mutexKey);
    stateCodeKey && (this.stateCodeKey = stateCodeKey);
    valueKey && (this.valueKey = valueKey);
    selfValueKey && (this.selfValueKey = selfValueKey);
    toastMsgKey && (this.toastMsgKey = toastMsgKey);
    // 获得创建对象的管理器
    this.instance.getManager = () => this;
  }
  /**
   * 输出最终配置的方法
   */
  get value() {
    return this.instance;
  }
  /**
   * 增加一项配置
   * !需要操作的状态code
   * @param {string} selfCode 自身状态code (逗号分割会生成多个配置项)
   * @param {Array[object]} mutex 互斥状态配置项数组
   * @param {string|Array} selfValue 自身状态值,传入数组会生成多个配置项
   */
  add(selfCode, mutex = [], selfValue) {
    const fixItem = (x, val) => {
      x = { ...x };
      if (val === undefined) {
        return x;
      }
      x.item && (x.item = { ...x.item, selfValue: val });
      x[this.selfValueKey] = val;
      return x;
    };
    multiAction(selfCode, selfValue, null, (code, val) => {
      const mutexArray = [];
      mutex.forEach((mutexItem) => {
        if (mutexItem instanceof Array) {
          mutexItem.forEach((x) => {
            mutexArray.push(fixItem(x, val));
          });
        } else {
          mutexArray.push(fixItem(mutexItem, val));
        }
      });
      if (this.instance[code]) {
        this.instance[code][this.mutexKey].push(...mutexArray);
      } else {
        this.instance[code] = {
          [this.mutexKey]: mutexArray,
        };
      }
    });
    return this;
  }
  /**
   * @typedef {Object} StateCode
   * @property {string} stateCode 状态state code, 逗号分割会生成多个配置项
   * @property {string|Array} value 状态值,传入数组会生成多个配置项
   * @property {string|function} toastMsg 提示信息
   * @property {string|Array} selfValue 自身状态值,传入数组会生成多个配置项
   * @property {function} check 校验当前item是否可以生效的方法
   */

  /**
   * 创建一条mutex的项
   * !需要操作的状态在其他状态什么值的场景下,触发提示
   * @param {string|StateCode} stateCode 状态state code, 逗号分割会生成多个配置项
   * 如果传入对象，会直接解构对象
   * @param {string|Array} value 状态值,传入数组会生成多个配置项
   * @param {string|function} toastMsg 提示信息
   * 如果传入function，会在执行时传入
   * {command, commandValue, states, enableAction, ...extra}
   * 参数里的command,在小程序场景一般是状态code，commandValue是状态值
   * 如果返回string，会将这个string作为toast提示信息
   * 如果不返回,不会提示
   * 因此这里的toastMsg实际是MutexArrayManager配置方式里的action
   * 但大部分场景下，这里用于配置消息，或者返回消息的方法
   * 有的时候，需要根据states才能最终决定返回什么消息文本，
   * 这里就可以传入一个方法读取states
   * 真正像action一样的用法很少
   * @param {string|Array[string]} selfValue 自身状态值,传入数组会生成多个配置项
   * @param {object} p
   * @param {function} p.check 校验当前item是否可以生效的方法
   */
  item(stateCode, value, toastMsg, selfValue, { check = defaultCheck } = {}) {
    if (!(typeof stateCode === 'string')) {
      /**
       * 兼容直接把一整条配置传进来的懒惰行为
       */
      const {
        stateCode: newStateCode,
        value: newValue,
        toastMsg: newToastMsg,
        selfValue: newSelfValue,
        check: newCheck,
      } = stateCode || {};
      return this.item(newStateCode, newValue, newToastMsg, newSelfValue, {
        check: newCheck,
      });
    }
    return multiAction(stateCode, value, selfValue, (code, val, sVal) => {
      const itemCheck =
        check === defaultCheck
          ? check
          : (p = {}) => {
            return check({
              ...p,
              item: realItem,
            });
          };
      const realItem = {
        stateCode: code,
        value: val,
        toastMsg,
        selfValue: sVal,
        check: itemCheck,
      };

      return {
        [this.stateCodeKey]: code,
        [this.valueKey]: val,
        [this.toastMsgKey]: toastMsg,
        // 和配置提示命名一致的对象
        item: realItem,
        check: itemCheck,
        ...(sVal !== undefined
          ? {
            [this.selfValueKey]: sVal,
          }
          : {}),
      };
    });
  }
  /**
   * 直接接受一个完整的配置对象
   * (适用于懒得一个一个配置的场景)
   */
  accept(mutexObject = {}) {
    Object.assign(this.instance, mutexObject);
    return this;
  }
  /**
   * 校验是否通过
   * @param {object} p
   * @param {string} p.command 指令（一般是状态code，也可能是本地变量key）
   * @param {string} p.commandValue 指令值（一般是状态值）
   * @param {object} p.states 设备整个状态对象
   * @param {boolean} p.enableAction 是否执行动作
   * @param {object} p.extra 其他参数
   * 从目前使用看，已经出现过的额外的参数是指开机弹窗的自定义动作
   * {onPowerOff,onPowerOffCancel}
   * @returns {boolean} 是否通过
   */
  check({ command, commandValue, states, enableAction = true, ...extra } = {}) {
    const mutexItem = this.instance[command];
    if (!mutexItem) {
      return true;
    }
    const list = mutexItem.mutex;
    const msgItem = list
      .filter((x) => {
        return x.check
          ? (x.check({
            command,
            commandValue,
            code: command,
            value: commandValue,
            states,
            enableAction,
            ...extra,
          }) ?? false)
          : defaultCheck();
      })
      .find((x) => {
        const match = `${states[x[this.stateCodeKey]]}` === `${x.value}`;
        if (x[this.selfValueKey] !== undefined) {
          return `${commandValue}` === `${x[this.selfValueKey]}` && match;
        }
        return match;
      });
    if (!msgItem) {
      return true;
    }
    if (enableAction) {
      // console.log('触发互斥指令提示', command, commandValue, states, extra);
      const msg =
        typeof msgItem[this.toastMsgKey] === 'function'
          ? msgItem[this.toastMsgKey]({
            command,
            commandValue,
            code: command,
            value: commandValue,
            item: msgItem?.item ?? msgItem,
            states,
            enableAction,
            ...extra,
          })
          : msgItem[this.toastMsgKey];
      const len = msg?.length ?? 0;
      const duration = ((len - (len % 8)) / 8) * 1500;
      // console.warn('触发互斥指令提示', msg, msgItem,Date.now());
      msg &&
        JHKToast({
          brandTheme: 'york',
          message: msg,
          duration: duration || 2000,
        });
    }
    return false;
  }
}
export class MutexArrayManager {
  stateCodeKey = 'code';
  valueKey = 'status';
  selfCodeKey = 'selfCommand';
  selfValueKey = 'selfCommandStatus';
  actionKey = 'action';
  whiteListKey = 'allowCommands';
  blackListKey = 'notAllowCommands';

  // 最终输出的结果
  instance = [];
  constructor({ stateCodeKey, valueKey, selfCodeKey, selfValueKey, actionKey, whiteListKey, blackListKey } = {}) {
    stateCodeKey && (this.stateCodeKey = stateCodeKey);
    valueKey && (this.valueKey = valueKey);
    selfCodeKey && (this.selfCodeKey = selfCodeKey);
    selfValueKey && (this.selfValueKey = selfValueKey);
    actionKey && (this.actionKey = actionKey);
    whiteListKey && (this.whiteListKey = whiteListKey);
    blackListKey && (this.blackListKey = blackListKey);
    // 获得创建对象的管理器
    this.instance.getManager = () => this;
  }
  /**
   * 输出最终配置的方法
   */
  get value() {
    return this.instance;
  }
  /**
   * 增加一项配置或多项配置
   */
  push(...args) {
    args.forEach((item) => {
      if (item instanceof Array) {
        this.instance.push(...item);
      } else {
        this.instance.push(item);
      }
    });
    return this;
  }
  /**
   * 创建一条mutex的项
   * ! 当某个状态为指定值的时候，哪些指令可以执行，哪些指令不能执行
   * @param {object} p
   * @param {string} p.stateCode 状态state code, 逗号分割会生成多个配置项
   * @param {string|Array} p.value 状态值,传入数组会生成多个配置项
   * @param {string} p.selfCode 自身状态 code
   * @param {string|Array[string]} p.selfValue 自身状态值,传入数组会生成多个配置项
   * @param {function} p.action 满足条件执行的动作
   * @param {Array[string]} p.blackList 黑名单状态code数组（优先）
   * @param {Array[string]} p.whiteList 白名单状态code数组
   * @param {function} p.check 校验当前item是否可以生效的方法
   */
  item({ stateCode, value, selfCode, selfValue, action, whiteList, blackList, check = defaultCheck } = {}) {
    return multiAction(stateCode, value, selfValue, (code, val, sVal) => {
      const itemCheck =
        check === defaultCheck
          ? check
          : (p = {}) => {
            return check({
              ...p,
              item: realItem,
            });
          };
      const realItem = {
        stateCode: code,
        value: val,
        selfCode,
        selfValue: sVal,
        action,
        whiteList,
        blackList,
        check: itemCheck,
      };
      return {
        [this.stateCodeKey]: code,
        [this.valueKey]: val,
        item: realItem,
        check: itemCheck,
        ...(selfCode !== undefined
          ? {
            [this.selfCodeKey]: selfCode,
          }
          : {}),
        ...(sVal !== undefined
          ? {
            [this.selfValueKey]: sVal,
          }
          : {}),
        [this.actionKey]: action,
        ...(whiteList !== undefined
          ? {
            [this.whiteListKey]: whiteList,
          }
          : {}),
        ...(blackList !== undefined
          ? {
            [this.blackListKey]: blackList,
          }
          : {}),
      };
    });
  }
  /**
   * 直接接受一个完整的配置对象
   * (适用于懒得一个一个配置的场景)
   */
  accept(mutexArray = []) {
    this.instance = [...this.instance, ...mutexArray];
    // 获得创建对象的管理器
    this.instance.getManager = () => this;
    return this;
  }
  /**
   * 校验方法
   * @param {object} p
   * @param {string} p.command 指令（一般是状态code，也可能是本地变量key）
   * @param {string} p.commandValue 指令值（一般是状态值）
   * @param {object} p.states 设备整个状态对象
   * @param {boolean} p.enableAction 是否执行动作
   * @param {object} p.extra 其他参数
   * 从目前使用看，已经出现过的额外的参数是指开机弹窗的自定义动作
   * {onPowerOff,onPowerOffCancel}
   * @returns {boolean} 是否通过
   */
  check({ command, commandValue, states, enableAction = true, ...extra } = {}) {
    const result = !this.instance.some((mutex) => {
      const {
        [this.stateCodeKey]: code,
        [this.valueKey]: status,
        [this.selfCodeKey]: selfCommand,
        [this.selfValueKey]: selfCommandValue,
        [this.whiteListKey]: allowCommands,
        [this.blackListKey]: notAllowCommands,
        [this.actionKey]: action,
        check = defaultCheck,
      } = mutex;
      if (
        !check({
          command,
          commandValue,
          code: command,
          value: commandValue,
          states,
          enableAction,
          ...extra,
        })
      ) {
        return false;
      }
      if (`${states[code]}` !== `${status}`) {
        return false;
      }
      if (selfCommand && selfCommand === command) {
        if (selfCommandValue !== undefined) {
          if (selfCommandValue === commandValue) {
            return false;
          }
          // 不匹配场景继续向下判断
        } else {
          return false;
        }
      }
      const actionParam = {
        command,
        commandValue,
        code: command,
        value: commandValue,
        states,
        enableAction,
        item: mutex?.item ?? mutex,
        ...extra,
      };
      if (notAllowCommands && notAllowCommands.some((x) => x === command)) {
        // console.warn('Blocked by local mutex notAllowCommands check; Your actions',actionParam);
        enableAction && action && action(actionParam);
        return true;
      }
      if (allowCommands && !allowCommands.some((x) => x === command)) {
        // console.warn('Blocked by local mutex allowCommands check; Your actions',actionParam);
        enableAction && action && action(actionParam);
        return true;
      }
      return false;
    });
    return result;
  }
}
