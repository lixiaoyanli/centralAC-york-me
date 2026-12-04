/**
 * 协调各个使用功能视图的产线配置管理对象
 */
export class ConfigManager {
  // !所有状态的默认值，这个必须声明(不声明会导致状态失效)
  DEFAULT_STATES = {};
  // 处理请求异常的方法（提示）
  onError = (error) => {
    console.log('控制异常：', error);
  };
  // 拦截处理功能视图状态的方法
  modifyRemoteState = (x) => x;
  // 拦截发送状态的方法
  modifySendState = (x) => x;
  // 拦截获得设备信息时数据的方法
  modifyDeviceInfo = (x) => x;
  // 指令是否可以执行的方法
  canIExecute = () => {
    // console.log('canIExecute未实现');
    return true;
  };
  // 预状态是否可用的标记
  enablePreState = true;
  // 使用stateCode代替command(stateMap内部实现)
  useStateCodeAsCommand = false;
  // ---非共用↓---------
  // 校验状态值的放行白名单
  validStateWhitelist = [];
  // 校验本地状态值的放行白名单
  validLocalWhitelist = [];
  // 存在功能开关判断的数组
  funcCompareArray = null;
  // 存在状态转换判断的数组
  stateCompareArray = null;
  // 默认的功能开关状态，没有就不用声明
  DEFAULT_FEATURES = null;
  /**
   * 默认的状态码code和attribute的映射
   * 配置流程是，给需要动态定制attribute的，传入状态code作为键值，值是根据其他状态判定attribute的方法
   * 构造stateMap时，会根据这个映射，动态设置attribute
   * 如果方法返回值无效，则使用默认的attribute
   * 例如：stateCodeAttributeMap = {
   *  'powerStatus': ({attribute,states}) => {
   *      if(states.workMode==='4'){
   *        return 'powerAutoOnOff'
   *      }
   *      if(states.workMode==='3'){
   *        return 'modes';
   *      }
   *  }
   * }
   */
  stateCodeAttributeMap = {};
  // -----------------
  constructor({
    DEFAULT_STATES,
    DEFAULT_FEATURES,
    onError,
    funcCompareArray,
    stateCompareArray,
    modifyRemoteState,
    modifySendState,
    modifyDeviceInfo,
    validStateWhitelist,
    validLocalWhitelist,
    canIExecute,
    enablePreState,
    useStateCodeAsCommand,
    stateCodeAttributeMap,
  } = {}) {
    DEFAULT_STATES && (this.DEFAULT_STATES = DEFAULT_STATES);
    DEFAULT_FEATURES && (this.DEFAULT_FEATURES = DEFAULT_FEATURES);
    onError && (this.onError = onError);
    funcCompareArray && (this.funcCompareArray = funcCompareArray);
    stateCompareArray && (this.stateCompareArray = stateCompareArray);
    modifyRemoteState && (this.modifyRemoteState = modifyRemoteState);
    modifySendState && (this.modifySendState = modifySendState);
    modifyDeviceInfo && (this.modifyDeviceInfo = modifyDeviceInfo);
    validStateWhitelist && (this.validStateWhitelist = validStateWhitelist);
    validLocalWhitelist && (this.validLocalWhitelist = validLocalWhitelist);
    canIExecute && (this.canIExecute = canIExecute);
    enablePreState !== undefined && (this.enablePreState = enablePreState);
    useStateCodeAsCommand !== undefined && (this.useStateCodeAsCommand = useStateCodeAsCommand);
    stateCodeAttributeMap && (this.stateCodeAttributeMap = stateCodeAttributeMap);
  }
  /**
   * 区分空调和其他业务
   */
  get isConvert() {
    return !!(this.funcCompareArray && this.stateCompareArray);
  }
}
