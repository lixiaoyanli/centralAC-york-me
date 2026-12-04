import Vue from 'vue';
import Vuex from 'vuex';
Vue.use(Vuex);
import mutations from './mutations';
import state from './state';
import actions from './actions';
import getters from './getters';
import deviceHome from './modules/device-home';
import { STORE_MODELE_NAMESPACES } from './types';

const store = new Vuex.Store({
  state,
  mutations,
  actions,
  getters,
  modules: {
    deviceHome,
    [STORE_MODELE_NAMESPACES.DEVICE_FUNCTIONS]: {
      namespaced: true,
    },
    [STORE_MODELE_NAMESPACES.DEVICE_ATTRIBUTES]: {
      namespaced: true,
    },
  },
});

export default store;
