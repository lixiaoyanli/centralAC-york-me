/**
 * controlDevice单个手动调用接口成功失败返回结果，
 * setTriggercontrolDevice接口调用后触发，
 * setTagCurrenInfo 接口调用前设置触发，设置当前触发信息，设置的值必传{tag:xxx, ....}，
 * addCallback(tag, callback) tag:唯一标记，callback:回调函数
 * triggerCallback 触发回调函数，执行回调函数逻辑
 * result；执行结果，tag：标记，actions：动作，currenInfo:当前触发信息
 */
class ExecuteCallback {
  constructor() {
    this.callbackMap = {};
    this.init();
  }
  init() {
    this.result = false;
    this.actions = [];
    this.tagCurrenInfo = {};
  }
  setTrigger(result, actions) {
    this.result = result;
    this.actions = actions;
    this.triggerCallback();
  }
  setTagCurrenInfo(value) {
    this.tagCurrenInfo = value;
  }
  addCallback(tag = 'tag', callback) {
    this.callbackMap[tag] = callback;
  }
  triggerCallback() {
    const tag = this.tagCurrenInfo?.tag;
    const hasAction = this.actions.length;
    // 当前触发回调函数
    if (this.callbackMap[tag] && hasAction) {
      this.callbackMap[tag]({
        result: this.result,
        actions: this.actions,
        tag,
        currenInfo: this.tagCurrenInfo,
      });
    }
    this.init();
  }
}

export const executeCallbackOperate = new ExecuteCallback();
