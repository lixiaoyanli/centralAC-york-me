import {
  // reduce as $LoReduce,
  find as $LoFind,
  // padStart as $LoPadStart,
} from 'lodash-es';
import { computed } from 'vue';
import { useStore } from '@/hooks/vueApi.js';
import { FV_ACTIONS, FV_MUTATIONS, mapAttribute2Options } from './utils';
import { STORE_MODELE_NAMESPACES } from '@/store/types';

function createEnumAttributeStore(attribute, stateCode) {
  return {
    namespaced: true,
    state() {
      return {
        temp: '',
      };
    },
    getters: {
      status(state, _getters, rootStore) {
        return state.temp || rootStore.deviceStatus[stateCode];
      },
      options(_state, getters) {
        const status = getters.status;
        return mapAttribute2Options(attribute, status);
      },
      currentOption(_state, getters) {
        return getters.options.find((option) => option.active);
      },
    },
    mutations: {
      [FV_MUTATIONS.CHANGE_TEMP](state, payload) {
        state.temp = payload.value;
      },
    },
    actions: {
      [FV_ACTIONS.UPDATE_STATUS]({ commit }, payload) {
        const optionValue = $LoFind(attribute.value, { value: payload.value });

        if (!optionValue) {
          console.warn(`not support ${payload.value} ${typeof payload.value}`);
          // console.log(JSON.stringify(attribute));
          return;
        }

        commit(
          'setDeviceStatusItem',
          {
            code: stateCode,
            value: payload.value,
          },
          { root: true },
        );
      },
      [FV_ACTIONS.UPDATE_TEMP]({ commit }, payload) {
        const optionValue = $LoFind(attribute.value, { value: payload.value });

        if (!optionValue) {
          console.warn(`not support ${payload.value} ${typeof payload.value}`);
          // console.log(JSON.stringify(attribute));
          return;
        }

        commit({
          type: FV_MUTATIONS.CHANGE_TEMP,
          value: payload.value,
        });
      },
      [FV_ACTIONS.CLEAR_TEMP]({ commit }) {
        commit({
          type: FV_MUTATIONS.CHANGE_TEMP,
          value: '',
        });
      },
    },
  };
}

export default function useEnumAttribute(attribute, stateCode) {
  const $rootStore = useStore();

  const storePathes = [STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES, stateCode];

  if (!$rootStore.hasModule(storePathes)) {
    $rootStore.registerModule(storePathes, createEnumAttributeStore(attribute, stateCode));
  }

  const status = computed(() => {
    return $rootStore.getters[storePathes.concat('status').join('/')];
  });

  const options = computed(() => {
    return $rootStore.getters[storePathes.concat('options').join('/')];
  });

  const currentOption = computed(() => {
    return $rootStore.getters[storePathes.concat('currentOption').join('/')];
  });

  return {
    status,
    options,
    currentOption,
  };
}
