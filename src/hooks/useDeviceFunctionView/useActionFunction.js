import { reduce as $LoReduce, find as $LoFind, debounce as $LoDebounce, throttle as $LoThrottle } from 'lodash-es';
import { STORE_MODELE_NAMESPACES } from '@/store/types';
import { useStore } from '../vueApi';
import { FV_ACTIONS, isActionFunction } from './utils';
import { canIExecute } from '@/utils/Device/mutex/controlMutex';
import { executeDeviceActions, executeActions } from '@/utils/Device/control';
import { unTrustStatus } from '@/utils/Device/make-trust-status';
import { executeCallbackOperate } from '@/constants/executeCallback';

function createFunctionStore(functionView) {
  const action = functionView.action;
  const states = functionView.states;

  return {
    namespaced: true,
    state() {},
    actions: $LoReduce(
      action.params,
      (accActions, param) => {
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

        const attribute = param.attribute;
        // fix：一个stateCode对应多个attribute的情况
        const stateInfo = $LoFind(states, { attribute }) || states[0];
        const changeStatusAction = [
          STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES,
          stateInfo.code,
          FV_ACTIONS.UPDATE_STATUS,
        ].join('/');

        const changeStatusTempAction = [
          STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES,
          stateInfo.code,
          FV_ACTIONS.UPDATE_TEMP,
        ].join('/');

        const cleanStatusTempAction = [
          STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES,
          stateInfo.code,
          FV_ACTIONS.CLEAR_TEMP,
        ].join('/');

        function changeStatusTemp(context, payload) {
          payload.tempId = addTempId();
          return context.dispatch(
            {
              type: changeStatusTempAction,
              value: payload.value,
            },
            { root: true },
          );
        }

        function cleanStatusTemp(context, payload) {
          if (payload?.tempId !== currentTempId) {
            return;
          }
          context.dispatch(
            {
              type: cleanStatusTempAction,
            },
            { root: true },
          );
        }

        function changeStatusNow(context, payload) {
          return context.dispatch(
            {
              type: changeStatusAction,
              value: payload.value,
            },
            { root: true },
          );
        }
        async function executeActionsNow(context, payload) {
          // console.log(`${FV_ACTIONS.CALL_ACTION}:${attribute}`);
          const deviceAction = {
            command: action.command,
            params: {
              [attribute]: {
                value: String(payload.value).valueOf(),
              },
            },
          };
          const localChangeId = addChangeId();
          // console.log(deviceAction);
          let executed = false;
          if (!payload?.flagMutex) {
            // [actions], 不使用节流防抖
            executed = await executeDeviceActions([deviceAction], true);
          } else {
            executed = await executeActions([deviceAction]);
          }
          if (localChangeId !== currentChangeId) {
            return;
          }
          if (executed) {
            unTrustStatus(stateInfo.code);
            changeStatusNow(context, payload);
            if (payload?.onSuccess) {
              payload?.onSuccess();
            }
          }
          cleanStatusTemp(context, payload);
          return executed;
        }
        const executeActionsThro = $LoThrottle(executeActionsNow, 1000, {
          leading: true,
          trailing: true,
        });
        const executeActionsDeb = $LoDebounce(executeActionsNow, 500, {
          leading: false,
          trailing: true,
        });

        accActions[`${FV_ACTIONS.CALL_ACTION}:${attribute}`] = async function (context, payload) {
          if (!payload?.flagMutex) {
            const deviceAction = {
              command: action.command,
              params: {
                [attribute]: {
                  value: String(payload.value).valueOf(),
                },
              },
            };
            const canExecute = canIExecute(deviceAction);
            if (!canExecute) {
              return;
            }
          }
          changeStatusTemp(context, payload);
          executeActionsNow(context, payload);
        };
        accActions[`${FV_ACTIONS.CALL_ACTION}:${attribute}:throttle`] = async function (context, payload) {
          if (!payload?.flagMutex) {
            const deviceAction = {
              command: action.command,
              params: {
                [attribute]: {
                  value: String(payload.value).valueOf(),
                },
              },
            };

            const changeStatusActions = () => {
              changeStatusTemp(context, payload);
              executeActionsNow(context, payload);
            };
            const canExecute = canIExecute(deviceAction, false, changeStatusActions);
            if (!canExecute) {
              executeCallbackOperate.init();
              return false;
            }
          }
          changeStatusTemp(context, payload);
          executeActionsThro(context, payload);
          return true;
        };
        accActions[`${FV_ACTIONS.CALL_ACTION}:${attribute}:debounce`] = async function (context, payload) {
          if (!payload?.flagMutex) {
            const deviceAction = {
              command: action.command,
              params: {
                [attribute]: {
                  value: String(payload.value).valueOf(),
                },
              },
            };
            const changeStatusActions = () => {
              changeStatusTemp(context, payload);
              executeActionsNow(context, payload);
            };
            const canExecute = canIExecute(deviceAction, false, changeStatusActions);
            if (!canExecute) {
              executeCallbackOperate.init();
              return;
            }
          }
          changeStatusTemp(context, payload);
          executeActionsDeb(context, payload);
        };
        accActions[`${FV_ACTIONS.CALL_ACTION}:${attribute}:changTemp`] = async function (context, payload) {
          if (!payload?.flagMutex) {
            const deviceAction = {
              command: action.command,
              params: {
                [attribute]: {
                  value: String(payload.value).valueOf(),
                },
              },
            };
            const changeStatusTempFun = () => {
              changeStatusTemp(context, payload);
            };
            const canExecute = canIExecute(deviceAction, false, changeStatusTempFun);
            if (!canExecute) {
              return;
            }
          }
          changeStatusTemp(context, payload);
        };
        return accActions;
      },
      {},
    ),
  };
}

