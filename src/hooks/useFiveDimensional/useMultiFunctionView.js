import { find as $LoFind, debounce as $LoDebounce, throttle as $LoThrottle } from 'lodash-es';
import { computed } from 'vue';
import { useStore } from '../vueApi';
import { findFunctionView, isActionFunction, FV_ACTIONS, FV_MUTATIONS } from '@/hooks/useDeviceFunctionView/utils';
import { STORE_MODELE_NAMESPACES } from '@/store/types';
import { executeDeviceActions, execute } from '@/utils/Device/control';
import { unTrustStatus } from '@/utils/Device/make-trust-status';

function createFunctionStore(windSpeedFunctionView, switchFunctionView) {
  let currentChangeId = 0;
  function addChangeId() {
    currentChangeId += 1;
    if (currentChangeId >= 100000) {
      currentChangeId = 0;
    }
    return currentChangeId;
  }

  let currentTempId = 0;
  function addTempId() {
    currentTempId += 1;
    if (currentTempId >= 100000) {
      currentTempId = 0;
    }
    return currentTempId;
  }

  const { code: autoWindCode, attribute: autoAttribute } = $LoFind(windSpeedFunctionView?.states, (item) => {
    return item.code.includes('auto');
  });
  const { code: windSpeedCode, attribute: windSpeedAttribute } = $LoFind(windSpeedFunctionView?.states, (item) => {
    return !item.code.includes('auto');
  });
  const switchCode = switchFunctionView?.states?.[0]?.code;
  const switchAttribute = switchFunctionView?.states?.[0]?.attribute;

  async function executeActionsNow({ dispatch, commit, rootState }, payload) {
    const switchStatus = rootState?.deviceStatus[switchCode] === '1';
    let deviceActions = [];
    // 关闭按钮，只下发关闭指令
    if (payload?.flagCode === 'switchValue') {
      deviceActions = [
        {
          command: switchFunctionView?.action?.command,
          params: {
            [switchAttribute]: payload?.stateValue,
          },
        },
      ];
      // 自动按钮：下发开启+自动开
    } else if (payload?.flagCode === 'autoWind') {
      if (switchStatus || !switchFunctionView?.action?.command) {
        deviceActions = [
          {
            command: windSpeedFunctionView?.action?.command,
            params: {
              [autoAttribute]: payload?.stateValue,
            },
          },
        ];
      } else {
        deviceActions = [
          {
            command: switchFunctionView?.action?.command,
            params: {
              [switchAttribute]: 1,
            },
          },
          {
            command: windSpeedFunctionView?.action?.command,
            params: {
              [autoAttribute]: payload?.stateValue,
            },
          },
        ];
      }

      // 风速：下发开启+风速
    } else if (payload?.flagCode === 'windSpeed') {
      if (switchStatus || !switchFunctionView?.action?.command) {
        deviceActions = [
          {
            command: windSpeedFunctionView?.action?.command,
            params: {
              [windSpeedAttribute]: payload?.stateValue,
            },
          },
        ];
      } else {
        deviceActions = [
          {
            command: switchFunctionView?.action?.command,
            params: {
              [switchAttribute]: '1',
            },
          },
          {
            command: windSpeedFunctionView?.action?.command,
            params: {
              [windSpeedAttribute]: payload?.stateValue,
            },
          },
        ];
      }
    }

    const localChangeId = addChangeId();
    // console.log(deviceActions);
    let executed = false;
    const deviceActionsFilter = deviceActions.filter((_) => _.command);
    if (!payload?.flagMutex) {
      executed = await executeDeviceActions(deviceActionsFilter);
    } else {
      executed = await execute(deviceActionsFilter);
    }
    if (localChangeId !== currentChangeId) {
      return;
    }
    if (executed) {
      unTrustStatus([autoWindCode, windSpeedCode, switchCode].filter(Boolean));
      // 不再本地写入 deviceStatus，统一由云端推送刷新，避免 execute 立即返回时提前污染状态
      // dispatch(FV_ACTIONS.UPDATE_STATUS, payload);

      // 调节风速时，自动和风速是相互独立的状态，下发风速指令不会同步关闭自动。
      // 临时状态在 CLEAR_TEMP 后会被清空，此时 getter 回读本地 deviceStatus，
      // 若不乐观写入，风速会跳回旧值、自动也仍为开启，等云端上报后才刷新，产生跳变。
      // 因此这里手动乐观更新本地状态（配合上方 unTrustStatus 屏蔽过期上报）：
      //   1. 写入本次风速值，避免风速跳回上一次状态；
      //   2. 将 autoWind 置 '0'，设备收到具体风速后会自然退出自动，无需额外下发指令。
      if (payload?.flagCode === 'windSpeed') {
        if (windSpeedCode) {
          commit(
            'setDeviceStatusItem',
            {
              code: windSpeedCode,
              value: payload?.stateValue,
            },
            { root: true },
          );
        }
        if (autoWindCode) {
          commit(
            'setDeviceStatusItem',
            {
              code: autoWindCode,
              value: '0',
            },
            { root: true },
          );
        }
      } else if (payload?.flagCode === 'autoWind') {
        // 点击自动按钮同理需要乐观更新，否则临时状态清空后会跳回旧值：
        //   1. 将 autoWind 置为本次下发值（'1' 开启）；
        //   2. 自动开启时风速展示为 1%，同步乐观写入风速值为 '1'。
        if (autoWindCode) {
          commit(
            'setDeviceStatusItem',
            {
              code: autoWindCode,
              value: payload?.stateValue,
            },
            { root: true },
          );
        }
        if (windSpeedCode) {
          commit(
            'setDeviceStatusItem',
            {
              code: windSpeedCode,
              value: '1',
            },
            { root: true },
          );
        }
      }
    }
    // 清除临时状态
    dispatch(FV_ACTIONS.CLEAR_TEMP, payload);
    return executed;
  }

  const executeActionsDeb = $LoDebounce(executeActionsNow, 1000, {
    leading: false,
    trailing: true,
  });

  return {
    namespaced: true,
    state() {
      return {
        tempStates: {
          autoWind: '',
          windSpeed: '',
          switchValue: '',
        },
      };
    },
    getters: {
      autoWind(state, _getters, rootStore) {
        return state.tempStates.autoWind || rootStore.deviceStatus[autoWindCode];
      },
      windSpeed(state, _getters, rootStore) {
        return state.tempStates.windSpeed || rootStore.deviceStatus[windSpeedCode];
      },
      switchValue(state, _getters, rootStore) {
        return state.tempStates.switchValue || rootStore.deviceStatus[switchCode];
      },
    },
    mutations: {
      [FV_MUTATIONS.CHANGE_TEMP](state, payload) {
        state.tempStates = payload.value;
      },
    },
    actions: {
      [FV_ACTIONS.UPDATE_TEMP]({ commit }, payload) {
        let tempStates = {};
        // 关闭按钮，只下发关闭指令
        if (payload?.flagCode === 'switchValue') {
          tempStates = {
            autoWind: '',
            windSpeed: '',
            switchValue: '0',
          };
          // 自动按钮：下发开启+自动开
        } else if (payload?.flagCode === 'autoWind') {
          tempStates = {
            autoWind: '1',
            windSpeed: '',
            switchValue: '1',
          };
          // 风速：下发开启+自动关+风速
        } else if (payload?.flagCode === 'windSpeed') {
          tempStates = {
            autoWind: '0',
            windSpeed: payload?.stateValue,
            switchValue: '1',
          };
        }
        commit({
          type: FV_MUTATIONS.CHANGE_TEMP,
          value: tempStates,
        });
      },
      [FV_ACTIONS.CLEAR_TEMP]({ commit }, payload) {
        if (payload?.tempId !== currentTempId) {
          return;
        }
        commit({
          type: FV_MUTATIONS.CHANGE_TEMP,
          value: {
            autoWind: '',
            windSpeed: '',
            switchValue: '',
          },
        });
      },
      [FV_ACTIONS.UPDATE_STATUS]({ commit }, payload) {
        // 根据 flagCode 动态选择正确的 deviceStatus key
        let code = payload?.stateCode;
        if (payload?.flagCode === 'autoWind') {
          code = autoWindCode;
        } else if (payload?.flagCode === 'windSpeed') {
          code = windSpeedCode;
        } else if (payload?.flagCode === 'switchValue') {
          code = switchCode;
        }
        commit(
          'setDeviceStatusItem',
          {
            code,
            value: payload?.stateValue,
          },
          { root: true },
        );
      },
      [`${FV_ACTIONS.CALL_ACTION}`]({ dispatch, commit, rootState }, payload) {
        payload.tempId = addTempId();
        // 更新临时状态
        dispatch(FV_ACTIONS.UPDATE_TEMP, payload);
        executeActionsNow({ dispatch, commit, rootState }, payload);
      },
      [`${FV_ACTIONS.CALL_ACTION}:debounce`]({ dispatch, commit, rootState }, payload) {
        // TODO-是否需要校验互斥？不校验
        payload.tempId = addTempId();
        // 更新临时状态
        dispatch(FV_ACTIONS.UPDATE_TEMP, payload);
        executeActionsDeb({ dispatch, commit, rootState }, payload);
      },
      [`${FV_ACTIONS.CALL_ACTION}:changTemp`]({ dispatch }, payload) {
        // 更新临时状态
        dispatch(FV_ACTIONS.UPDATE_TEMP, payload);
      },
    },
  };
}

