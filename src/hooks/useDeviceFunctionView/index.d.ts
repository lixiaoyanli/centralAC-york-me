/**
 * 不支持某个 code
 * FucntionCode
 * ActionCode
 * AttributeCode
 */
interface NotSupport {
  support: false;
}

// 简单描述一下计算属性的类型
// 实际上 vue 计算属性的描述更复杂
interface VueComputed<T> {
  value: T;
}

// 选项
interface Option {
  // 功能视图下发的
  code: string;
  value: string;
  name: string;
  stateName: string;
  commandName: string;
  // 额外计算的值
  // 当前选项是否激活（选中）
  active: string;
}

// 枚举类型
interface EnumState {
  // 当前值
  status: VueComputed<string>;
  // 枚举值和布尔值
  options: VueComputed<Option[]>;
  // 当前选中的值
  currentOptions: Option;
}

// 布尔类型
interface BoolState {
  // 当前值
  status: VueComputed<string>;
  // 枚举值和布尔值
  options: VueComputed<Option[]>;
  // 当前选中的值
  currentOptions: Option;
  // 真值对应的 Option（开）
  truthyOption: Option;
  // 假值对应的 Option（关）
  falsyOption: Option;
}

// 数值范围类性
interface NumberRangeState {
  // 当前值注意这里转成数值了
  status: VueComputed<number>;
  // 数值范围描述
  statusInfo: VueComputed<{
    // 同 status
    value: number;
    // 单位，可能为空字符串
    unit: string;
    // 最大值 包含
    max: number;
    // 最小值 包含
    min: number;
    // 最小步进
    // 常用值 1 0.1 0.01
    step: number;
    // 保留的小数位数 业务组件中基本用不到
    demicalLength: number;
  }>;
}

// 业务组件只需要关注和传入修改后的status值即可
// 无需关心如何到全局设值和发指令
// 由于不同的业务组件可能在点击时需要实现
// 节流或者防抖、这里不统一封装
// 业务组件可以直接使用lodash的工厂函数来包装处理
interface Action {
  // value 的类型应该和 status 类型相同
  changeStatus(value: any): void;
}

/**
 * useDeviceFunctionView 的数据结构
 */
interface UseDeviceFVResult {
  // functionCode 和 stateCode是一对多（n）
  // 所以这里可能有n个
  // 按照定义 state 和 attribute 通过 attributeCode 一一对应
  // 如果 state 对应的 attribute 不存在，会返回 NotSupport 类型
  // 这种情况基本上可以认为就是功能视图数据的问题了
  [stateCode: string]: {
    state: NotSupport | EnumState | BoolState | NumberRangeState;
    // 如果functionCode对应功能视图没有action，就返回 NotSupport，
    // 这个是正常业务场景，如设备在线状态，对智控页来说仅能读取状态而不能修改
    actions: NotSupport | Action;
    // stateCode 对用的 attributeInfo
    attributeInfo: any;
    // stateCode 对用的 stateInfo
    stateInfo: any;
  };
  // functionCode 对用的功能视图
  functionView: any;
}

export interface useDeviceFunctionView {
  (functionCode: string): UseDeviceFVResult | NotSupport;
}