export default function useDeviceFunction(functionView, functionCode) {
  if (!isActionFunction(functionView)) {
    console.info('no action in function views');
    console.info(JSON.stringify(functionView));
    return {
      support: false,
    };
  }
  const $rootStore = useStore();

  const storePathes = [STORE_MODELE_NAMESPACES.DEVICE_FUNCTIONS, functionCode];

  if (!$rootStore.hasModule(storePathes)) {
    $rootStore.registerModule(storePathes, createFunctionStore(functionView));
  }

  const changeStatus = ({ value, attributeCode, attributeCodeOther }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:${attributeCodeOther || attributeCode}`;
    $rootStore.dispatch({
      type: path,
      value,
    });
  };

  const changeStatusThro = ({ value, attributeCode, attributeCodeOther, flagMutex = false, ...props }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:${attributeCodeOther || attributeCode}:throttle`;
    return $rootStore.dispatch({
      type: path,
      value,
      flagMutex,
      ...props,
    });
  };

  const changeStatusDebounce = ({ value, attributeCode, attributeCodeOther, flagMutex = false, ...params }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:${attributeCodeOther || attributeCode}:debounce`;
    $rootStore.dispatch({
      type: path,
      value,
      flagMutex,
      ...params,
    });
  };

  const changeStatusNoCheckMutex = ({ value, attributeCode, flagMutex, ...params }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:${attributeCode}`;
    $rootStore.dispatch({
      type: path,
      value,
      flagMutex,
      ...params,
    });
  };

  const changeStatusTemp = ({ value, attributeCode, attributeCodeOther, flagMutex = false }) => {
    const prevPath = storePathes.concat(FV_ACTIONS.CALL_ACTION).join('/');
    const path = `${prevPath}:${attributeCodeOther || attributeCode}:changTemp`;
    $rootStore.dispatch({
      type: path,
      value,
      flagMutex,
    });
  };

  return $LoReduce(
    functionView.states,
    (acc, stateInfo) => {
      const stateCode = stateInfo.code;
      const attributeCode = stateInfo.attribute;
      acc[stateCode] = {
        changeStatus: (value, attributeCodeOther) => changeStatus({ value, attributeCode, attributeCodeOther }),
        changeStatusDebounce: (value, attributeCodeOther, params = {}) =>
          changeStatusDebounce({ value, attributeCode, attributeCodeOther, ...params }),
        changeStatusThro: (value, attributeCodeOther, params = {}) =>
          changeStatusThro({ value, attributeCode, attributeCodeOther, ...params }),
        // 不校验互斥逻辑
        changeStatusNoCheckMutex: $LoThrottle(
          (value) =>
            changeStatusNoCheckMutex({
              value,
              attributeCode,
              flagMutex: true,
            }),
          1000,
        ),
        // 只改变临时值，不下发指令
        changeStatusTemp: (value, attributeCodeOther, params = {}) =>
          changeStatusTemp({ value, attributeCode, attributeCodeOther, ...params }),
      };
      return acc;
    },
    {},
  );
}
