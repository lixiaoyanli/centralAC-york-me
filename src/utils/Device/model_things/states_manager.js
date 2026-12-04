class States {
  constructor(initStates) {
    this._states = { ...initStates };
  }
  getItem(key) {
    return this._states[key];
  }
  setItem(key, value) {
    this._states[key] = value;
  }
  get() {
    return this._states;
  }
  set(states) {
    this._states = { ...this._states, ...states };
  }
  setForce(states) {
    this._states = states;
  }
  removeItem(key) {
    // eslint-disable-next-line no-unused-vars
    const { [key]: _removedItem, ...newStates } = this._states;
    this._states = newStates;
  }
  clear() {
    this._states = {};
  }
}

class Unique {
  constructor() {
    this._id = 0;
  }
  get() {
    return this._id;
  }
  add() {
    this._id += 1;
    if (this._id >= Unique.MAX) {
      this._id = 0;
    }
    return this.get();
  }
}
Unique.MAX = 1000 * 1000 * 1000;

const DEFAULT_LOCK_TIME = 3000;
class LockStates extends States {
  constructor(initStates, lockTime) {
    super(initStates);
    this._lockTime = lockTime > 0 ? lockTime : DEFAULT_LOCK_TIME;
  }
  isItemLocking(key, timestamp) {
    const item = this.getItem(key);
    if (!item) {
      return false;
    }
    const targetTime = timestamp ?? Date.now();
    return targetTime - item[0] <= this._lockTime;
  }
}

export class StatesManager {
  constructor(states, defaultLockTime) {
    this.statesMap = {
      local: new States(),
      localIds: new States(),
      prev: new States(),
      lock: new LockStates({}, defaultLockTime),
      real: new States(states),
    };
    this.actionQnique = new Unique();
    this.requestQnique = new Unique();
  }

  _set(statesInsatnce, newStates) {
    // console.log('statesInsatnce?.set', statesInsatnce?.set);
    if (statesInsatnce?.set) {
      statesInsatnce.set(newStates);
    }
  }

  _setForce(statesInsatnce, newStates) {
    // console.log('statesInsatnce?.set', statesInsatnce?.set);
    if (statesInsatnce?.set) {
      statesInsatnce.setForce(newStates);
    }
  }

  set(statesMap, force = false) {
    if (force) {
      Object.keys(statesMap).forEach((statesMapKey) => {
        this._setForce(this.statesMap[statesMapKey], statesMap[statesMapKey]);
      });
      return;
    }
    Object.keys(statesMap).forEach((statesMapKey) => {
      this._set(this.statesMap[statesMapKey], statesMap[statesMapKey]);
    });
  }

  setLocal(local) {
    const actionId = this.actionQnique.add();
    const stateKeys = Object.keys(local);
    const localIds = stateKeys.reduce((res, key) => {
      res[key] = actionId;
      return res;
    }, {});
    this.set({ local, localIds });
    return { actionId, stateKeys };
  }

  setPrev(prev, stateKeys) {
    const now = Date.now();
    const lock = stateKeys.reduce((res, key) => {
      res[key] = [now];
      return res;
    }, {});
    this.set({ prev, lock });
  }

  removeLocalItems(stateKeys, actionId) {
    const local = { ...this.statesMap.local.get() };
    const localIds = { ...this.statesMap.localIds.get() };
    const removedKeys = [];
    stateKeys.forEach((stateKey) => {
      if (localIds[stateKey] === actionId) {
        delete localIds[stateKey];
        delete local[stateKey];
        removedKeys.push(stateKey);
      }
    });
    // console.log(removedKeys, localIds, local);
    this.set({ local, localIds }, true);
    return { removedKeys };
  }

  getShowStates() {
    const realStates = this.statesMap.real.get();
    const localStates = this.statesMap.local.get();
    const prevStates = this.statesMap.prev.get();
    const lockStates = this.statesMap.lock;
    const showStates = {};
    const now = Date.now();
    // console.log(Object.keys(realStates));
    Object.keys(realStates).forEach((realStateKey) => {
      // console.log(realStateKey, lockStates.isItemLocking(realStateKey, now));
      if (lockStates.isItemLocking(realStateKey, now)) {
        showStates[realStateKey] = localStates[realStateKey] ?? prevStates?.[realStateKey];
        return;
      }
      showStates[realStateKey] = localStates?.[realStateKey] ?? realStates[realStateKey];
    });
    // console.log('getShowStates', showStates);
    return showStates;
  }
}
const createRecordManager = ({ local = {}, getStateManager, updateStates: updateStatesAction = () => {} } = {}) => {
  const stateManager = getStateManager();
  let actionInfo;
  let requestId;
  const updateStates = () => {
    const { actionId, stateKeys } = stateManager.setLocal(local);
    const combine = stateManager.getShowStates();
    combine.eventName = 'local combine';
    combine.actionId = actionId;
    actionInfo = { actionId, stateKeys };
    updateStatesAction(combine);
    return combine;
  };
  const startRequest = () => {
    requestId = stateManager.requestQnique.add();
    return requestId;
  };
  const init = () => {
    updateStates();
    startRequest();
    return recordManager;
  };
  const onSuccess = (newLocal = {}, { setReal = false } = {}) => {
    const currentRequestId = stateManager.requestQnique.get();
    stateManager.setPrev(newLocal, actionInfo.stateKeys);
    if (requestId === currentRequestId) {
      stateManager.removeLocalItems(actionInfo.stateKeys, actionInfo.actionId);
    }
    if (setReal) {
      stateManager.set({ real: newLocal });
    }
    const prevState = stateManager.getShowStates();
    prevState.eventName = 'controlWifiDevice';
    updateStatesAction(prevState);
    return prevState;
  };
  const onError = () => {
    const currentRequestId = stateManager.requestQnique.get();
    if (requestId === currentRequestId) {
      stateManager.removeLocalItems(actionInfo.stateKeys, actionInfo.actionId);
    }
    const resetState = stateManager.getShowStates();
    resetState.eventName = 'reset local';
    updateStatesAction(resetState);
    return resetState;
  };
  const onReceive = ({ eventName = 'getWifiDevice' } = {}) => {
    stateManager.set({ real: local });
    const realState = stateManager.getShowStates();
    realState.eventName = eventName;
    updateStatesAction(realState);
    return realState;
  };
  const recordManager = {
    updateStates,
    startRequest,
    init,
    onSuccess,
    onError,
    onReceive,
    get actionId() {
      return actionInfo?.actionId;
    },
    get stateKeys() {
      return actionInfo?.stateKeys;
    },
    get requestId() {
      return requestId;
    },
  };
  return recordManager;
};
export const bindRecordManager = ({
  // {state,key}
  getStateAndKey = () => ({}),
  updateStates = () => {},
} = {}) => {
  const stateManagers = {};
  function getStateManager() {
    const { state = {}, key: deviceId } = getStateAndKey();
    if (!stateManagers[deviceId]) {
      stateManagers[deviceId] = new StatesManager(state);
    }
    return stateManagers[deviceId];
  }
  return function (local = {}) {
    return createRecordManager({ local, getStateManager, updateStates });
  };
};