function useStates(windSpeedFunctionView, switchFunctionView, $rootStore, storePathes) {
  const autoWind = computed(() => {
    return $rootStore.getters[storePathes?.concat('autoWind').join('/')];
  });
  const windSpeed = computed(() => {
    return $rootStore.getters[storePathes?.concat('windSpeed').join('/')];
  });
  const switchValue = computed(() => {
    return $rootStore.getters[storePathes?.concat('switchValue').join('/')];
  });
  const autoWindCode = $LoFind(windSpeedFunctionView?.states, (item) => {
    return item.code.includes('auto');
  })?.code;

  return {
    hasAutoWind: Boolean(autoWindCode),
    autoWind,
    windSpeed,
    switchValue,
  };
}

function useActions(windSpeedFunctionView, switchFunctionView, $rootStore, storePathes, hasSwitchFunction) {
  if (!isActionFunction(windSpeedFunctionView) || (!isActionFunction(switchFunctionView) && hasSwitchFunction)) {
    console.info('no action in function views');
    // console.info(JSON.stringify(switchFunctionView));
    return {
      support: false,
    };
  }
  const changeStatus = ({ stateCode, stateValue, flagCode }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}`;
    $rootStore.dispatch({
      type: path,
      stateCode,
      stateValue,
      flagCode,
    });
  };
  const changeStatusDebounce = ({ stateCode, stateValue, flagCode }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:debounce`;
    $rootStore.dispatch({
      type: path,
      stateCode,
      stateValue,
      flagCode,
    });
  };
  const changeStatusNoCheckMutex = ({ stateCode, stateValue, flagCode, flagMutex }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}`;
    $rootStore.dispatch({
      type: path,
      stateCode,
      stateValue,
      flagCode,
      flagMutex,
    });
  };
  const changeStatusTemp = ({ stateCode, stateValue, flagCode }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:changTemp`;
    $rootStore.dispatch({
      type: path,
      stateCode,
      stateValue,
      flagCode,
    });
  };

  return {
    changeStatus: (stateCode, stateValue, flagCode) => changeStatus({ stateCode, stateValue, flagCode }),
    changeStatusThro: $LoThrottle(
      (stateCode, stateValue, flagCode) => changeStatus({ stateCode, stateValue, flagCode }),
      1000,
    ),
    changeStatusDebounce: (stateCode, stateValue, flagCode) =>
      changeStatusDebounce({ stateCode, stateValue, flagCode }),
    // 不校验互斥逻辑
    changeStatusNoCheckMutex: $LoThrottle(
      (stateCode, stateValue, flagCode) =>
        changeStatusNoCheckMutex({
          stateCode,
          stateValue,
          flagCode,
          flagMutex: true,
        }),
      1000,
    ),
    // 只改变临时状态，不下发指令
    changeStatusTemp: (stateCode, stateValue, flagCode) => changeStatusTemp({ stateCode, stateValue, flagCode }),
  };
}

