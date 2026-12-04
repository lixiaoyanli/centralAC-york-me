import { computed } from 'vue';

function isObject(obj) {
  return obj !== null && typeof obj === 'object';
}

/**
 * 返回一个包装函数：规范化 namespace 后，再交给传入的 fn 处理 namespace 与 map。
 * @param {Function} fn
 * @return {Function}
 */
function normalizeNamespace(fn) {
  return function (store, namespace, map) {
    if (typeof namespace !== 'string') {
      // map = namespace;
      namespace = '';
    } else if (namespace.charAt(namespace.length - 1) !== '/') {
      namespace += '/';
    }
    return fn(store, namespace, map);
  };
}

function getModuleByNamespace(store, helper, namespace) {
  const module = store._modulesNamespaceMap[namespace];
  if (process.env.NODE_ENV !== 'production' && !module) {
    console.error('[vuex] module namespace not found in ' + helper + '(): ' + namespace);
  }
  return module;
}

/**
 * Normalize the map
 * normalizeMap([1, 2, 3]) => [ { key: 1, val: 1 }, { key: 2, val: 2 }, { key: 3, val: 3 } ]
 * normalizeMap({a: 1, b: 2, c: 3}) => [ { key: 'a', val: 1 }, { key: 'b', val: 2 }, { key: 'c', val: 3 } ]
 * @param {Array|Object} map
 * @return {Object}
 */
function normalizeMap(map) {
  if (!isValidMap(map)) {
    return [];
  }
  if (Array.isArray(map)) {
    return map.map(function (key) {
      return { key: key, val: key };
    });
  }
  return Object.keys(map).map(function (key) {
    return { key: key, val: map[key] };
  });
}

/**
 * Validate whether given map is valid or not
 * @param {*} map
 * @return {Boolean}
 */
function isValidMap(map) {
  return Array.isArray(map) || isObject(map);
}

/**
 * 减少在 Vue 中获取 state 的样板代码。
 * @param {String} [namespace] - 模块命名空间
 * @param {Object|Array} states - 对象项可为函数，接收 state、getters
 * @param {Object}
 */
const mapState = normalizeNamespace(function (store, namespace, states) {
  const res = {};
  if (process.env.NODE_ENV !== 'production' && !isValidMap(states)) {
    console.error('[vuex] mapState: mapper parameter must be either an Array or an Object');
  }
  normalizeMap(states).forEach(function (ref) {
    const key = ref.key;
    const val = ref.val;

    res[key] = computed(function mappedState() {
      let state = store.state;
      let getters = store.getters;
      if (namespace) {
        const module = getModuleByNamespace(store, 'mapState', namespace);
        if (!module) {
          return;
        }
        state = module.context.state;
        getters = module.context.getters;
      }
      return typeof val === 'function' ? val.call(null, state, getters) : state[val];
    });
  });
  return res;
});

/**
 * 减少在 Vue 中提交 mutation 的样板代码。
 * @param {String} [namespace] - 模块命名空间
 * @param {Object|Array} mutations - 对象项可为函数，首参为 commit，可接收其余参数
 * @return {Object}
 */
const mapMutations = normalizeNamespace(function (store, namespace, mutations) {
  const res = {};
  if (process.env.NODE_ENV !== 'production' && !isValidMap(mutations)) {
    console.error('[vuex] mapMutations: mapper parameter must be either an Array or an Object');
  }
  normalizeMap(mutations).forEach(function (ref) {
    const key = ref.key;
    const val = ref.val;

    res[key] = function mappedMutation() {
      const args = [];
      let len = arguments.length;
      while (len--) args[len] = arguments[len];

      // Get the commit method from store
      let commit = store.commit;
      if (namespace) {
        const module = getModuleByNamespace(store, 'mapMutations', namespace);
        if (!module) {
          return;
        }
        commit = module.context.commit;
      }
      return typeof val === 'function'
        ? val.apply(null, [commit].concat(args))
        : commit.apply(store, [val].concat(args));
    };
  });
  return res;
});

/**
 * Reduce the code which written in Vue.js for getting the getters
 * @param {String} [namespace] - Module's namespace
 * @param {Object|Array} getters
 * @return {Object}
 */
const mapGetters = normalizeNamespace(function (store, namespace, getters) {
  const res = {};
  if (process.env.NODE_ENV !== 'production' && !isValidMap(getters)) {
    console.error('[vuex] mapGetters: mapper parameter must be either an Array or an Object');
  }
  normalizeMap(getters).forEach(function (ref) {
    const key = ref.key;
    let val = ref.val;

    // The namespace has been mutated by normalizeNamespace
    val = namespace + val;
    res[key] = computed(function mappedGetter() {
      if (namespace && !getModuleByNamespace(store, 'mapGetters', namespace)) {
        return;
      }
      if (process.env.NODE_ENV !== 'production' && !(val in store.getters)) {
        console.error('[vuex] unknown getter: ' + val);
        return;
      }
      return store.getters[val];
    });
  });
  return res;
});

/**
 * 减少在 Vue 中派发 action 的样板代码。
 * @param {String} [namespace] - 模块命名空间
 * @param {Object|Array} actions - 对象项可为函数，首参为 dispatch，可接收其余参数
 * @return {Object}
 */
const mapActions = normalizeNamespace(function (store, namespace, actions) {
  const res = {};
  if (process.env.NODE_ENV !== 'production' && !isValidMap(actions)) {
    console.error('[vuex] mapActions: mapper parameter must be either an Array or an Object');
  }
  normalizeMap(actions).forEach(function (ref) {
    const key = ref.key;
    const val = ref.val;

    res[key] = function mappedAction() {
      const args = [];
      let len = arguments.length;
      while (len--) args[len] = arguments[len];

      // get dispatch function from store
      let dispatch = store.dispatch;
      if (namespace) {
        const module = getModuleByNamespace(store, 'mapActions', namespace);
        if (!module) {
          return;
        }
        dispatch = module.context.dispatch;
      }
      return typeof val === 'function'
        ? val.apply(null, [dispatch].concat(args))
        : dispatch.apply(store, [val].concat(args));
    };
  });
  return res;
});

function createNamespacedHelpers(store, namespace = null) {
  return {
    mapState: mapState.bind(null, store, namespace),
    mapGetters: mapGetters.bind(null, store, namespace),
    mapMutations: mapMutations.bind(null, store, namespace),
    mapActions: mapActions.bind(null, store, namespace),
  };
}

function useVuex(store, { namespace, getters, states, mutations, actions }) {
  const {
    mapState: _mapState,
    mapGetters: _mapGetters,
    mapMutations: _mapMutations,
    mapActions: _mapActions,
  } = createNamespacedHelpers(store, namespace);
  // console.log({ namespace, getters, states, mutations, actions });

  return {
    ...(states ? _mapState(states) : null),
    ...(getters ? _mapGetters(getters) : null),
    ...(mutations ? _mapMutations(mutations) : null),
    ...(actions ? _mapActions(actions) : null),
  };
}

export default useVuex;
