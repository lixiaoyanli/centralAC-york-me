const mutations = {
  setTab(state, value) {
    state.currentTab = value;
  },
  setLayouts(state, payload) {
    state.layouts[payload.layoutName] = payload.layout;
  },
  setLayoutsItem(state, payload) {
    state.layouts[payload.layoutName][payload.key] = payload.value;
  },
};
export default mutations;