/**
 * 功能视图通用 hook
 * @param {string} windSpeedFunctionCode 风速的功能视图 code
 * @param {string} switchFunctionCode 新风、净化开关的功能视图 code
 * @returns functionInfo
 * {
 *   support: 不支持这个 functionCode 时返回false
 *
 * }
 */
export default function useMultiFunctionView(windSpeedFunctionCode, switchFunctionCode) {
  const $rootStore = useStore();
  const deviceFunctions = $rootStore.state.deviceFunctions;
  const windSpeedFunctionView = findFunctionView(deviceFunctions, windSpeedFunctionCode);
  const switchFunctionView = findFunctionView(deviceFunctions, switchFunctionCode);
  const hasSwitchFunction = Boolean(switchFunctionCode);
  if (!windSpeedFunctionView || (!switchFunctionView && switchFunctionCode)) {
    if (!windSpeedFunctionView) {
      console.warn(`no such code ${windSpeedFunctionCode} in function views`);
    } else {
      console.warn(`no such code ${switchFunctionCode} in function views`);
    }
    return {
      support: false,
    };
  }

  const storePathes = [
    STORE_MODELE_NAMESPACES.DEVICE_FUNCTIONS,
    windSpeedFunctionView?.code + '-' + switchFunctionView?.code,
  ];
  if (!$rootStore.hasModule(storePathes)) {
    $rootStore.registerModule(storePathes, createFunctionStore(windSpeedFunctionView, switchFunctionView));
  }
  const { autoWind, windSpeed, switchValue, hasAutoWind } = useStates(
    windSpeedFunctionView,
    switchFunctionView,
    $rootStore,
    storePathes,
  );
  const actions = useActions(windSpeedFunctionView, switchFunctionView, $rootStore, storePathes, hasSwitchFunction);
  return {
    windSpeedFunctionView: {
      functionView: windSpeedFunctionView,
      hasAutoWind,
      autoWind,
      hasWindSpeed: windSpeedFunctionView,
      windSpeed,
    },
    switchFunctionView: {
      functionView: switchFunctionView,
      hasSwitchValue: switchFunctionView,
      switchValue,
    },
    actions,
  };
}
