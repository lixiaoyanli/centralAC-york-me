import { STORE_MODELE_NAMESPACES } from '@/store/types';
import { map as $LoMap, padStart as $LoPadStart } from 'lodash-es';
import { computed } from 'vue';
import { useStore } from '../vueApi';
import { FV_ACTIONS, FV_MUTATIONS, ATTRIBUTE_VALUE_TYPES } from './utils';

export function parseRange(range, type, stepOrigin) {
  const ranges = range?.slice(1, -1)?.split(',');
  const [min, max] = $LoMap(ranges, (r) => parseFloat(r));
  // 云端返回step时，根据step展示
  if (stepOrigin) {
    return {
      min,
      max,
      step: type !== ATTRIBUTE_VALUE_TYPES.INT ? parseFloat(stepOrigin) : parseInt(stepOrigin) || 1,
      demicalLength: stepOrigin?.split('.')?.[1]?.length,
    };
  }
  // 云端未返回step时，解析范围
  let demicalLength = 0;
  let demicalLast = '1';
  // 先取最小值字符串，避免对可选链结果解构（短路为 undefined 时会 TypeError）
  const rangeMin = ranges?.[0];
  if (rangeMin && rangeMin.indexOf('.') > -1) {
    const [, demical] = rangeMin.split('.');
    demicalLength = demical?.length;
    demicalLast = demical?.slice(-1);
  }
  if (type !== ATTRIBUTE_VALUE_TYPES.INT && demicalLength) {
    const demicalLastChar = demicalLast === '0' ? '1' : demicalLast;
    const stepDemical = $LoPadStart(demicalLastChar, demicalLength, '0');
    return {
      min,
      max,
      step: parseFloat(`0.${stepDemical}`),
      demicalLength,
    };
  }
  return {
    min,
    max,
    step: 1,
    demicalLength: 0,
  };
}

function limitValue(value, { min = value, max = value } = {}) {
  return Math.min(max, Math.max(min, value));
}

function createRangeAttributeStore(attribute, stateCode) {
  const { type, /* code: attributeCode, */ suffix, value: range, step: stepOrigin } = attribute;
  const { max, min, step, demicalLength } = parseRange(range, type, stepOrigin);
  return {
    namespaced: true,
    state() {
      return { max, min, step, temp: '' };
    },
    getters: {
      status(state, _getters, rootStore) {
        const value = parseFloat(state.temp || rootStore.deviceStatus[stateCode]);
        return limitValue(value, state);
      },
      statusInfo(state, getters) {
        return {
          value: getters.status,
          unit: suffix || '',
          max: state.max,
          min: state.min,
          step: state.step,
          demicalLength,
        };
      },
    },
    mutations: {
      [FV_MUTATIONS.CHANGE_RANGE](state, payload) {
        const { max, min, step } = parseRange(payload.range, payload?.type, payload?.step);
        state.max = max;
        state.min = min;
        state.step = step;
      },
      [FV_MUTATIONS.CHANGE_TEMP](state, payload) {
        // console.log(FV_MUTATIONS.CHANGE_TEMP, payload);
        state.temp = payload.value;
      },
    },
    actions: {
      [FV_ACTIONS.UPDATE_STATUS]({ commit, state }, payload) {
        const value = limitValue(payload.value, state).toFixed(demicalLength);
        commit(
          'setDeviceStatusItem',
          {
            code: stateCode,
            value: value,
          },
          { root: true },
        );
      },
      [FV_ACTIONS.UPDATE_TEMP]({ commit, state }, payload) {
        const value = limitValue(payload.value, state).toFixed(demicalLength);

        commit({
          type: FV_MUTATIONS.CHANGE_TEMP,
          value,
        });
      },
      [FV_ACTIONS.CLEAR_TEMP]({ commit }) {
        commit({
          type: FV_MUTATIONS.CHANGE_TEMP,
          value: '',
        });
      },
      [FV_ACTIONS.UPDATE_RANGE]({ commit }, payload) {
        commit(FV_MUTATIONS.CHANGE_RANGE, {
          range: payload.range,
          type: payload?.type || 1,
        });
      },
    },
  };
}

export default function useRangeAttribute(attribute, stateCode) {
  const $rootStore = useStore();

  const storePathes = [STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES, stateCode];

  if (!$rootStore.hasModule(storePathes)) {
    $rootStore.registerModule(storePathes, createRangeAttributeStore(attribute, stateCode));
  }

  const statusInfo = computed(() => {
    return $rootStore.getters[storePathes.concat('statusInfo').join('/')];
  });
  const status = computed(() => {
    return $rootStore.getters[storePathes.concat('status').join('/')];
  });

  return {
    statusInfo,
    status,
  };
}
