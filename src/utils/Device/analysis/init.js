import { getCurrentConfig, getStates } from './index';
import { canIExecute } from '../mutex/controlMutex';
import { buildFunctionMap, buildStateMap } from './build';
import { noop } from '@/utils/tool';
import store from '@/store';

/**
 * 获取功能视图后调用的初始化方法
 */
export const initFunctionMapAndStateMap = (deviceFunctions) => {
  const functions = deviceFunctions?.functions ?? [];
  const functionMap = buildFunctionMap(functions);
  const stateMap = buildStateMapByFunctionMap(functionMap);
  return { functionMap, stateMap };
};

export function buildStateMapByFunctionMap(functionMap) {
  const { useStateCodeAsCommand, stateCodeAttributeMap } = getCurrentConfig();
  return buildStateMap(functionMap, {
    getStates,
    canIExecute: ({ command, value, enableAction, states }) => {
      console.log(states, '==states==');
      const code = store.getters?.stateMapByCommand?.[command]?.code;

      const action = {
        command,
        params: {
          [code]: {
            value,
          },
        },
      };
      return canIExecute(action, false, noop, { enableAction });
    },
    useStateCodeAsCommand,
    stateCodeAttributeMap,
  });
}
