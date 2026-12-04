import Vue from 'vue';
import JHKDialog from '../components/JHKDialog.vue';

class DialogCmd {
  constructor() {
    this.instance = null;
    this.isDialogOpen = false;
    // 初始化进行中的去重状态
    this.initializing = false;
    this.pendingPromise = null;
    this.pendingOptions = null;
  }
  // 清扫残留的对话框和overlay元素。
  // 不依赖 this.instance（调用时可能已被置空），直接按 initInstance 中
  // 硬编码的约定类名清理；这两个类名仅本组件使用，不会误伤业务侧弹窗
  cleanupLeftoverElements() {
    const dialogs = document.querySelectorAll('.van-dialog.jhk-dialog-class');
    dialogs.forEach((dialog) => {
      dialog.remove();
    });

    const overlays = document.querySelectorAll('.van-overlay.jhk-dialog-overlay');
    overlays.forEach((overlay) => {
      overlay.remove();
    });
  }
  // 并发去重：初始化进行中（实例挂载完成前）再次调用 confirm/alert 时，
  // 不再新建实例覆盖 this.instance（孤儿蒙层根源），而是合并 options
  // （后到的文案/标题等覆盖先到的）并返回同一个 promise，
  // 业务侧 await 行为不变
  initInstance(options) {
    if (this.initializing) {
      this.pendingOptions = { ...this.pendingOptions, ...options };
      return this.pendingPromise;
    }
    this.initializing = true;
    this.pendingOptions = { ...options };

    this.pendingPromise = new Promise((resolve, reject) => {
      this.mountDialog(resolve, reject);
    });
    return this.pendingPromise;
  }
  async mountDialog(resolve, reject) {
    // 在创建新实例前，先销毁现有实例，包括遗留的
    await this.destroyAllExistingInstance();

    const options = this.pendingOptions;

    this.isDialogOpen = true;
    const that = this;
    // 使用Vue.extend()创建一个JHKDialog组件构造器
    const constructor = Vue.extend(JHKDialog);

    // 创建组件实例，并传参，添加类名到dialog和overlay
    that.instance = new constructor({
      propsData: {
        show: true,
        ...options,
        className: options.className ? `jhk-dialog-class ${options.className}` : 'jhk-dialog-class',
        overlayClass: 'jhk-dialog-overlay',
        callback: (action) => {
          if (action === 'confirm') {
            resolve(action);
          } else {
            reject(action);
          }
          that.close();
        },
      },
    });
    // 挂载组件到body
    const div = document.createElement('div');
    document.body.appendChild(div);
    that.instance.$mount(div);
    that.instance.$once('hook:destroyed', () => {
      that.isDialogOpen = false;
    });

    // 实例挂载后关闭"初始化进行中"窗口：
    // 此后再来的 confirm/alert 走正常销毁重建流程
    await Vue.nextTick();
    that.initializing = false;
    that.pendingPromise = null;
    that.pendingOptions = null;
  }
  // 销毁现有实例的方法
  destroyExistingInstance() {
    if (this.instance) {
      try {
        this.instance.$el.remove();
        this.instance.$destroy();
      } catch (error) {
        console.log('Error destroying dialog instance:', error);
      } finally {
        this.instance = null;
        this.isDialogOpen = false;
        // get-container="body" 会把 overlay 传送到 body 下，
        // $el.remove() 可能只移除占位节点，这里同步清扫避免蒙层残留
        this.cleanupLeftoverElements();
      }
    }
    return Promise.resolve();
  }
  // 销毁现有实例并清扫残留
  async destroyAllExistingInstance() {
    this.destroyExistingInstance();

    // 用 nextTick 等待 DOM 更新后做一次兜底清扫（替代原 100ms setTimeout，
    // 初始化进行中的窗口随之缩短到一个渲染周期，100ms 竞态不复存在）
    await Vue.nextTick();
    this.cleanupLeftoverElements();
  }
  // 消息确认弹框，确定和取消按钮
  confirm(options) {
    return this.initInstance(options);
  }
  // 消息提示弹框，只有一个确认按钮
  alert(options) {
    return this.initInstance({ ...options, showCancelButton: false });
  }
  // 关闭弹框
  close() {
    this.destroyExistingInstance();
  }
}

const JHKDialogCmd = new DialogCmd();
export { JHKDialogCmd };
